"use client";

import Button from "./ui/Button";
import Magnetic from "./ui/Magnetic";
import Reveal from "./ui/Reveal";
import { whatsappHref } from "@/lib/site";

export default function FinalCTA() {
  const talk = whatsappHref("Hello STORY FRAMES STUDIO X, I'd like to talk about a project.");

  return (
    <section
      id="start"
      className="noise relative isolate overflow-hidden bg-black px-5 py-32 text-center sm:px-8 sm:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[34rem] w-[min(70rem,140vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-[-8rem] -z-10 h-[24rem] w-[24rem] rounded-full bg-cyan/10 blur-[130px]"
      />

      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="eyebrow">The Next Chapter</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display mt-8 text-[clamp(2.4rem,7.2vw,7.4rem)]">
            YOUR NEXT CHAPTER STARTS WITH A <span className="text-gold">STRONGER BRAND.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-mute sm:text-xl">
            Whether you&apos;re launching something new, redefining your identity, or ready to grow, let&apos;s create
            something meaningful together.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <Button href="#contact">START YOUR PROJECT</Button>
          </Magnetic>
          <Button
            href={talk ?? "#contact"}
            external={Boolean(talk)}
            variant="outline"
            title={talk ? "Chat on WhatsApp" : "Go to the contact form"}
          >
            LET&apos;S TALK
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
