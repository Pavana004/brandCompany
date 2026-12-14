"use client";

import { useRef, type PointerEvent } from "react";
import { motion } from "framer-motion";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import ServiceArt from "./ServiceArt";
import { services, type Service } from "@/lib/content";

type Look = {
  card: string;
  art: string;
  accent: string;
  bullet: string;
  muted: string;
  button: "outline" | "dark";
  glow: string;
  grid?: boolean;
};

/** Each service gets its own visual identity: colour, motif and surface treatment. */
const looks: Record<Service["id"], Look> = {
  research: {
    card: "border border-white/10 bg-surface hover:border-gold/50",
    art: "text-gold/30",
    accent: "text-gold",
    bullet: "bg-gold",
    muted: "text-mute",
    button: "outline",
    glow: "rgba(200,155,60,0.14)",
  },
  verbal: {
    card: "border border-white/10 bg-surface hover:border-cyan/50",
    art: "text-cyan/35",
    accent: "text-cyan",
    bullet: "bg-cyan",
    muted: "text-mute",
    button: "outline",
    glow: "rgba(0,217,255,0.12)",
  },
  visual: {
    card: "border border-gold bg-gold text-ink",
    art: "text-ink/20",
    accent: "text-ink",
    bullet: "bg-ink",
    muted: "text-ink/75",
    button: "dark",
    glow: "rgba(255,255,255,0.22)",
  },
  governance: {
    card: "border border-cyan/25 bg-ink hover:border-cyan/60",
    art: "text-cyan/35",
    accent: "text-cyan",
    bullet: "bg-cyan",
    muted: "text-mute",
    button: "outline",
    glow: "rgba(0,217,255,0.12)",
    grid: true,
  },
  collateral: {
    card: "border border-white/10 bg-raised hover:border-gold/50",
    art: "text-gold/30",
    accent: "text-gold",
    bullet: "bg-gold",
    muted: "text-mute",
    button: "outline",
    glow: "rgba(200,155,60,0.14)",
  },
  growth: {
    card: "border border-white/10 bg-surface hover:border-gold/50",
    art: "text-gold/30",
    accent: "text-gold",
    bullet: "bg-gold",
    muted: "text-mute",
    button: "outline",
    glow: "rgba(200,155,60,0.18)",
  },
};

const clean = (s: string) => s.replace(/\.$/, "");

function List({
  items,
  bullet,
  cols,
}: {
  items: string[];
  bullet: string;
  cols?: boolean;
}) {
  return (
    <ul className={`grid gap-x-8 gap-y-2.5 ${cols ? "md:grid-cols-2" : ""}`}>
      {items.map((d) => (
        <li
          key={d}
          className="flex min-w-0 items-start gap-3 break-words text-[0.92rem] leading-snug"
        >
          <span
            aria-hidden="true"
            className={`mt-[0.5rem] h-1.5 w-1.5 shrink-0 ${bullet}`}
          />
          {clean(d)}
        </li>
      ))}
    </ul>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const look = looks[service.id];
  const ref = useRef<HTMLElement>(null);
  const grouped = !Array.isArray(service.deliverables);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const choose = () =>
    window.dispatchEvent(
      new CustomEvent("sf:select-service", { detail: service.title }),
    );

  return (
    <motion.article
      ref={ref}
      id={`service-${service.id}`}
      onPointerMove={onMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.8,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      data-reveal
      className={`group relative isolate flex min-w-0 flex-col overflow-hidden p-6 transition-colors duration-500 sm:p-10 ${look.card} ${service.span}`}
    >
      {look.grid && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,217,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.08) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), ${look.glow}, transparent 60%)`,
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-8 -top-8 -z-10 h-60 w-60 transition-transform duration-700 ease-out group-hover:rotate-3 group-hover:scale-110 sm:h-80 sm:w-80 ${look.art}`}
      >
        <ServiceArt id={service.id} />
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
        <span
          className={`shrink-0 font-display text-sm font-bold tracking-[0.3em] ${look.accent}`}
        >
          {service.number}
        </span>
        <span
          className={`min-w-0 break-words font-display text-[0.68rem] font-bold uppercase tracking-[0.24em] ${look.muted}`}
        >
          {service.title}
        </span>
      </div>

      <h3
        className={`display mt-8 max-w-[18ch] break-words ${
          service.big
            ? "text-[clamp(1.9rem,3.6vw,3.5rem)]"
            : "text-[clamp(1.6rem,2.4vw,2.3rem)]"
        }`}
      >
        {service.headline}
      </h3>

      <p className={`mt-5 max-w-xl break-words leading-relaxed ${look.muted}`}>
        {service.description}
      </p>

      <div className="mt-8 flex-1">
        <p
          className={`mb-4 font-display text-[0.66rem] font-bold uppercase tracking-[0.26em] ${look.accent}`}
        >
          Deliverables
        </p>
        {grouped ? (
          <div className="grid gap-8 sm:grid-cols-2">
            {Object.entries(
              service.deliverables as Record<string, string[]>,
            ).map(([group, items]) => (
              <div key={group} className="min-w-0">
                <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.2em]">
                  {group}
                </p>
                <List items={items} bullet={look.bullet} />
              </div>
            ))}
          </div>
        ) : (
          <List
            items={service.deliverables as string[]}
            bullet={look.bullet}
            cols={service.big}
          />
        )}
      </div>

      <div className="mt-10 w-full">
        <Button
          href="#contact"
          onClick={choose}
          variant={look.button}
          className="w-full max-w-full whitespace-normal px-4 text-center leading-snug sm:w-auto sm:px-7"
        >
          {"LET'S BUILD YOUR BRAND"}
        </Button>
      </div>
    </motion.article>
  );
}

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Our Services</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display mt-8 max-w-5xl text-[clamp(2.4rem,6.6vw,6.4rem)]">
            Six disciplines.
            <br />
            <span className="text-gold">One connected brand.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
            Work with us on a single discipline or the full journey, from the
            first strategy workshop to ongoing brand care.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6 ">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
