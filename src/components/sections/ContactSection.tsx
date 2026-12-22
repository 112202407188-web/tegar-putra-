"use client";

import { ArrowUpRight, Asterisk, Check, CircleAlert, Copy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useActionState, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { submitContact } from "@/actions/contact";
import { NAV_ITEMS } from "@/components/sections/Navbar";
import { KineticLabel, KineticLink } from "@/components/ui/KineticLink";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import { Scribble } from "@/components/ui/Scribble";
import { Eyebrow, Serif, Topography } from "@/components/ui/Type";
import { activeSocials, profile } from "@/data/profile";
import {
  CONTACT_LIMITS,
  INQUIRY_LABELS,
  INQUIRY_TYPES,
  initialContactState,
  type ContactField,
  type ContactFormState,
} from "@/lib/contact-options";
import { cn } from "@/lib/utils";

const EASE = [0.65, 0.05, 0, 1] as const;

const inputClass =
  "w-full border-0 border-b border-line bg-transparent px-0 py-3 text-base text-cream placeholder:text-sage/60 transition-colors duration-200 hover:border-sage focus:border-lime focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-lime";

/* Services and tools straight from the CV, for the closing marquee. */
const MARQUEE = [
  ...profile.skills.tools.map((tool) => tool.name),
  ...INQUIRY_TYPES.slice(0, 3).map((type) => INQUIRY_LABELS[type]),
  "Short-Form Video",
];

export function ContactSection() {
  const [state, formAction, pending] = useActionState(submitContact, initialContactState);
  const statusRef = useRef<HTMLParagraphElement>(null);

  const errorOf = (field: ContactField) => state.fieldErrors?.[field]?.[0];

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus({ preventScroll: true });
  }, [state]);

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-title"
      data-theme="lime"
      className="relative z-50 -mt-10 rounded-t-panel bg-lime px-2 pb-2 pt-16 text-forest sm:px-4 sm:pt-20"
    >
      <div data-theme="dark" className="relative mx-auto max-w-[1600px] rounded-panel bg-forest text-cream">
        {/* Curved tab on top of the panel. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 40"
          className="absolute -top-[39px] left-1/2 h-10 w-[260px] -translate-x-1/2 text-forest sm:w-[360px]"
          preserveAspectRatio="none"
        >
          <path d="M0 40C46 40 52 0 100 0H260C308 0 314 40 360 40Z" fill="currentColor" />
        </svg>

        <div className="relative overflow-hidden rounded-panel">
          <Topography />

          <div className="relative px-5 pb-14 pt-16 sm:px-10 lg:px-14 lg:pt-20">
            <header className="flex flex-col items-center text-center">
              <Eyebrow index="06">Kontak &amp; Brief</Eyebrow>
              <div className="relative mt-6">
                <Scribble variant="swash" delay={0.5} className="absolute -right-4 -top-9 w-28 sm:-right-10 sm:-top-12 sm:w-48" />
                <RevealText
                  as="h2"
                  id="kontak-title"
                  lines={[
                    <>
                      Punya <Serif>Brief?</Serif>
                    </>,
                    <>
                      Mari <Serif>Bicara.</Serif>
                    </>,
                  ]}
                  className="display text-[clamp(3rem,8.4vw,8rem)]"
                />
              </div>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Untuk endorsement, konten promosi, photo shoot, atau peluang karir dan magang — kirim brief singkat dan
                Tegar akan membalas melalui email.
              </p>
            </header>

            <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14 lg:mt-20">
              <nav aria-label="Halaman" className="col-span-12 hidden lg:col-span-3 lg:block">
                <p className="eyebrow text-muted">Halaman</p>
                <ul className="mt-4 space-y-1">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <KineticLink href={item.href} className="display text-[2rem] hover:text-lime">
                        {item.label}
                      </KineticLink>
                    </li>
                  ))}
                </ul>
              </nav>

              <ContactForm
                state={state}
                formAction={formAction}
                pending={pending}
                errorOf={errorOf}
                statusRef={statusRef}
              />

              <aside aria-label="Kontak langsung" className="col-span-12 lg:col-span-3">
                <DirectChannels />
              </aside>
            </div>
          </div>

          <div className="relative overflow-hidden border-t border-line py-5" aria-hidden="true">
            <div className="flex w-max animate-marquee">
              {[0, 1].map((copy) => (
                <ul key={copy} className="flex shrink-0 items-center">
                  {MARQUEE.map((word, i) => (
                    <li key={`${copy}-${word}`} className="flex items-center">
                      <span
                        className={cn(
                          "px-6 text-[clamp(1.5rem,2.6vw,2.25rem)]",
                          i % 2 === 0 ? "display" : "font-serif uppercase text-olive",
                        )}
                      >
                        {word}
                      </span>
                      <Asterisk size={22} strokeWidth={2.5} className="text-lime" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactForm({
  state,
  formAction,
  pending,
  errorOf,
  statusRef,
}: {
  state: ContactFormState;
  formAction: (payload: FormData) => void;
  pending: boolean;
  errorOf: (field: ContactField) => string | undefined;
  statusRef: RefObject<HTMLParagraphElement | null>;
}) {
  return (
    <form
      action={formAction}
      noValidate
      aria-describedby="contact-status"
      className="col-span-12 lg:col-span-6"
    >
      {/* Honeypot: off-screen, skipped by keyboard and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
        <Field id="name" label="Nama" required error={errorOf("name")}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={CONTACT_LIMITS.name.min}
            maxLength={CONTACT_LIMITS.name.max}
            defaultValue={state.values?.name}
            aria-invalid={Boolean(errorOf("name"))}
            aria-describedby={errorOf("name") ? "name-error" : undefined}
            className={inputClass}
            placeholder="Nama lengkap"
          />
        </Field>

        <Field id="email" label="Email" required error={errorOf("email")}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            defaultValue={state.values?.email}
            aria-invalid={Boolean(errorOf("email"))}
            aria-describedby={errorOf("email") ? "email-error" : undefined}
            className={inputClass}
            placeholder="nama@brand.com"
          />
        </Field>

        <Field id="organization" label="Brand / Perusahaan" hint="Opsional" error={errorOf("organization")} className="sm:col-span-2">
          <input
            id="organization"
            name="organization"
            type="text"
            autoComplete="organization"
            maxLength={CONTACT_LIMITS.organization.max}
            defaultValue={state.values?.organization}
            aria-invalid={Boolean(errorOf("organization"))}
            aria-describedby={errorOf("organization") ? "organization-error" : undefined}
            className={inputClass}
            placeholder="Nama brand, agensi, atau perusahaan"
          />
        </Field>

        <fieldset
          className="sm:col-span-2"
          aria-invalid={Boolean(errorOf("inquiryType"))}
          aria-describedby={errorOf("inquiryType") ? "inquiryType-error" : undefined}
        >
          <legend className="eyebrow text-muted">
            Jenis Kebutuhan <span aria-hidden="true">*</span>
          </legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {INQUIRY_TYPES.map((type, i) => (
              <label
                key={type}
                className="cursor-pointer select-none rounded-full border border-line px-4 py-2.5 text-sm font-semibold transition-colors duration-200 hover:border-sage has-[:checked]:border-lime has-[:checked]:bg-lime has-[:checked]:text-forest has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime has-[:focus-visible]:outline-solid"
              >
                <input
                  type="radio"
                  name="inquiryType"
                  value={type}
                  required={i === 0}
                  defaultChecked={state.values?.inquiryType === type}
                  className="sr-only"
                />
                {INQUIRY_LABELS[type]}
              </label>
            ))}
          </div>
          <FieldError id="inquiryType-error" message={errorOf("inquiryType")} />
        </fieldset>

        <Field id="message" label="Pesan / Brief" required error={errorOf("message")} className="sm:col-span-2">
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            minLength={CONTACT_LIMITS.message.min}
            maxLength={CONTACT_LIMITS.message.max}
            defaultValue={state.values?.message}
            aria-invalid={Boolean(errorOf("message"))}
            aria-describedby={errorOf("message") ? "message-error" : undefined}
            className={cn(inputClass, "resize-y leading-relaxed")}
            placeholder="Produk/jasa, tujuan konten, platform, dan perkiraan jadwal."
          />
        </Field>
      </div>

      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <MagneticButton type="submit" disabled={pending}>
          <KineticLabel>{pending ? "Mengirim…" : "Kirim Brief"}</KineticLabel>
          <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2} />
        </MagneticButton>
        <p className="eyebrow text-muted">* Wajib diisi</p>
      </div>

      <p
        ref={statusRef}
        id="contact-status"
        role="status"
        aria-live="polite"
        tabIndex={-1}
        className={cn(
          "mt-6 flex items-start gap-3 text-sm leading-relaxed text-mist focus:outline-none",
          state.status === "idle" && "sr-only",
        )}
      >
        {state.status === "success" && (
          <Check aria-hidden="true" size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-lime" />
        )}
        {state.status === "error" && (
          <CircleAlert aria-hidden="true" size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-lime" />
        )}
        <span>{state.message}</span>
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  hint,
  required,
  error,
  className,
  children,
}: {
  id: ContactField;
  label: string;
  hint?: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow flex justify-between text-muted">
        <span>
          {label} {required && <span aria-hidden="true">*</span>}
        </span>
        {hint && <span>{hint}</span>}
      </label>
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-2 text-sm font-semibold text-lime">
      <CircleAlert aria-hidden="true" size={14} strokeWidth={2} className="shrink-0" />
      {message}
    </p>
  );
}

function DirectChannels() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const input = document.createElement("textarea");
      input.value = profile.email;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-9">
      <div>
        <p className="eyebrow text-muted">Email</p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-2 block break-all text-[0.95rem] font-semibold underline decoration-line underline-offset-4 transition-colors hover:text-lime hover:decoration-lime"
        >
          {profile.email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="eyebrow mt-4 inline-flex items-center gap-2 rounded-chip border border-current px-3 py-2.5 transition-colors duration-200 hover:border-lime hover:bg-lime hover:text-forest"
        >
          {copied ? (
            <Check aria-hidden="true" size={14} strokeWidth={2} />
          ) : (
            <Copy aria-hidden="true" size={14} strokeWidth={2} />
          )}
          <span className="relative inline-grid overflow-hidden">
            {/* Invisible sizer keeps the button width equal to the longest label. */}
            <span aria-hidden="true" className="invisible col-start-1 row-start-1">
              Salin Email
            </span>
            <AnimatePresence initial={false}>
              <motion.span
                key={copied ? "copied" : "copy"}
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.35, ease: EASE }}
                className="col-start-1 row-start-1 block"
              >
                {copied ? "Disalin" : "Salin Email"}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>
        <span role="status" aria-live="polite" className="sr-only">
          {copied ? "Alamat email disalin ke clipboard." : ""}
        </span>
      </div>

      <div>
        <p className="eyebrow text-muted">WhatsApp</p>
        <p className="mt-2 text-[0.95rem] font-semibold">{profile.phone.display}</p>
        <MagneticButton href={profile.phone.whatsappUrl} external variant="outline" className="mt-4 px-4 py-3">
          <KineticLabel>Chat via WhatsApp</KineticLabel>
          <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
        </MagneticButton>
      </div>

      {activeSocials.length > 0 && (
        <div>
          <p className="eyebrow text-muted">Ikuti</p>
          <ul className="mt-3 space-y-1">
            {activeSocials.map((social) => (
              <li key={social.label}>
                <KineticLink href={social.url} external className="display text-2xl hover:text-lime">
                  {social.label}
                </KineticLink>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <p className="eyebrow text-muted">Domisili</p>
        <p className="mt-2 text-[0.95rem] font-semibold">
          {profile.location.city}, {profile.location.region}
        </p>
      </div>
    </div>
  );
}
