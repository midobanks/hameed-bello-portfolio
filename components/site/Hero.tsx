import Image from "next/image";
import { feedShots, workedWith, type FeedShot } from "@/lib/site";
import type { Profile } from "@/lib/types";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

type Mark = { label: string; cls: string; small?: string; arrow?: boolean };

const MARK_STYLES: Record<string, Omit<Mark, "label">> = {
  Picnic: { cls: "lg-picnic" },
  DHL: { cls: "lg-dhl" },
  Amazon: { cls: "lg-amazon", arrow: true },
  "Crust Africa": { cls: "lg-crust" },
  Conxai: { cls: "lg-conxai" },
  Dorewa: { cls: "lg-dorewa" },
  "ReDI School": { cls: "lg-redi", small: "School" },
};

const marks: Mark[] = workedWith.map((w) => {
  const style = MARK_STYLES[w.name] ?? { cls: "" };
  const label = w.name === "ReDI School" ? "ReDI" : w.name;
  return { label, cls: style.cls, small: style.small, arrow: style.arrow };
});

const rowTop = marks.slice(0, 4);
const rowBottom = marks.slice(4);

function LogoRow({ items, bottom = false }: { items: Mark[]; bottom?: boolean }) {
  const half = [...items, ...items];
  const loop = [...half, ...half];

  return (
    <div className={`logo-row ${bottom ? "bottom" : ""}`}>
      <div className="lg-track">
        {loop.map((m, i) => (
          <span
            key={`${m.label}-${i}`}
            className={`lg ${m.cls}`}
            aria-hidden={i >= half.length ? true : undefined}
          >
            {m.label}
            {m.small ? <small>{m.small}</small> : null}
            {m.arrow ? <span className="lg-arrow" aria-hidden="true" /> : null}
          </span>
        ))}
      </div>
    </div>
  );
}

function ShotCard({ shot, priority = false }: { shot: FeedShot; priority?: boolean }) {
  return (
    <article className="shot">
      <div className="shot-top">
        <span className="shot-av" style={{ background: shot.color }} aria-hidden="true">
          {shot.initials}
        </span>
        <b>{shot.name}</b>
        <span className="shot-time">{shot.time}</span>
      </div>
      <div className="shot-img">
        <Image
          src={shot.src}
          alt=""
          fill
          sizes="(max-width: 640px) 148px, 229px"
          priority={priority}
          draggable={false}
        />
      </div>
      <div className="shot-bot">
        <span className="shot-tag">{shot.tag}</span>
        <span className="shot-more" aria-hidden="true">
          <Icon name="arrow-up-right" />
        </span>
      </div>
    </article>
  );
}

function Feed({ shots, reverse = false }: { shots: FeedShot[]; reverse?: boolean }) {
  const loop = [...shots, ...shots];

  return (
    <div className="feed">
      <div className={`feed-track ${reverse ? "scroll-down" : ""}`}>
        {loop.map((shot, i) => (
          <ShotCard
            key={`${shot.src}-${i}`}
            shot={shot}
            priority={!reverse && i === 0}
          />
        ))}
      </div>
    </div>
  );
}

export function Hero({ profile }: { profile: Profile }) {
  const feedA = feedShots;
  const feedB = [...feedShots.slice(6), ...feedShots.slice(0, 6)];

  return (
    <section className="hero wrap">
      <div className="hero-l">
        <div className="hero-copy">
          <Reveal>
            <span className="role-badge">
              <span className="live" aria-hidden="true" />
              {profile.role} · {profile.location}
            </span>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="display">
              I turn operational chaos into simple, shipping products.
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="lead">
              Whichever challenge your product faces, I can drive it to
              success — strategy, UX, AI-native building and hard-won
              operations experience, based in {profile.location}.
            </p>
          </Reveal>

          <Reveal delay={0.18} className="ctas">
            <Button href={profile.calendly} external>
              Book a 30-min call
            </Button>
            <Button href="/work" variant="ghost">
              View selected work
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.22} className="worked">
          <p className="worked-k">Worked with teams at</p>
          <div className="logos" aria-label="Teams I have worked with">
            <LogoRow items={rowTop} />
            <LogoRow items={rowBottom} bottom />
          </div>
        </Reveal>
      </div>

      <div className="hero-r" aria-hidden="true">
        <Feed shots={feedA} />
        <Feed shots={feedB} reverse />
      </div>
    </section>
  );
}
