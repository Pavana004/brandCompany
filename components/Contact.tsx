"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import ContactDetails from "./ContactDetails";
import { contactSchema, type ContactInput } from "@/lib/schema";
import { budgetOptions, industryOptions, serviceOptions } from "@/lib/content";
import { isPlaceholder, site, whatsappHref } from "@/lib/site";

const defaults: ContactInput = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  industry: "",
  services: [],
  budget: "",
  description: "",
  website: "",
};

type Status = "idle" | "success" | "error" | "unconfigured";

const inputClass =
  "w-full border-0 border-b border-white/20 bg-transparent px-0 py-3 text-base text-white placeholder:text-white/30 transition-colors focus:border-gold focus:outline-none focus:ring-0 aria-[invalid=true]:border-red-400";

function Field({
  id,
  label,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-display text-[0.66rem] font-bold uppercase tracking-[0.24em] text-mute">
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    trigger,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: defaults,
    mode: "onTouched",
  });

  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const selected = watch("services");

  // "Let's build your brand" / "Plan your project" buttons elsewhere pre-fill the form.
  useEffect(() => {
    const onService = (e: Event) => {
      const title = (e as CustomEvent<string>).detail;
      const current = getValues("services") ?? [];
      if (!current.includes(title)) {
        setValue("services", [...current, title], { shouldValidate: true, shouldDirty: true });
      }
    };
    const onIndustry = (e: Event) => {
      setValue("industry", (e as CustomEvent<string>).detail, { shouldValidate: true, shouldDirty: true });
    };
    window.addEventListener("sf:select-service", onService);
    window.addEventListener("sf:select-industry", onIndustry);
    return () => {
      window.removeEventListener("sf:select-service", onService);
      window.removeEventListener("sf:select-industry", onIndustry);
    };
  }, [getValues, setValue]);

  const onSubmit = async (data: ContactInput) => {
    setStatus("idle");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && json.ok) {
        setStatus("success");
        reset(defaults);
        return;
      }
      if (res.status === 501) {
        setStatus("unconfigured");
        setMessage(json.error ?? "Email delivery isn't set up yet.");
        return;
      }
      setStatus("error");
      setMessage(json.error ?? "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  };

  const buildWhatsAppMessage = () => {
    const v = getValues();
    const lines = [
      `Hello ${site.name}, I'd like to discuss a project.`,
      v.fullName && `Name: ${v.fullName}`,
      v.company && `Company: ${v.company}`,
      v.email && `Email: ${v.email}`,
      v.phone && `Phone: ${v.phone}`,
      v.industry && `Industry: ${v.industry}`,
      v.services?.length ? `Services: ${v.services.join(", ")}` : "",
      v.budget && `Budget: ${v.budget}`,
      v.description && `Project: ${v.description}`,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const waConfigured = !isPlaceholder(site.contact.whatsapp);

  const sendViaWhatsApp = async () => {
    // Only the essentials are required for a WhatsApp hand-off.
    const ok = await trigger(["fullName", "description"]);
    if (!ok) return;
    const href = whatsappHref(buildWhatsAppMessage());
    if (href) window.open(href, "_blank", "noopener,noreferrer");
  };

  const describedBy = (id: string, has?: string) => (has ? `${id}-error` : undefined);

  return (
    <section id="contact" className="section border-t border-white/5">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">Contact</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display mt-8 text-[clamp(2.2rem,5vw,4.8rem)]">
              LET&apos;S CREATE SOMETHING THAT <span className="text-gold">MATTERS.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <ContactDetails />
          </Reveal>
          <Reveal delay={0.15} className="mt-8">
            <Button
              href={whatsappHref("Hello STORY FRAMES STUDIO X, I'd like to discuss a project.") ?? undefined}
              external
              variant="outline"
              disabled={!waConfigured}
              title={waConfigured ? "Chat on WhatsApp" : "Add NEXT_PUBLIC_WHATSAPP_NUMBER to enable WhatsApp"}
              icon={false}
            >
              <span className="inline-flex items-center gap-3">
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                CHAT ON WHATSAPP
              </span>
            </Button>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7">
          <div className="border border-white/10 bg-surface p-6 sm:p-10">
            {status === "success" ? (
              <div role="status" className="py-10 text-center">
                <CheckCircle2 aria-hidden="true" className="mx-auto h-12 w-12 text-gold" />
                <h3 className="display mt-6 text-3xl">Enquiry received.</h3>
                <p className="mx-auto mt-4 max-w-md text-mute">
                  Thank you. We&apos;ll review your project details and get back to you shortly.
                </p>
                <Button variant="outline" className="mt-8" onClick={() => setStatus("idle")}>
                  SEND ANOTHER ENQUIRY
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Project enquiry form" className="space-y-8">
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field id="fullName" label="Full Name" required error={errors.fullName?.message}>
                    <input
                      id="fullName"
                      autoComplete="name"
                      aria-invalid={!!errors.fullName}
                      aria-describedby={describedBy("fullName", errors.fullName?.message)}
                      className={inputClass}
                      placeholder="Your name"
                      {...register("fullName")}
                    />
                  </Field>
                  <Field id="company" label="Company Name" error={errors.company?.message}>
                    <input
                      id="company"
                      autoComplete="organization"
                      aria-invalid={!!errors.company}
                      aria-describedby={describedBy("company", errors.company?.message)}
                      className={inputClass}
                      placeholder="Your company"
                      {...register("company")}
                    />
                  </Field>
                  <Field id="email" label="Email Address" required error={errors.email?.message}>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      aria-invalid={!!errors.email}
                      aria-describedby={describedBy("email", errors.email?.message)}
                      className={inputClass}
                      placeholder="you@company.com"
                      {...register("email")}
                    />
                  </Field>
                  <Field id="phone" label="Phone Number" error={errors.phone?.message}>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      aria-invalid={!!errors.phone}
                      aria-describedby={describedBy("phone", errors.phone?.message)}
                      className={inputClass}
                      placeholder="+00 000 000 0000"
                      {...register("phone")}
                    />
                  </Field>
                  <Field id="industry" label="Industry" required error={errors.industry?.message}>
                    <select
                      id="industry"
                      aria-invalid={!!errors.industry}
                      aria-describedby={describedBy("industry", errors.industry?.message)}
                      className={`${inputClass} appearance-none`}
                      {...register("industry")}
                    >
                      <option value="" className="bg-ink">
                        Select your industry
                      </option>
                      {industryOptions.map((o) => (
                        <option key={o} value={o} className="bg-ink">
                          {o}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="budget" label="Project Budget" required error={errors.budget?.message}>
                    <select
                      id="budget"
                      aria-invalid={!!errors.budget}
                      aria-describedby={describedBy("budget", errors.budget?.message)}
                      className={`${inputClass} appearance-none`}
                      {...register("budget")}
                    >
                      <option value="" className="bg-ink">
                        Select a range
                      </option>
                      {budgetOptions.map((o) => (
                        <option key={o} value={o} className="bg-ink">
                          {o}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <fieldset aria-describedby={errors.services ? "services-error" : undefined}>
                  <legend className="font-display text-[0.66rem] font-bold uppercase tracking-[0.24em] text-mute">
                    Services Required<span className="text-gold"> *</span>
                  </legend>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {serviceOptions.map((option, i) => {
                      const id = `service-opt-${i}`;
                      const checked = selected?.includes(option);
                      return (
                        <div key={option}>
                          <input id={id} type="checkbox" value={option} className="peer sr-only" {...register("services")} />
                          <label
                            htmlFor={id}
                            className={`inline-flex cursor-pointer select-none items-center rounded-full border px-4 py-2.5 text-sm transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan ${
                              checked
                                ? "border-gold bg-gold text-ink"
                                : "border-white/20 text-white/80 hover:border-white/50"
                            }`}
                          >
                            {option}
                          </label>
                        </div>
                      );
                    })}
                  </div>
                  {errors.services && (
                    <p id="services-error" role="alert" className="mt-3 text-sm text-red-400">
                      {errors.services.message as string}
                    </p>
                  )}
                </fieldset>

                <Field id="description" label="Project Description" required error={errors.description?.message}>
                  <textarea
                    id="description"
                    rows={5}
                    aria-invalid={!!errors.description}
                    aria-describedby={describedBy("description", errors.description?.message)}
                    className={`${inputClass} resize-y`}
                    placeholder="Tell us about your business, what you need, and your timeline."
                    {...register("description")}
                  />
                </Field>

                {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
                <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                  <label>
                    Leave this field empty
                    <input tabIndex={-1} autoComplete="off" {...register("website")} />
                  </label>
                </div>

                {(status === "error" || status === "unconfigured") && (
                  <div role="alert" className="border border-red-400/40 bg-red-400/10 p-4 text-sm text-red-200">
                    <p>{message}</p>
                    {status === "unconfigured" && (
                      <p className="mt-2 text-red-200/80">
                        {waConfigured
                          ? "You can send the same details through WhatsApp instead."
                          : "Please use the contact details on this page to reach us."}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button type="submit" disabled={isSubmitting} icon={false}>
                    <span className="inline-flex items-center gap-3">
                      {isSubmitting ? (
                        <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send aria-hidden="true" className="h-4 w-4" />
                      )}
                      {isSubmitting ? "SENDING..." : "SEND ENQUIRY"}
                    </span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={sendViaWhatsApp}
                    disabled={!waConfigured}
                    title={waConfigured ? "Send these details via WhatsApp" : "WhatsApp number not set yet"}
                    icon={false}
                  >
                    <span className="inline-flex items-center gap-3">
                      <MessageCircle aria-hidden="true" className="h-4 w-4" />
                      SEND VIA WHATSAPP
                    </span>
                  </Button>
                </div>
                <p className="text-xs text-mute">
                  Fields marked * are required. We use your details only to respond to your enquiry. See our{" "}
                  <a href="/privacy" className="underline underline-offset-4 hover:text-gold">
                    privacy policy
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
