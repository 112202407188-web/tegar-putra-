# Portofolio — Tegar Putra Setiawan

Personal portfolio for Tegar Putra Setiawan (Content Creator Freelance, S1 Sistem Informasi UDINUS).
Next.js 16 (App Router, Cache Components) · React 19 · Tailwind CSS v4 · Lenis · Motion · Zod · Resend.

The full specification is in [`PRD.md`](./PRD.md).

**Design direction (Forest & Lime):** deep forest green `#282C20`, cream `#F4F4ED` and near-black `#111112` surfaces, with flat lime `#D2FF00` for CTAs and active states. Type pairs bold uppercase Mona Sans with Libre Caslon Display accent words. Tokens live in `src/app/globals.css`; each section sets `data-theme` (`light` / `dark` / `night` / `lime`) and colours, the focus ring and the topographic line layer follow it. This direction replaces the light "Paper & Ink" palette in section 3 of the PRD.

## Running locally

```bash
npm install
cp .env.example .env.local   # optional: without RESEND_API_KEY the form logs to the console
npm run dev                  # http://localhost:3000
```

Checks: `npx tsc --noEmit` · `npm run lint` · `npm run build`

## Updating content

| What | Where |
| --- | --- |
| Profile, contact, education, experience, skills, workflow | `src/data/profile.ts` |
| Social links (TikTok / Instagram / LinkedIn) | `profile.socials` in `src/data/profile.ts`. Links stay hidden while the URL is empty |
| Portfolio pieces | `src/data/works.ts` |
| Hero portrait (cutout) | `public/images/portrait.png`, used in `src/components/sections/HeroSection.tsx` |

### Replacing a sample work with a real one

1. Put the cover in `public/images/works/` (JPG/WebP/AVIF, matching aspect ratio `9/16`, `4/5`, or `16/10`).
2. Optional: put a short muted preview (MP4/WebM, < 2 MB) in `public/videos/` and fill in `previewVideo`. It plays automatically on hover.
3. Update `title`, `client`, `brief`, `execution`, `publishing`, `deliverables`, and `externalUrl` (link to the TikTok/Instagram post).
4. Set `isSample: false`. The **Contoh** label disappears from the card and the detail view.

### Replacing the portrait

The hero uses a background-removed cutout: `public/images/portrait.png` (transparent PNG, 613 × 956). To swap it:

1. Remove the background from the new photo (macOS: right-click in Photos/Preview → "Copy Subject", or any remove-bg tool) and save it as a transparent PNG.
2. Crop it from the top of the head to just below the waist. The hero anchors the bottom edge to the next section.
3. Replace `public/images/portrait.png` and update `PORTRAIT.width`/`height` in `src/components/sections/HeroSection.tsx`.

The same file is used in the OpenGraph image (`src/app/opengraph-image.tsx`) and the JSON-LD. A higher-resolution source (≥ 1200 px wide) keeps it sharp on retina screens.

## Contact form

`src/actions/contact.ts`: Server Action with Zod validation, a honeypot field (`website`), an in-memory rate limit (5 submissions / 10 minutes per IP), and delivery via Resend.

- No `RESEND_API_KEY` → the payload is logged to the server console and the UI still shows success (local mode).
- Production: set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` (a domain verified in Resend) in Vercel.
- The in-memory rate limit only applies per server instance. For stricter protection, swap in Upstash Ratelimit.

## Deploying (Vercel)

Set `NEXT_PUBLIC_SITE_URL` to the production domain so canonical, OpenGraph, `sitemap.xml`, `robots.txt`, and JSON-LD point to the right URL.
