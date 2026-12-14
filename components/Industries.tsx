"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Cpu,
  ConciergeBell,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  UserRound,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import { industries } from "@/lib/content";

const icons: Record<(typeof industries)[number]["icon"], LucideIcon> = {
  building: Building2,
  heart: HeartPulse,
  graduation: GraduationCap,
  bag: ShoppingBag,
  food: UtensilsCrossed,
  cpu: Cpu,
  bell: ConciergeBell,
  user: UserRound,
};

export default function Industries() {
  const [active, setActive] = useState(0);
  const current = industries[active];
  const CurrentIcon = icons[current.icon];

  const choose = () =>
    window.dispatchEvent(new CustomEvent("sf:select-industry", { detail: current.name }));

  return (
    <section id="industries" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Industries We Work With</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display mt-8 max-w-4xl text-[clamp(2.4rem,6vw,5.8rem)]">
            Different sectors.
            <br />
            <span className="text-gold">One standard of craft.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <ul className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 lg:grid-cols-4">
            {industries.map((industry, i) => {
              const Icon = icons[industry.icon];
              const on = active === i;
              return (
                <li key={industry.name} className="bg-ink">
                  <button
                    type="button"
                    aria-pressed={on}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`group relative flex h-full min-h-[9.5rem] w-full flex-col justify-between p-5 text-left transition-colors duration-500 sm:min-h-[12rem] sm:p-7 ${
                      on ? "bg-gold text-ink" : "bg-ink text-white hover:bg-raised"
                    }`}
                  >
                    <span className="flex items-center justify-between">
                      <Icon aria-hidden="true" className={`h-6 w-6 sm:h-7 sm:w-7 ${on ? "" : "text-gold"}`} />
                      <span
                        className={`font-display text-xs font-bold tracking-[0.3em] ${on ? "text-ink/70" : "text-mute"}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <span className="display text-[clamp(1.05rem,1.8vw,1.55rem)] leading-[1.05]">
                      {industry.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <div className="mt-px border border-t-0 border-white/10 bg-surface p-6 sm:p-10" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center"
            >
              <div className="flex items-start gap-6">
                <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold sm:flex">
                  <CurrentIcon aria-hidden="true" className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="display text-[clamp(1.6rem,3vw,2.6rem)]">{current.name}</h3>
                  <p className="mt-3 max-w-2xl text-lg leading-relaxed text-mute">{current.text}</p>
                </div>
              </div>
              <Button href="#contact" onClick={choose} variant="outline" className="shrink-0 self-start">
                PLAN YOUR PROJECT
              </Button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
