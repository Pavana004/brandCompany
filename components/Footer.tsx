import type { ReactNode } from "react";
import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import Logo from "./Logo";
import ContactDetails from "./ContactDetails";
import { navLinks, services } from "@/lib/content";
import { externalHref, site } from "@/lib/site";

function Social({ label, href, children }: { label: string; href: string | null; children: ReactNode }) {
  const cls =
    "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors";
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${cls} hover:border-gold hover:text-gold`}
    >
      {children}
    </a>
  ) : (
    <span role="img" aria-label={`${label} (link not added yet)`} title={`${label}: add the URL in your environment settings`} className={`${cls} opacity-40`}>
      {children}
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="noise relative overflow-hidden border-t border-white/10 bg-black px-5 pb-10 pt-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1480px]">
        <p className="display text-[clamp(1.9rem,6.2vw,6.4rem)]">
          <span className="block text-stroke-white">WE BUILD BRANDS.</span>
          <span className="block text-stroke-gold">WE CREATE EXPERIENCES.</span>
          <span className="block">WE TELL STORIES.</span>
        </p>
        <p className="sr-only">{site.statement}</p>

        <div className="mt-20 grid gap-12 border-t border-white/10 pt-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${site.name} — home`}>
              <Logo />
            </Link>
            <p className="mt-6 max-w-xs text-mute">{site.tagline}</p>
            <div className="mt-6 flex gap-3">
              <Social label="Instagram" href={externalHref(site.contact.instagram)}>
                <Instagram aria-hidden="true" className="h-4 w-4" />
              </Social>
              <Social label="LinkedIn" href={externalHref(site.contact.linkedin)}>
                <Linkedin aria-hidden="true" className="h-4 w-4" />
              </Social>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <h2 className="font-display text-[0.66rem] font-bold uppercase tracking-[0.26em] text-gold">Navigate</h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-mute transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="font-display text-[0.66rem] font-bold uppercase tracking-[0.26em] text-gold">Services</h2>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/#service-${s.id}`} className="text-mute transition-colors hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-display text-[0.66rem] font-bold uppercase tracking-[0.26em] text-gold">Contact</h2>
            <div className="mt-5">
              <ContactDetails compact />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm text-mute sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <Link href="/privacy" className="transition-colors hover:text-white">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
