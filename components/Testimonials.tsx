"use client";

import { Quote } from "lucide-react";
import Reveal from "./ui/Reveal";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section border-y border-white/5 bg-surface">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Client Voices</p>
        </Reveal>
        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal delay={0.05}>
            <h2 className="display max-w-3xl text-[clamp(2.2rem,5.4vw,5rem)]">
              In our clients&apos; <span className="text-gold">own words.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="leading-relaxed text-mute">
              These cards are placeholders. Genuine client feedback will replace them once it has been collected with
              permission.
            </p>
          </Reveal>
        </div>

        <ul className="-mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {testimonials.map((t, i) => (
            <li key={i} className="min-w-[84%] snap-center sm:min-w-[60%] md:min-w-0">
              <Reveal delay={i * 0.08} className="h-full">
                <figure className="group relative flex h-full flex-col justify-between overflow-hidden border border-white/10 bg-ink p-8 transition-colors duration-500 hover:border-gold/50 sm:p-10">
                  <span className="absolute right-6 top-6 rounded-full border border-cyan/40 px-3 py-1 font-display text-[0.56rem] font-bold uppercase tracking-[0.22em] text-cyan">
                    Placeholder
                  </span>
                  <Quote aria-hidden="true" className="h-9 w-9 text-gold transition-transform duration-500 group-hover:-translate-y-1" />
                  <blockquote className="mt-10 text-xl leading-relaxed text-white/90">{t.quote}</blockquote>
                  <figcaption className="mt-10 border-t border-white/10 pt-6">
                    <p className="font-display text-sm font-bold uppercase tracking-[0.14em]">{t.name}</p>
                    <p className="mt-1 text-sm text-mute">{t.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
