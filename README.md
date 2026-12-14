# STORY FRAMES STUDIO X: Website

Premium dark-mode branding agency site built with **Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide · React Hook Form + Zod**.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in what you have
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## What to fill in before launch

Nothing is invented. Every contact detail shows its `[INSERT ...]` placeholder until you set it in `.env.local`:

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, social previews |
| `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_DOMAIN`, `NEXT_PUBLIC_LOCATION` | Contact section, footer, menu |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Floating WhatsApp button, "Let's talk", "Send via WhatsApp" (international format) |
| `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_LINKEDIN_URL` | Footer + contact section links |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Email delivery of the contact form (via [Resend](https://resend.com)) |

Until the email variables are set, `/api/contact` returns a clear "not set up" response and the form says so. It never pretends to have sent a message. WhatsApp hand-off works as soon as the number is set.

## Content that is placeholder by design

- **Portfolio** (`lib/content.ts` → `work`): seven clearly badged *Sample project* concepts with generated artwork in `public/work/`. Replace images and copy with real case studies.
- **Testimonials** (`lib/content.ts` → `testimonials`): marked *Placeholder*. Replace with real, permissioned feedback.
- **Privacy policy** (`app/privacy/page.tsx`): a draft template with bracketed gaps; have it reviewed for your jurisdiction.
- **Budget ranges** (`lib/content.ts` → `budgetOptions`): currency-neutral tiers; swap in real ranges in your currency.

## Structure

```
app/            layout, page, privacy, /api/contact, sitemap, robots, OG image
components/     Hero*, Intro, Services (+ServiceArt), Process, Work, Why, Industries,
                Testimonials, FinalCTA, Contact, Footer, Navbar, ui/*
lib/            content.ts (all copy), site.ts (contact config), schema.ts (Zod)
public/work/    sample artwork (SVG)
```

All copy lives in `lib/content.ts`; edit there rather than inside components.

## Behaviour notes

- **Reduced motion:** `MotionConfig reducedMotion="user"`, a static hero canvas, and CSS that stops the marquee/spin animations.
- **Accessibility:** skip link, labelled form fields with `aria-describedby` errors, keyboard-trapped full-screen menu, focus-visible rings, semantic landmarks.
- **Service CTAs** ("Let's build your brand") and the industry "Plan your project" button pre-select that option in the contact form.
- **Spam protection:** hidden honeypot field plus a simple per-instance rate limit in the API route (use a shared store for strict limits on multi-instance hosting).
- Fonts (Archivo, Manrope) load through `next/font` at build time.
