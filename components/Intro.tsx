"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Reveal from "./ui/Reveal";
import { principles } from "@/lib/content";

const HEADING = "EVERY GREAT BRAND STARTS WITH A STORY.".split(" ");

function Word({
  word,
  index,
  progress,
  reduce,
}: {
  word: string;
  index: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const start = (index / HEADING.length) * 0.8;
  const opacity = useTransform(progress, [start, start + 0.2], [0.16, 1]);
  const last = index === HEADING.length - 1;
  return (
    <motion.span style={{ opacity: reduce ? 1 : opacity }} className={`mr-[0.22em] inline-block ${last ? "text-gold" : ""}`}>
      {word}
    </motion.span>
  );
}

export default function Intro() {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });

  return (
    <section id="story" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">The Story</p>
        </Reveal>

        <h2
          ref={ref}
          className="display mt-8 max-w-[22ch] text-[clamp(2.6rem,8vw,8.2rem)] lg:max-w-[16ch]"
        >
          <span className="sr-only">Every great brand starts with a story.</span>
          <span aria-hidden="true">
            {HEADING.map((word, i) => (
              <Word key={i} word={word} index={i} progress={scrollYProgress} reduce={reduce} />
            ))}
          </span>
        </h2>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12">
          <Reveal className="space-y-6 text-lg leading-relaxed text-mute lg:col-span-6 lg:col-start-7">
            <p className="text-xl text-white sm:text-2xl">
              A successful brand is more than a logo. It&apos;s a strategy, a voice, a visual language, and an
              experience that connects with people.
            </p>
            <p>
              At STORY FRAMES STUDIO X, we bring these elements together to create brands with clarity, character,
              and purpose.
            </p>
          </Reveal>
        </div>

        <ol className="mt-20 border-t border-white/10 lg:mt-28">
          {principles.map((p, i) => (
            <Reveal key={p.number} delay={i * 0.08}>
              <li className="group grid items-baseline gap-4 border-b border-white/10 py-8 transition-colors duration-500 hover:bg-white/[0.02] sm:py-10 lg:grid-cols-12 lg:gap-8">
                <span className="text-stroke-gold font-display text-5xl font-black tracking-tightest sm:text-6xl lg:col-span-2">
                  {p.number}
                </span>
                <h3 className="display text-[clamp(1.7rem,4vw,3.6rem)] transition-all duration-500 group-hover:translate-x-3 group-hover:text-gold lg:col-span-6">
                  {p.title}
                </h3>
                <p className="max-w-md text-mute lg:col-span-4">{p.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
