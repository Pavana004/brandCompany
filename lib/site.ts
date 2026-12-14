const ph = (value: string | undefined, placeholder: string) =>
  value && value.trim().length > 0 ? value.trim() : placeholder;

/**
 * Central site configuration. Every contact value comes from an environment
 * variable; if it is not set, the brief's [INSERT ...] placeholder is shown.
 * NOTE: NEXT_PUBLIC_* variables must be referenced literally so Next can inline them.
 */
export const site = {
  name: "STORY FRAMES STUDIO X",
  tagline: "We Build Brands. We Create Experiences. We Tell Stories.",
  statement: "WE BUILD BRANDS. WE CREATE EXPERIENCES. WE TELL STORIES.",
  description:
    "STORY FRAMES STUDIO X is a creative branding and business growth studio helping businesses build memorable identities, communicate clearly, create consistent brand experiences, and grow through digital and offline channels.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  contact: {
    company: "STORY FRAMES STUDIO X",
    phone: ph(process.env.NEXT_PUBLIC_PHONE, "[INSERT BUSINESS PHONE NUMBER]"),
    whatsapp: ph(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, "[INSERT WHATSAPP NUMBER]"),
    email: ph(process.env.NEXT_PUBLIC_EMAIL, "[INSERT BUSINESS EMAIL]"),
    website: ph(process.env.NEXT_PUBLIC_DOMAIN, "[INSERT DOMAIN]"),
    instagram: ph(process.env.NEXT_PUBLIC_INSTAGRAM_URL, "[INSERT INSTAGRAM URL]"),
    linkedin: ph(process.env.NEXT_PUBLIC_LINKEDIN_URL, "[INSERT LINKEDIN URL]"),
    location: ph(process.env.NEXT_PUBLIC_LOCATION, "[INSERT BUSINESS LOCATION]"),
  },
};

export const isPlaceholder = (value: string) => value.startsWith("[INSERT");

export const telHref = (value: string) =>
  isPlaceholder(value) ? null : `tel:${value.replace(/[^\d+]/g, "")}`;

export const mailHref = (value: string) => (isPlaceholder(value) ? null : `mailto:${value}`);

export const externalHref = (value: string) =>
  isPlaceholder(value) ? null : /^https?:\/\//i.test(value) ? value : `https://${value}`;

export const whatsappHref = (message?: string) => {
  const number = site.contact.whatsapp;
  if (isPlaceholder(number)) return null;
  const digits = number.replace(/[^\d]/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
};
