"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./ui/Reveal";
import { work, workCategories, type WorkCategory } from "@/lib/content";

const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function Work() {
  const [filter, setFilter] = useState<"All" | WorkCategory>("All");
  const items = filter === "All" ? work : work.filter((w) => w.category === filter);

  return (
    <section id="work" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Selected Work</p>
        </Reveal>
        <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal delay={0.05}>
            <h2 className="display max-w-4xl text-[clamp(2.4rem,6.6vw,6.4rem)]">
              WORK THAT SPEAKS
              <br />
              FOR <span className="text-gold">ITSELF.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="leading-relaxed text-mute">
              The projects below are{" "}
              <span className="font-bold text-white">clearly labelled sample concepts</span> that show how we
              approach each discipline. Real case studies will replace them as they are published.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-12">
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {(["All", ...workCategories] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={`rounded-full border px-4 py-2 font-display text-[0.68rem] font-bold uppercase tracking-[0.18em] transition-colors duration-300 ${
                  filter === c
                    ? "border-gold bg-gold text-ink"
                    : "border-white/15 text-mute hover:border-white/50 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 lg:grid-cols-12" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`group ${spans[i % spans.length]} ${i % 2 === 1 ? "lg:mt-24" : ""}`}
              >
                <div
                  tabIndex={0}
                  role="group"
                  aria-label={`${item.title}: ${item.category}, ${item.industry}. Sample project.`}
                  className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-surface outline-offset-4"
                >
                  <Image
                    src={item.image}
                    alt={`${item.title} sample artwork`}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105 group-focus-within:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1.5 font-display text-[0.6rem] font-bold uppercase tracking-[0.22em] text-gold backdrop-blur">
                    Sample project
                  </span>

                  <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/90 p-6 backdrop-blur-md transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0">
                    <p className="font-display text-[0.62rem] font-bold uppercase tracking-[0.24em] text-cyan">
                      Concept includes
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {item.includes.map((inc) => (
                        <li
                          key={inc}
                          className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/85"
                        >
                          {inc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex items-start justify-between gap-6">
                  <div>
                    <p className="font-display text-[0.66rem] font-bold uppercase tracking-[0.24em] text-gold">
                      {item.category} <span className="text-white/30">/</span> {item.industry}
                    </p>
                    <h3 className="display mt-3 text-[clamp(1.5rem,2.6vw,2.2rem)]">{item.title}</h3>
                    <p className="mt-3 max-w-md leading-relaxed text-mute">{item.description}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
