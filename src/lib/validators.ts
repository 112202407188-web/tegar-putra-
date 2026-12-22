import { z } from "zod";
import { CONTACT_LIMITS, INQUIRY_TYPES } from "@/lib/contact-options";

const { name, organization, message } = CONTACT_LIMITS;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(name.min, `Nama minimal ${name.min} karakter.`)
    .max(name.max, `Nama maksimal ${name.max} karakter.`),
  email: z.string().trim().pipe(z.email("Format email belum valid.")),
  organization: z
    .string()
    .trim()
    .max(organization.max, `Maksimal ${organization.max} karakter.`)
    .optional()
    .transform((value) => (value ? value : undefined)),
  inquiryType: z.enum(INQUIRY_TYPES, "Pilih jenis kebutuhan."),
  message: z
    .string()
    .trim()
    .min(message.min, `Ceritakan brief minimal ${message.min} karakter.`)
    .max(message.max, `Brief maksimal ${message.max} karakter.`),
  /** Honeypot — real users never see or fill this field. */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
