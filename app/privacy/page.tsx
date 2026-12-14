import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles information you send through this website.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const c = site.contact;
  return (
    <article className="section pt-36 sm:pt-44">
      <div className="container-x max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="display mt-8 text-[clamp(2.4rem,6vw,5rem)]">Privacy Policy</h1>

        <p className="mt-8 border border-cyan/40 bg-cyan/5 p-4 text-sm text-cyan">
          Draft template. Have this reviewed against the laws that apply to your business and complete every
          bracketed item before launch.
        </p>

        <div className="mt-12 space-y-10 leading-relaxed text-mute [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:uppercase [&_h2]:tracking-tight [&_h2]:text-white">
          <section>
            <h2>Who we are</h2>
            <p>
              This website is operated by {site.name}. You can reach us at {c.email} or {c.phone}. Business
              location: {c.location}.
            </p>
          </section>

          <section>
            <h2>Information we collect</h2>
            <p>
              When you use the enquiry form we collect the details you enter: your name, company name, email
              address, phone number, industry, the services you are interested in, your project budget range, and
              your project description. This site does not use advertising trackers.
            </p>
          </section>

          <section>
            <h2>How we use it</h2>
            <p>
              We use this information only to respond to your enquiry, prepare proposals, and manage the
              conversation that follows. We do not sell your information.
            </p>
          </section>

          <section>
            <h2>Who receives it</h2>
            <p>
              Enquiries are delivered to us by email through a transactional email provider. If you choose the
              &ldquo;Send via WhatsApp&rdquo; option, the details you chose to send are shared with us through
              WhatsApp under WhatsApp&apos;s own terms and privacy policy. [Add any other processors you use.]
            </p>
          </section>

          <section>
            <h2>How long we keep it</h2>
            <p>[Insert retention period, for example how long enquiry emails are kept.]</p>
          </section>

          <section>
            <h2>Your choices</h2>
            <p>
              You can ask us to access, correct, or delete the information you have sent us by contacting us at the
              email address above. [Add any rights and procedures required in your jurisdiction.]
            </p>
          </section>

          <section>
            <h2>Changes</h2>
            <p>We may update this policy from time to time. [Insert last-updated date.]</p>
          </section>
        </div>

        <Link href="/" className="mt-14 inline-block font-display text-sm font-bold uppercase tracking-[0.2em] text-gold underline underline-offset-8">
          Back to home
        </Link>
      </div>
    </article>
  );
}
