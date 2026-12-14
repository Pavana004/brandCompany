"use client";

import Reveal from "./ui/Reveal";
import { whyPoints } from "@/lib/content";

export default function Why() {
  return (
    <section id="why" className="section border-y border-white/5 bg-surface">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow">Why STORY FRAMES STUDIO X</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display mt-8 text-[clamp(2.2rem,5vw,4.8rem)]">
                MORE THAN A CREATIVE AGENCY.{" "}
                <span className="text-gold">A BRAND GROWTH PARTNER.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {whyPoints.map((point, i) => (
            <Reveal key={point.title} delay={0.04 * i}>
              <li className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-white/10 py-8 transition-colors duration-500 last:border-b hover:border-gold/60 sm:gap-x-10">
                <span className="font-display text-sm font-bold tracking-[0.3em] text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display text-[clamp(1.4rem,2.6vw,2.2rem)] transition-transform duration-500 group-hover:translate-x-2">
                  {point.title}
                </h3>
                <p className="col-start-2 max-w-lg leading-relaxed text-mute">{point.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
