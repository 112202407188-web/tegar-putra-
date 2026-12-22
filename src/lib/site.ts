/**
 * Canonical site URL. Set NEXT_PUBLIC_SITE_URL in production (e.g. on Vercel)
 * so OpenGraph, sitemap and JSON-LD resolve to absolute production URLs.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const SITE_TITLE = "Tegar Putra Setiawan — Content Creator & Mahasiswa Sistem Informasi";

export const SITE_DESCRIPTION =
  "Portofolio Tegar Putra Setiawan, Content Creator Freelance asal Semarang dan mahasiswa S1 Sistem Informasi UDINUS. Konten promosi short-form, fotografi, dan alur kerja dari brief hingga publikasi.";

/** Last meaningful content update — used by sitemap.ts (kept static for prerendering). */
export const CONTENT_UPDATED_AT = "2026-12-02";
