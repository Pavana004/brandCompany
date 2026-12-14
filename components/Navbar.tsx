"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X as CloseIcon } from "lucide-react";
import Logo from "./Logo";
import Button from "./ui/Button";
import { navLinks } from "@/lib/content";
import { site, isPlaceholder } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const scope = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const close = useCallback(() => {
    setOpen(false);
    toggle.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstLink.current?.focus(), 350);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !scope.current) return;
      const focusable = Array.from(
        scope.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((el) => el.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <div ref={scope}>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gold"
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          solid && !open ? "border-b border-white/5 bg-ink/75 backdrop-blur-md" : "border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-[1480px] items-center justify-between px-5 py-4 sm:px-8 lg:px-14 lg:py-5"
        >
          <Link href="/" aria-label={`${site.name} — home`} onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <Button href="/#contact" className="hidden !px-6 !py-3 md:inline-flex" icon={false}>
              START A PROJECT
            </Button>
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 py-3 pl-5 pr-4 font-display text-[0.72rem] font-bold uppercase tracking-[0.22em] transition-colors hover:border-gold hover:text-gold"
            >
              <span>{open ? "Close" : "Menu"}</span>
              {open ? <CloseIcon aria-hidden="true" className="h-4 w-4" /> : <Menu aria-hidden="true" className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 overflow-y-auto bg-ink"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-gold/10 blur-[120px]"
            />
            <div className="mx-auto flex min-h-full max-w-[1480px] flex-col justify-between gap-12 px-5 pb-10 pt-28 sm:px-8 lg:px-14">
              <ul className="flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.05, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-white/10"
                  >
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-5 py-3 sm:py-4"
                    >
                      <span className="font-display text-xs font-bold tracking-[0.3em] text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="display text-[clamp(2.2rem,7vw,5.5rem)] transition-all duration-300 group-hover:translate-x-3 group-hover:text-gold">
                        {link.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="flex flex-col justify-between gap-6 text-sm text-mute sm:flex-row sm:items-end">
                <p className="max-w-sm font-display text-xs font-bold uppercase leading-relaxed tracking-[0.2em]">
                  {site.tagline}
                </p>
                <div className="flex flex-col gap-1 sm:text-right">
                  <span className={isPlaceholder(site.contact.email) ? "opacity-70" : ""}>{site.contact.email}</span>
                  <span className={isPlaceholder(site.contact.phone) ? "opacity-70" : ""}>{site.contact.phone}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
