import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import path from "node:path";
import os from "node:os";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT = path.join(os.tmpdir(), "opencode", "hameed-qa");
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const CHROME = "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe";
const SERVER = "http://localhost:3100/";
const DEBUG = 9333;

class CDP {
  constructor(url) {
    this.ws = new WebSocket(url);
    this.id = 0;
    this.pending = new Map();
    this.handlers = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });
    this.ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id) {
        const p = this.pending.get(msg.id);
        if (!p) return;
        this.pending.delete(msg.id);
        if (msg.error) p.reject(new Error(JSON.stringify(msg.error)));
        else p.resolve(msg.result);
      } else if (msg.method) {
        for (const fn of this.handlers.get(msg.method) ?? []) fn(msg.params);
      }
    };
  }
  on(method, fn) {
    const arr = this.handlers.get(method) ?? [];
    arr.push(fn);
    this.handlers.set(method, arr);
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression, awaitPromise = false) {
    const r = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise,
      returnByValue: true,
    });
    if (r.exceptionDetails) {
      throw new Error(JSON.stringify(r.exceptionDetails));
    }
    return r.result?.value;
  }
}

async function waitFor(url, tries = 60) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return r;
    } catch {}
    await sleep(250);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function run() {
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", "3100"],
    { cwd: ROOT, stdio: "ignore" },
  );
  const profileDir = path.join(os.tmpdir(), "opencode", `chrome-qa-${Date.now()}`);
  const chrome = spawn(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--mute-audio",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      `--remote-debugging-port=${DEBUG}`,
      `--user-data-dir=${profileDir}`,
      "--window-size=1440,1000",
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  try {
    await waitFor(SERVER);
    await waitFor(`http://127.0.0.1:${DEBUG}/json/version`);
    const targets = await (await fetch(`http://127.0.0.1:${DEBUG}/json/list`)).json();
    const page = targets.find((t) => t.type === "page");
    const cdp = new CDP(page.webSocketDebuggerUrl);
    await cdp.ready;

    const issues = { consoleErrors: [], failedRequests: [], badResponses: [] };
    cdp.on("Runtime.exceptionThrown", (p) =>
      issues.consoleErrors.push(p.exceptionDetails?.text ?? "exception"),
    );
    cdp.on("Runtime.consoleAPICalled", (p) => {
      if (p.type === "error") {
        issues.consoleErrors.push(p.args.map((a) => a.value ?? a.description).join(" "));
      }
    });
    cdp.on("Log.entryAdded", (p) => {
      if (p.entry.level === "error") issues.consoleErrors.push(p.entry.text);
    });
    cdp.on("Network.loadingFailed", (p) =>
      issues.failedRequests.push(`${p.errorText} ${p.type}`),
    );
    cdp.on("Network.responseReceived", (p) => {
      if (p.response.status >= 400)
        issues.badResponses.push(`${p.response.status} ${p.response.url}`);
    });

    for (const d of ["Page", "Runtime", "Log", "Network"]) await cdp.send(`${d}.enable`);
    await cdp.send("Page.addScriptToEvaluateOnNewDocument", {
      source:
        "try{sessionStorage.setItem('hb-intro','1');localStorage.setItem('theme','light')}catch(e){}",
    });

    async function navigate(url) {
      const loaded = new Promise((resolve) => cdp.on("Page.loadEventFired", resolve));
      await cdp.send("Page.navigate", { url });
      await loaded;
      await sleep(700);
    }

    async function settlePage() {
      return cdp.eval(
        `(async()=>{
          await document.fonts.ready;
          document.documentElement.style.scrollBehavior='auto';
          const h=document.documentElement.scrollHeight;
          for(let y=0;y<h;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,140));}
          window.scrollTo(0,h);
          await new Promise(r=>setTimeout(r,900));
          window.scrollTo(0,0);
          await new Promise(r=>setTimeout(r,1400));
          const unrevealed=document.querySelectorAll('[data-reveal]:not(.in)').length;
          const vw=window.innerWidth;
          const overflow=[...document.querySelectorAll('body *')].filter(el=>{
            const r=el.getBoundingClientRect();
            if(r.width===0||r.height===0) return false;
            if(['absolute','fixed'].includes(getComputedStyle(el).position) && (r.right>vw+4||r.left<-4)) return false;
            return r.right>vw+4||r.left<-4;
          }).slice(0,15).map(el=>({tag:el.tagName,cls:String(el.className).slice(0,60),right:Math.round(el.getBoundingClientRect().right),left:Math.round(el.getBoundingClientRect().left)}));
          const brokenImgs=[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src);
          const sections=[...document.querySelectorAll('#main > *')].map((el,i)=>{
            const r=el.getBoundingClientRect();
            return {i,tag:el.tagName,id:el.id||'',cls:String(el.className).slice(0,50),top:Math.round(r.top+scrollY),height:Math.round(r.height)};
          });
          return {width:vw,docWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,unrevealed,overflow,brokenImgs,sections};
        })()`,
        true,
      );
    }

    async function capture(name, fmt = "png") {
      const metrics = await cdp.send("Page.getLayoutMetrics");
      const { width, height } = metrics.cssContentSize;
      const r = await cdp.send("Page.captureScreenshot", {
        format: fmt,
        quality: fmt === "jpeg" ? 86 : undefined,
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width, height, scale: 1 },
        fromSurface: true,
      });
      const buf = Buffer.from(r.data, "base64");
      writeFileSync(path.join(OUT, `${name}.${fmt === "jpeg" ? "jpg" : "png"}`), buf);
      return buf;
    }

    async function saveSlices(buf, prefix, sections) {
      const overview = sharp(buf).resize({ width: Math.min(760, 1440) }).jpeg({ quality: 82 });
      await overview.toFile(path.join(OUT, `${prefix}-overview.jpg`));
      for (const s of sections) {
        if (s.height < 80) continue;
        const y = Math.max(0, s.top);
        const h = Math.min(s.height, 1800, (await sharp(buf).metadata()).height - y);
        if (h <= 0) continue;
        await sharp(buf)
          .extract({ left: 0, top: y, width: Math.min((await sharp(buf).metadata()).width, 1440), height: h })
          .resize({ width: Math.min(1150, 1440) })
          .jpeg({ quality: 84 })
          .toFile(path.join(OUT, `${prefix}-${String(s.i).padStart(2, "0")}-${s.cls.split(" ")[0] || s.tag.toLowerCase()}.jpg`));
      }
    }

    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await navigate(SERVER);
    let meta = await settlePage();
    console.log("DESKTOP", JSON.stringify({ ...meta, sections: meta.sections }, null, 1));
    let buf = await capture("desktop-full");
    await saveSlices(buf, "desktop", meta.sections);

    await cdp.eval("document.documentElement.setAttribute('data-theme','dark')");
    await sleep(350);
    const darkBuf = await capture("desktop-dark-full");
    await saveSlices(darkBuf, "desktop-dark", meta.sections);
    await cdp.eval("document.documentElement.setAttribute('data-theme','light')");

    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await navigate(SERVER);
    meta = await settlePage();
    console.log("MOBILE", JSON.stringify(meta, null, 1));
    buf = await capture("mobile-full");
    await sharp(buf).resize({ width: 390 }).jpeg({ quality: 80 }).toFile(path.join(OUT, "mobile-overview.jpg"));
    // Mobile section crops, downscaled from 2x
    const mobileMeta = await sharp(buf).metadata();
    for (const s of meta.sections) {
      if (s.height < 80) continue;
      const y = Math.max(0, Math.round(s.top * 2));
      const h = Math.min(Math.round(s.height * 2), 2400, mobileMeta.height - y);
      if (h <= 0) continue;
      await sharp(buf)
        .extract({ left: 0, top: y, width: mobileMeta.width, height: h })
        .resize({ width: 390 })
        .jpeg({ quality: 86 })
        .toFile(path.join(OUT, `mobile-${String(s.i).padStart(2, "0")}-${s.cls.split(" ")[0] || s.tag.toLowerCase()}.jpg`));
    }

    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: false,
    });
    for (const [name, route] of [
      ["work-index", "work/"],
      ["case-zakahnisab", "work/zakahnisab/"],
      ["case-nis", "work/nis/"],
      ["case-amazon", "work/amazon/"],
    ]) {
      await navigate(SERVER + route);
      const pageMeta = await settlePage();
      console.log(name, JSON.stringify({ ...pageMeta, sections: undefined }, null, 1));
      const pageBuf = await capture(name, "jpeg");
      await saveSlices(pageBuf, name, pageMeta.sections);
    }

    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await navigate(SERVER + "work/");
    meta = await settlePage();
    console.log("mobile-work-index", JSON.stringify({ ...meta, sections: undefined }, null, 1));
    buf = await capture("mobile-work-index", "png");
    await sharp(buf).resize({ width: 390 }).jpeg({ quality: 82 }).toFile(path.join(OUT, "mobile-work-index-overview.jpg"));

    console.log("ISSUES", JSON.stringify(issues, null, 1));
    console.log("OUT", OUT);
  } finally {
    chrome.kill();
    server.kill();
  }
}

run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
