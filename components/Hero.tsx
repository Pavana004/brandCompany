"use client";

import { motion } from "framer-motion";
import HeroCanvas from "./HeroCanvas";
import HeroMark from "./HeroMark";
import Button from "./ui/Button";
import Magnetic from "./ui/Magnetic";

const LINES = [
  ["WE", "DON'T", "JUST", "BUILD", "BRANDS."],
  ["WE", "BUILD", "WHAT", "THEY", "BECOME."],
];
const EASE = [0.22, 1, 0.36, 1] as const;

function Headline() {
  let charIndex = 0;
  return (
    <h1 className="display text-[clamp(2.7rem,8.2vw,8.8rem)]">
      <span className="sr-only">We don&apos;t just build brands. We build what they become.</span>
      <span aria-hidden="true">
        {LINES.map((words, li) => (
          <span key={li} className="block">
            {words.map((word, wi) => {
              const gold = li === 1 && wi >= 2;
              return (
                <span
                  key={wi}
                  className="mr-[0.22em] inline-block overflow-hidden pb-[0.1em] pt-[0.03em] align-bottom last:mr-0"
                >
                  {word.split("").map((ch, ci) => {
                    const delay = 0.35 + charIndex++ * 0.028;
                    return (
                      <motion.span
                        key={ci}
                        className={`inline-block transition-colors duration-200 hover:text-cyan ${gold ? "text-gold" : ""}`}
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.9, ease: EASE, delay }}
                      >
                        {ch}
                      </motion.span>
                    );
                  })}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </h1>
  );
}

function CornerMarks() {
  const corner = "absolute h-5 w-5 border-white/30";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-4 hidden sm:block lg:inset-6">
      <span className={`${corner} left-0 top-0 border-l border-t`} />
      <span className={`${corner} right-0 top-0 border-r border-t`} />
      <span className={`${corner} bottom-0 left-0 border-b border-l`} />
      <span className={`${corner} bottom-0 right-0 border-b border-r`} />
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="noise relative isolate min-h-[100svh] overflow-hidden bg-ink"
      aria-label="Introduction"
    >
      {/* lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[40rem] w-[40rem] rounded-full bg-gold/15 blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-52 right-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-cyan/10 blur-[150px]" />
      <HeroCanvas />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#08090B_100%)]" />
      <CornerMarks />
      <HeroMark />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1480px] flex-col justify-center px-5 pb-44 pt-32 sm:px-8 lg:px-14">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          className="eyebrow mb-8 !text-[0.68rem] sm:!text-[0.72rem]"
        >
          INDEPENDENT CREATIVE &amp; BRAND STRATEGY STUDIO
        </motion.p>

        <Headline />

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
          className="mt-8 max-w-xl text-base leading-relaxed text-mute sm:text-lg"
        >
          From brand strategy to visual identity, digital experiences, and growth systems, we transform business
          ideas into brands people remember.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <Button href="#contact">START A PROJECT</Button>
          </Magnetic>
          <Button href="#services" variant="outline">
            EXPLORE OUR SERVICES
          </Button>
        </motion.div>
      </div>

      {/* animated scroll indicator */}
      <a
        href="#story"
        aria-label="Scroll to the introduction"
        className="group absolute bottom-40 right-5 z-10 hidden flex-col items-center gap-3 sm:flex lg:right-14"
      >
        <span className="font-display text-[0.62rem] font-bold uppercase tracking-[0.3em] text-mute [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="relative h-14 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-full w-px animate-scrollcue bg-gold" />
        </span>
      </a>

      {/* animated STUDIO X lettering */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-[32%] overflow-hidden select-none"
      >
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="flex shrink-0 items-center gap-10 pr-10 font-display text-[clamp(5rem,14vw,13rem)] font-black leading-[0.85] tracking-tightest"
            >
              {Array.from({ length: 4 }).map((_, j) => (
                <span key={j} className="flex items-center gap-10">
                  <span className="text-stroke-white">STUDIO</span>
                  <span className="text-stroke-gold">X</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
