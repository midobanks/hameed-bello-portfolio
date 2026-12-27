import type { CSSProperties } from "react";
import { tools as defaultTools, type ToolItem } from "@/lib/site";
import { Reveal } from "./Reveal";

function toneIsLight(hex: string) {
  const h = hex.replace("#", "");
  if (h.length !== 6) return false;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b > 170;
}

export function ToolsCloud({ tools = defaultTools }: { tools?: ToolItem[] }) {
  return (
    <section className="tools-sec" aria-labelledby="tools-heading">
      <div className="wrap">
        <Reveal>
          <div className="tools">
            <div className="tools-head">
              <span className="eyebrow center">
                <span className="dot" style={{ "--d": "#98DB13" } as CSSProperties} />
                Toolkit
              </span>
              <h2 id="tools-heading" className="h32">
                The tools <span className="fade">behind the work.</span>
              </h2>
            </div>

            <div className="floaters">
              {tools.map((tool, i) => {
                const fd = 5.6 + (i % 5) * 0.62;
                const fdl = -(((i * 0.83) % 4.5));
                const rot = ((i * 37) % 13) - 6;
                const dark = toneIsLight(tool.tone);

                return (
                  <div
                    key={tool.name}
                    className="fl"
                    tabIndex={0}
                    aria-label={`${tool.name}: ${tool.note}`}
                    style={
                      {
                        "--x": `${tool.x}%`,
                        "--y": `${tool.y}%`,
                      } as CSSProperties
                    }
                  >
                    <div
                      className="fl-in"
                      style={
                        {
                          "--fd": `${fd.toFixed(2)}s`,
                          "--fdl": `${fdl.toFixed(2)}s`,
                          "--rot": `${rot}deg`,
                        } as CSSProperties
                      }
                    >
                      <div className="fl-tile">
                        <span
                          className={`fl-logo ${dark ? "dark" : ""}`}
                          style={{ "--tone": tool.tone } as CSSProperties}
                        >
                          {tool.short}
                        </span>
                      </div>
                      <span className="fl-name">{tool.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
