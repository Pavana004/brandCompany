"use client";

import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/site";

/** Floating WhatsApp button. Renders only when a real number is configured. */
export default function WhatsAppFloat() {
  const href = whatsappHref("Hello STORY FRAMES STUDIO X, I'd like to discuss a project.");
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_10px_40px_rgba(200,155,60,0.35)] transition-transform duration-300 hover:scale-110"
    >
      <MessageCircle aria-hidden="true" className="h-6 w-6" />
    </a>
  );
}
