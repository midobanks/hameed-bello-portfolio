import type { CSSProperties } from "react";
import type { Profile } from "@/lib/types";
import { Button } from "./Button";
import { IdBadge } from "./IdBadge";
import { Reveal } from "./Reveal";

export function ContactCta({ profile }: { profile: Profile }) {
  return (
    <section id="contact" className="cta-sec">
      <div className="wrap">
        <Reveal>
          <div className="cta2">
            <div className="cta2-copy">
              <span className="eyebrow">
                <span
                  className="dot"
                  style={{ "--d": "#00ABFA" } as CSSProperties}
                />
                Let&apos;s work together
              </span>
              <h2 className="cta2-h">
                Let&apos;s turn the mess into a{" "}
                <em>product people use.</em>
              </h2>
              <p className="body16">
                Open to Product Manager, Technical PM and AI PM roles — plus
                selective freelance and contract builds. Tell me what you&apos;re
                working on and I&apos;ll reply within 24 hours.
              </p>
              <div className="cta2-btns">
                <Button href={profile.calendly} external>
                  Book a 30-min call
                </Button>
                <Button href="/contact" variant="ghost">
                  Send a message
                </Button>
              </div>
              <span className="cta2-fine">
                <span className="dot" aria-hidden="true" />
                Usually replies within 24 hours · {profile.location} (CET)
              </span>
            </div>

            <div className="cta2-canvas">
              <span className="bd-hint">Drag me — I swing</span>
              <IdBadge profile={profile} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
