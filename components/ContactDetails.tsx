import {
  externalHref,
  isPlaceholder,
  mailHref,
  site,
  telHref,
  whatsappHref,
} from "@/lib/site";

type Row = {
  label: string;
  value: string;
  href: string | null;
  external?: boolean;
};

export default function ContactDetails({
  compact = false,
}: {
  compact?: boolean;
}) {
  const c = site.contact;
  const rows: Row[] = [
    { label: "Company", value: c.company, href: null },
    { label: "Phone", value: c.phone, href: telHref(c.phone) },
    // { label: "WhatsApp", value: c.whatsapp, href: whatsappHref(), external: true },
    // { label: "Email", value: c.email, href: mailHref(c.email) },
    // { label: "Website", value: c.website, href: externalHref(c.website), external: true },
    // { label: "Instagram", value: c.instagram, href: externalHref(c.instagram), external: true },
    // { label: "LinkedIn", value: c.linkedin, href: externalHref(c.linkedin), external: true },
    { label: "Location", value: c.location, href: null },
  ];

  return (
    <dl
      className={
        compact
          ? "space-y-3 text-sm"
          : "divide-y divide-white/10 border-y border-white/10"
      }
    >
      {rows.map((row) => (
        <div
          key={row.label}
          className={
            compact
              ? "flex flex-col gap-0.5"
              : "grid grid-cols-[7rem_1fr] items-baseline gap-4 py-4 sm:grid-cols-[9rem_1fr]"
          }
        >
          <dt className="font-display text-[0.64rem] font-bold uppercase tracking-[0.24em] text-gold">
            {row.label}
          </dt>
          <dd
            className={`break-words ${isPlaceholder(row.value) ? "text-mute/70" : "text-white"}`}
          >
            {row.href ? (
              <a
                href={row.href}
                className="underline decoration-white/20 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
                {...(row.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {row.value}
              </a>
            ) : (
              row.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
