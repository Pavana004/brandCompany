"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import Reveal from "./ui/Reveal";
import { processSteps } from "@/lib/content";

function Step({ step }: { step: (typeof processSteps)[number] }) {
  const ref = useRef<HTMLLIElement>(null);
  const active = useInView(ref, { margin: "-42% 0px -42% 0px" });

  return (
    <li ref={ref} className="relative pb-16 pl-12 last:pb-0 sm:pl-16">
      <span
        aria-hidden="true"
        className={`absolute left-0 top-3 flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-500 ${
          active ? "scale-125 border-gold bg-gold shadow-[0_0_30px_rgba(200,155,60,0.6)]" : "border-white/25 bg-ink"
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-ink" : "bg-white/30"}`} />
      </span>

      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <span
          className={`font-display text-4xl font-black tracking-tightest transition-colors duration-500 sm:text-5xl ${
            active ? "text-stroke-gold" : "text-stroke-white"
          }`}
        >
          {step.number}
        </span>
        <h3
          className={`display text-[clamp(2rem,5vw,4.2rem)] transition-colors duration-500 ${
            active ? "text-white" : "text-white/35"
          }`}
        >
          {step.title}
        </h3>
      </div>
      <p className={`mt-3 max-w-md text-lg transition-colors duration-500 ${active ? "text-mute" : "text-mute/50"}`}>
        {step.text}
      </p>
    </li>
  );
}

export default function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 65%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 });

  return (
    <section id="process" className="section border-y border-white/5 bg-surface">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow">Our Process</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display mt-8 text-[clamp(2.4rem,5.6vw,5.4rem)]">
                From first
                <br />
                question to
                <br />
                <span className="text-gold">lasting brand.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-mute">
                Six clear stages that keep strategy, creativity, and delivery moving in one direction.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-6">
          <div className="relative">
            <div aria-hidden="true" className="absolute bottom-0 left-[11px] top-3 w-px bg-white/10" />
            <motion.div
              aria-hidden="true"
              style={{ scaleY }}
              className="absolute bottom-0 left-[11px] top-3 w-px origin-top bg-gold"
            />
            <ol ref={listRef} className="relative">
              {processSteps.map((step) => (
                <Step key={step.number} step={step} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
