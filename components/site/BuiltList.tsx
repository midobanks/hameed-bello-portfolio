import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { builtItems as defaultItems, type BuiltItem } from "@/lib/site";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

function highlight(text: string, mark: string): ReactNode {
  if (!mark) return text;
  const idx = text.toLowerCase().indexOf(mark.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="win">{text.slice(idx, idx + mark.length)}</mark>
      {text.slice(idx + mark.length)}
    </>
  );
}

function RowContent({ item }: { item: BuiltItem }) {
  return (
    <>
      <span className="bl-n">{item.n}</span>
      <h3 className="bl-name">{item.name}</h3>
      <p className="bl-d">{highlight(item.desc, item.highlight)}</p>
      <span className="bl-meta">
        <span className="bl-type">{item.type}</span>
        <span>{item.year}</span>
      </span>
      {item.href ? (
        <span className="bl-go" aria-hidden="true">
          <Icon name={item.internal ? "arrow-right" : "arrow-up-right"} />
        </span>
      ) : null}
    </>
  );
}

export function BuiltList({ items = defaultItems }: { items?: BuiltItem[] }) {
  return (
    <section id="built" className="built-sec">
      <div className="wrap">
        <div className="sec-head">
          <Reveal className="eyebrow-block">
            <span className="eyebrow">
              <span className="dot" style={{ "--d": "#0C64DF" } as CSSProperties} />
              Built
            </span>
            <h2 className="h32">
              Things I&apos;ve built{" "}
              <span className="fade">with my own hands.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="head-r">
            <p className="body16">
              From a live AI-native product to an internal tool used on the
              shop floor — I don&apos;t stop at the spec.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="bl">
            {items.map((item) => {
              if (!item.href) {
                return (
                  <div key={item.name} className="bl-row static">
                    <RowContent item={item} />
                  </div>
                );
              }
              if (item.internal) {
                return (
                  <Link key={item.name} href={item.href} className="bl-row">
                    <RowContent item={item} />
                  </Link>
                );
              }
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bl-row"
                >
                  <RowContent item={item} />
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
