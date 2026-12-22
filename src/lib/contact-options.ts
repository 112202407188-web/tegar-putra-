/** Shared between the client form and the server schema (kept zod-free for the client bundle). */
export const INQUIRY_TYPES = ["endorsement", "promo-content", "photo-model", "career"] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const INQUIRY_LABELS: Record<InquiryType, string> = {
  endorsement: "Endorsement",
  "promo-content": "Konten Promosi",
  "photo-model": "Photo Shoot",
  career: "Peluang Karir",
};

export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  organization: { max: 120 },
  message: { min: 15, max: 1500 },
} as const;

export type ContactField = "name" | "email" | "organization" | "inquiryType" | "message";

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<ContactField, string[]>>;
  /** Echo of submitted values so the form keeps them after a failed submit. */
  values?: Partial<Record<ContactField, string>>;
}

export const initialContactState: ContactFormState = { status: "idle", message: "" };
