"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { profile } from "@/data/profile";
import { INQUIRY_LABELS, type ContactField, type ContactFormState } from "@/lib/contact-options";
import { contactSchema, type ContactInput } from "@/lib/validators";

/* ------------------------------------------------------------------
   Rate limit — fixed window, in-memory.
   Per server instance only: good enough to blunt casual abuse. For
   multi-instance production use, swap for Upstash Ratelimit.
------------------------------------------------------------------- */
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };
const hits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + RATE_LIMIT.windowMs });
    if (hits.size > 5000) {
      for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
    }
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT.max;
}

async function clientKey(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "anonymous";
}

const SUCCESS: ContactFormState = {
  status: "success",
  message: "Terima kasih — brief Anda sudah terkirim. Tegar akan membalas melalui email secepatnya.",
};

const str = (value: FormDataEntryValue | null) => (typeof value === "string" ? value : "");

function buildEmail(data: ContactInput) {
  const type = INQUIRY_LABELS[data.inquiryType];
  const subject = `[Portofolio] ${type} — ${data.name}${data.organization ? ` (${data.organization})` : ""}`;
  const text = [
    `Jenis kebutuhan : ${type}`,
    `Nama            : ${data.name}`,
    `Email           : ${data.email}`,
    `Brand/Perusahaan: ${data.organization ?? "-"}`,
    "",
    "Pesan / Brief:",
    data.message,
  ].join("\n");
  return { subject, text };
}

export async function submitContact(_prev: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const raw = {
    name: str(formData.get("name")),
    email: str(formData.get("email")),
    organization: str(formData.get("organization")),
    inquiryType: str(formData.get("inquiryType")),
    message: str(formData.get("message")),
  } satisfies Record<ContactField, string>;

  // Honeypot filled → pretend success, send nothing.
  if (str(formData.get("website")).length > 0) return SUCCESS;

  if (isRateLimited(await clientKey())) {
    return {
      status: "error",
      message: "Terlalu banyak percobaan. Silakan coba lagi dalam beberapa menit, atau hubungi lewat WhatsApp.",
      values: raw,
    };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    return {
      status: "error",
      message: "Beberapa isian perlu diperbaiki.",
      fieldErrors: fieldErrors as ContactFormState["fieldErrors"],
      values: raw,
    };
  }

  const data = parsed.data;
  const { subject, text } = buildEmail(data);
  const apiKey = process.env.RESEND_API_KEY;

  // Local fallback: no API key → log the payload and report success so the UI is fully testable.
  if (!apiKey) {
    console.info(
      "\n[contact] RESEND_API_KEY belum disetel — email tidak dikirim. Payload:\n" +
        `  Subject: ${subject}\n` +
        text
          .split("\n")
          .map((line) => `  ${line}`)
          .join("\n") +
        "\n",
    );
    return SUCCESS;
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portofolio TPS <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || profile.email,
      replyTo: data.email,
      subject,
      text,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return {
        status: "error",
        message: "Pesan gagal terkirim. Silakan coba lagi atau hubungi langsung lewat email/WhatsApp.",
        values: raw,
      };
    }
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return {
      status: "error",
      message: "Terjadi kendala di server. Silakan hubungi langsung lewat email atau WhatsApp.",
      values: raw,
    };
  }

  return SUCCESS;
}
