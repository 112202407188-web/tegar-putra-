# Product Requirements Document (PRD): Personal Portfolio Web — Tegar Putra Setiawan

**Dokumen Target:** Eksekusi Langsung via Claude Code (`PRD.md`)  
**Peran Arsitektur:** Fullstack Developer & Systems Architect  
**Subjek Portofolio:** Tegar Putra Setiawan — Content Creator Freelance & Mahasiswa S1 Sistem Informasi (UDINUS Semarang)  
**Arah Desain:** Swiss-Editorial Minimalist (High-Craft Typography, Tactile Motion, Strict Zero AI-Slop)

---

## 1. Visi Produk & Positioning

Website ini berfungsi sebagai etalase digital sekaligus titik kontak profesional untuk **Tegar Putra Setiawan**, yang memadukan dua kekuatan utama: kreativitas produksi konten promosi digital (*short-form video* & fotografi) serta kedisiplinan terstruktur dari latar belakang akademis S1 Sistem Informasi di Universitas Dian Nuswantoro (UDINUS) Semarang.

Target audiens utama terbagi menjadi dua jalur konversi:
* **Klien Brand / Agensi:** Melihat kualitas eksekusi konten promosi TikTok/Instagram, memahami alur kerja dari konsep hingga publikasi, lalu mengirim *brief* kolaborasi atau *endorsement*.
* **Rekruter / Perusahaan:** Meninjau profil akademis (Semester 5, IPK 3,62), etos kerja, *soft skills* kolaborasi tim, serta tujuan karir untuk peluang profesional atau magang.

---

## 2. Arsitektur Teknologi (Modern Fullstack Stack)

Gunakan ekosistem terbaru yang stabil untuk performa tinggi, SEO optimal, dan *developer experience* yang bersih:

| Lapisan | Teknologi | Alasan Arsitektural |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router, v15/v16 latest)** | Server Components default, Turbopack, optimasi gambar (`next/image`) & font (`next/font`), Server Actions native. |
| **UI Library** | **React 19 + TypeScript (Strict Mode)** | `useActionState` untuk state form tanpa boilerplate berat, keamanan tipe end-to-end. |
| **Styling** | **Tailwind CSS v4** | CSS-first configuration (`@theme`), bundle CSS minimal, kontrol ketat atas design tokens. |
| **Smooth Scroll** | **Lenis (`lenis`)** | Inersia scroll halus berbasis `requestAnimationFrame`, ringan, tidak merusak `position: sticky` atau aksesibilitas native. |
| **Animasi & Motion** | **Motion (`motion/react`)** | Transisi layout halus, *scroll-linked reveals*, dan *micro-interactions* berbasis spring physics (bukan animasi norak). |
| **Backend & Form** | **Next.js Server Actions + Zod + Resend** | Validasi skema ketat di server, pengiriman email inquiry langsung ke inbox, proteksi spam via honeypot & rate-limit in-memory/Upstash. |
| **Icons** | **Lucide React** (stroke-width `1.5`) | Konsisten, tajam, ringan, tanpa elemen grafis kartun. |
| **Deployment** | **Vercel** | Edge caching otomatis, preview deployments, dan analytics Core Web Vitals. |

---

## 3. Sistem Desain & Aturan Ketat Anti "AI Slop"

Bagian ini adalah **kontrak visual mutlak** untuk Claude Code. Setiap komponen harus memenuhi kriteria desain editorial modern.

### 3.1. Larangan Keras (Strict Anti-AI-Slop Rules)
* **DILARANG** menggunakan efek *neon glow*, *drop-shadow* berwarna, *ambient radial blur blobs/orbs* di latar belakang, atau *glassmorphism* berlebihan (`backdrop-blur-2xl` penuh gradasi).
* **DILARANG** menggunakan skema warna generik AI (latar hitam pekat dengan aksen ungu/biru-cyan gradasi).
* **DILARANG** menggunakan *progress bar* persentase untuk *skills* (misal "CapCut 90%") atau *bento grid* klise dengan border menyala.
* **DILARANG** menggunakan emoji sebagai ikon UI.
* **DILARANG** membuat animasi *bounce*, *pulse*, atau *floating* terus-menerus yang mengganggu keterbacaan.

### 3.2. Palet Warna (Editorial Paper & Ink)
Menggunakan pendekatan *Light-First* bergaya majalah cetak & galeri fotografi agar konten visual (foto/video 9:16 dan 4:5) menjadi pusat perhatian:
* **Canvas Primary (Background):** `#F5F4F0` (*Warm Alabaster*)
* **Surface Secondary (Card/Subtle Block):** `#ECEAE2` (*Stone Tint*)
* **Ink Primary (Text Utama):** `#141413` (*Charcoal Ink*)
* **Ink Secondary (Body/Caption):** `#57554E` (*Muted Graphite*)
* **Hairline Border:** `#D8D5CB` (`1px solid` — presisi arsitektural)
* **Accent (Minimal & Intentional):** `#B84A2D` (*Burnt Terracotta* — hanya dipakai untuk status *Available*, garis indikator aktif, atau *focus ring*).

### 3.3. Tipografi
Muat melalui `next/font/google`:
* **Display / Heading:** `Instrument Serif` (atau `Syne`) untuk judul editorial berukuran besar dengan *letter-spacing* rapat (`-0.03em`).
* **Body / UI:** `Plus Jakarta Sans` untuk keterbacaan prima pada profil, deskripsi proyek, dan navigasi.
* **Metadata / Index:** `JetBrains Mono` untuk nomor indeks (`01`, `02`), IPK (`3.62 / 4.00`), tahun (`2024 — PRESENT`), dan tag tools (`CAPCUT`, `LIGHTROOM`).

### 3.4. Spesifikasi Interaksi Hover & Smooth Scrolling
Semua efek hover wajib terasa **taktil, tajam, dan responsif** tanpa glow:
1. **Lenis Smooth Scroll:** Konfigurasi global via `SmoothScrollProvider` dengan `lerp: 0.09`, `duration: 1.15`, `smoothWheel: true`. Wajib otomatis nonaktif jika pengguna mengaktifkan `prefers-reduced-motion: reduce`.
2. **Kinetic Text Swap (Link & Tombol):** Saat di-hover, teks bergeser halus ke atas (`translateY(-100%)`) sementara salinan teks kedua masuk dari bawah dalam container `overflow-hidden` (`cubic-bezier(0.22, 1, 0.36, 1)`).
3. **Editorial Row Invert (Pengalaman & Pendidikan):** Setiap baris memiliki border tipis atas-bawah. Saat di-hover, latar belakang berganti cepat ke `#141413` dengan teks `#F5F4F0` atau garis bawah meluas dari kiri ke kanan (`scaleX(0) -> scaleX(1)`).
4. **Media Frame Zoom & Hover-Play (Karya Konten):** Kartu showcase berbentuk rasio `9:16` (TikTok/Reels) atau `4:5` (Foto/Editorial). Saat di-hover, media di dalam melakukan `scale(1.04)` selama `500ms` tanpa mengubah dimensi kotak luar; pada kartu video, preview video pendek (`muted`, `loop`, `playsInline`) otomatis berjalan saat hover.
5. **Magnetic Subtle CTA:** Tombol kontak utama bergeser halus maksimal `6px` mengikuti posisi kursor di dalam radius tombol menggunakan spring physics.
6. **Custom Cursor Label (Desktop Only):** Indikator teks minimalis (seperti pil tajam `VIEW` atau `PLAY`) mengikuti pointer hanya ketika hover di atas kartu karya — tidak menggantikan kursor sistem di seluruh halaman agar UX tetap natural.

---

## 4. Pemetaan Konten & Arsitektur Halaman

Seluruh informasi pribadi dan rekam jejak wajib bersumber akurat dari data CV berikut:

* **Identitas & Kontak**
  * Nama Lengkap: Tegar Putra Setiawan
  * Peran Utama: Content Creator Freelance
  * Domisili: Semarang, Jawa Tengah
  * Email: `tegarputrasetiawan615@gmail.com`
  * Telepon / WhatsApp: `085-742-897-159`
* **Ringkasan Profil & Tujuan Karir**
  * Profil: Mahasiswa Sistem Informasi Universitas Dian Nuswantoro (UDINUS) Semarang dengan kemampuan adaptasi tinggi, komunikasi yang baik, mampu bekerja secara individu maupun tim, berpengalaman sebagai Content Creator Freelance dalam pembuatan konten promosi digital, teliti, bertanggung jawab, dan termotivasi untuk terus berkembang.
  * Tujuan Karir: Berkembang secara profesional di dunia kerja serta memberikan kontribusi nyata bagi perusahaan melalui kinerja yang disiplin, jujur, dan bertanggung jawab.
* **Pendidikan**
  * Institusi: Universitas Dian Nuswantoro (UDINUS), Semarang, Jawa Tengah
  * Program: S1 Sistem Informasi, Semester 5 (2024 – Sekarang)
  * IPK: 3,62
  * Sorotan: Fokus pada komunikasi interpersonal; aktif dalam pengembangan *soft skill* dan kerja tim.
* **Pengalaman**
  * Content Creator / Endorsement (Freelance): Membuat konten promosi produk dan jasa untuk media sosial; menyusun konsep konten sesuai kebutuhan klien dan target audiens; berkomunikasi dengan klien terkait konsep dan hasil konten; mengelola proses pembuatan konten hingga tahap publikasi.
  * Photo Model (2019): Berpartisipasi dalam sesi pemotretan sebagai model foto.
* **Keahlian & Tools**
  * Hard Skills: Pembuatan konten digital, dokumentasi dan pengolahan informasi.
  * Tools: CapCut (editing video), Lightroom (editing foto), TikTok dan Instagram (publikasi dan pengelolaan konten).
  * Soft Skills: Teamwork dan kolaborasi, komunikasi yang baik, cepat beradaptasi dan bertanggung jawab, manajemen waktu, *problem solving*, bersedia mengikuti tantangan dan pengalaman baru, serta kemauan berkembang di lingkungan profesional.

### Struktur Sesi Halaman Utama (`src/app/page.tsx`)

| Urutan | Sesi | Tujuan & Komponen Utama |
| :--- | :--- | :--- |
| **00** | **Sticky Minimal Header** | Monogram `TPS.`, navigasi 4 anchor (`Karya`, `Profil`, `Pengalaman`, `Kontak`) dengan *kinetic text hover*, indikator status *Available for Collab & Opportunities*. |
| **01** | **Editorial Hero** | Grid asimetris 12 kolom. Kiri: Tipografi display besar ("Tegar Putra Setiawan"), sub-label `Content Creator & S1 Sistem Informasi — Semarang`, ringkasan nilai jual, dua CTA (*Lihat Karya* & *Ajukan Kolaborasi*). Kanan: Frame potret editorial vertikal (`4:5`) dengan caption metadata `LOC: SMG, ID` dan `GPA: 3.62`. |
| **02** | **Selected Works & Reels Showcase** | Filter kategori bersih (`Semua`, `Promosi Produk`, `Short-Form Video`, `Photo & Editorial`). Grid masonry/asimetris untuk menampilkan karya TikTok/Instagram & sesi pemotretan. Klik kartu membuka **Detail Drawer/Modal** berisi: *Client Brief, Konsep, Tools (CapCut/Lightroom), Proses Publikasi, & Link Konten*. |
| **03** | **Workflow (End-to-End Content Process)** | 4 kolom bernomor (`01 Brief & Audiens`, `02 Penyusunan Konsep`, `03 Produksi & Editing`, `04 Publikasi & Evaluasi`) yang merefleksikan alur kerja nyata dari CV. |
| **04** | **About, Career Vision & Capabilities** | Layout 2 kolom. Kiri: Narasi Profil & Tujuan Karir (disiplin, jujur, bertanggung jawab). Kanan: Matriks *Hard Skills*, *Tools* (CapCut, Lightroom, TikTok, Instagram), dan *Soft Skills* dalam bentuk *editorial index list* tanpa bar persentase. |
| **05** | **Experience & Education Ledger** | Daftar terstruktur bergaya tabel arsitektural (Tahun / Peran / Institusi / Detail Tanggung Jawab) yang memuat *Content Creator / Endorsement (Freelance)*, *Photo Model (2019)*, dan *S1 Sistem Informasi UDINUS (2024–Sekarang, IPK 3,62)*. |
| **06** | **Fullstack Contact & Brief Inquiry** | Form interaktif (Nama, Brand/Perusahaan, Jenis Kebutuhan: *Endorsement / Konten Promosi / Photo Shoot / Peluang Karir*, Pesan/Brief) yang diproses via Next.js Server Action. Di sampingnya: tombol *Copy Email* (dengan feedback teks halus `Disalin`) dan tombol langsung ke WhatsApp (`https://wa.me/6285742897159`). |
| **07** | **Minimal Footer** | Informasi hak cipta dinamis, *back-to-top smooth trigger* via Lenis, tautan sosial (TikTok, Instagram, LinkedIn/Email). |

---

## 5. Arsitektur Folder & Sistem (Project Structure)

```text
tegar-portfolio/
├── public/
│   ├── images/                 # Potret editorial & thumbnail proyek (WebP/AVIF)
│   └── videos/                 # Preview loop pendek (<2MB, muted) untuk kartu Reels/TikTok
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Font setup, Metadata SEO/OG, SmoothScrollProvider
│   │   ├── globals.css         # Tailwind v4 @theme tokens, hairline & selection rules
│   │   ├── page.tsx            # Server Component merakit seluruh section
│   │   ├── sitemap.ts          # Dynamic sitemap XML
│   │   └── robots.ts           # Crawler policy
│   ├── actions/
│   │   └── contact.ts          # Server Action: Zod validation, honeypot, rate-limit, Resend
│   ├── components/
│   │   ├── providers/
│   │   │   └── SmoothScrollProvider.tsx  # Wrapper Lenis + reduced-motion guard
│   │   ├── ui/
│   │   │   ├── KineticLink.tsx           # Efek hover teks geser vertikal
│   │   │   ├── MagneticButton.tsx        # Spring magnetic CTA tanpa glow
│   │   │   ├── SectionHeader.tsx         # Indeks 01/02 + hairline divider
│   │   │   ├── RevealText.tsx            # Masked line-by-line scroll reveal
│   │   │   └── WorkModal.tsx             # Detail case study / preview video
│   │   └── sections/
│   │       ├── Navbar.tsx
│   │       ├── HeroSection.tsx
│   │       ├── WorksSection.tsx
│   │       ├── WorkflowSection.tsx
│   │       ├── AboutSkillsSection.tsx
│   │       ├── ExperienceEducationSection.tsx
│   │       ├── ContactSection.tsx
│   │       └── Footer.tsx
│   ├── data/
│   │   ├── profile.ts          # Single source of truth data CV (strict typed)
│   │   └── works.ts            # Struktur portofolio konten (siap diisi aset nyata)
│   └── lib/
│       ├── utils.ts            # clsx + tailwind-merge helper (`cn`)
│       └── validators.ts       # Skema Zod untuk form kontak/kolaborasi
├── .env.example                # RESEND_API_KEY, CONTACT_TO_EMAIL, NEXT_PUBLIC_SITE_URL
├── next.config.ts              # Image formats (avif, webp), security headers
└── package.json
```

---

## 6. Kontrak Data & Backend Specification

### 6.1. Skema Data Portofolio (`src/data/works.ts`)
Karena aset video/foto belum dilampirkan dalam CV, bangun arsitektur data yang siap pakai (*placeholder* realistis berformat studi kasus nyata) agar Tegar cukup mengganti URL gambar/video tanpa mengubah kode UI:

```typescript
export type WorkCategory = 'promotion' | 'short-video' | 'editorial-photo';

export interface PortfolioWork {
  id: string;
  index: string; // e.g., "01"
  title: string;
  client: string;
  category: WorkCategory;
  year: string;
  aspectRatio: '9/16' | '4/5' | '16/10';
  coverImage: string;
  previewVideo?: string; // Opsional, autoplay muted saat hover
  platform: ('TikTok' | 'Instagram' | 'Editorial')[];
  tools: ('CapCut' | 'Lightroom' | 'TikTok' | 'Instagram')[];
  brief: string;
  execution: string;
  deliverables: string[];
  externalUrl?: string;
}
```

### 6.2. Kontrak Server Action (`src/actions/contact.ts`)
* **Input Validation (Zod):**
  * `name`: string, min 2 karakter, max 80 karakter.
  * `email`: valid email format.
  * `organization`: string opsional (nama brand/perusahaan).
  * `inquiryType`: enum (`endorsement` | `promo-content` | `photo-model` | `career`).
  * `message`: string, min 15 karakter, max 1500 karakter.
  * `website` (*Honeypot*): harus kosong; jika terisi, kembalikan status sukses palsu tanpa mengirim email.
* **Fallback Mode (Local Development):** Jika `RESEND_API_KEY` belum disetel di `.env.local`, log payload secara rapi di server console dan kembalikan state sukses terverifikasi agar UI tetap dapat diuji penuh secara lokal tanpa error crash.
* **Security Headers (`next.config.ts`):** Tambahkan `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, dan `X-Frame-Options: DENY`.

---

## 7. Standar Performa, Aksesibilitas & SEO

* **Core Web Vitals Target:** LCP `< 1.8s`, CLS `< 0.05`, INP `< 100ms`, Lighthouse Performance & Accessibility `>= 95`.
* **Aksesibilitas (WCAG 2.1 AA):**
  * Rasio kontras warna teks minimal `4.5:1` (`#141413` di atas `#F5F4F0` memiliki rasio > 15:1).
  * Seluruh elemen interaktif dapat diakses via keyboard (`Tab`, `Enter`, `Escape` untuk menutup modal) dengan `:focus-visible` solid outline `#B84A2D` (bukan glow blur).
  * Menghormati `prefers-reduced-motion` pada Lenis dan seluruh transisi Motion.
* **SEO & OpenGraph:**
  * Metadata terstruktur (`title`, `description`, `openGraph`, `twitter`) + JSON-LD `Person` schema (nama, domisili Semarang, afiliasi Universitas Dian Nuswantoro, pekerjaan Content Creator Freelance).

---

## 8. Rencana Eksekusi Bertahap untuk Claude Code

Instruksikan Claude Code mengeksekusi proyek ini secara berurutan per fase dan memverifikasi hasil sebelum melangkah ke fase berikutnya:

### Phase 1: Project Scaffolding & Design System Foundation
1. Inisialisasi Next.js App Router (TypeScript, Tailwind CSS v4, ESLint, `src/` directory).
2. Install dependensi inti: `lenis`, `motion`, `lucide-react`, `zod`, `resend`, `clsx`, `tailwind-merge`.
3. Konfigurasikan `src/app/globals.css` dengan palet *Editorial Paper & Ink*, font variables (`Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono`), dan *custom selection styling*.
4. Buat `SmoothScrollProvider.tsx` menggunakan Lenis dengan pembersihan `raf` yang bersih pada unmount serta pengecekan `prefers-reduced-motion`.

### Phase 2: Data Layer & Primitives UI
1. Isi `src/data/profile.ts` dengan seluruh data akurat dari CV Tegar Putra Setiawan.
2. Isi `src/data/works.ts` dengan 4–6 entri studi kasus sampel yang merepresentasikan konten promosi produk/jasa TikTok/Instagram dan sesi Photo Model (gunakan placeholder visual editorial bersih berbasis SVG/lokal agar tidak ada broken image).
3. Bangun komponen UI reusable: `KineticLink`, `MagneticButton`, `RevealText`, `SectionHeader`, dan `WorkModal`. Pastikan **nol** efek glow/shadow neon.

### Phase 3: Implementasi Seluruh Section Halaman Utama
1. Bangun `Navbar` (responsif dengan mobile menu drawer yang rapi) dan `HeroSection`.
2. Bangun `WorksSection` lengkap dengan filter kategori animasi layout halus (`layoutId` pada garis bawah tab aktif), hover zoom media, dan integrasi `WorkModal`.
3. Bangun `WorkflowSection`, `AboutSkillsSection`, dan `ExperienceEducationSection` dengan efek hover *editorial hairline/invert*.

### Phase 4: Fullstack Contact Form, SEO & Polish
1. Implementasikan `src/lib/validators.ts` dan `src/actions/contact.ts` dengan Zod, honeypot, rate limiting, dan Resend.
2. Bangun `ContactSection` menggunakan `useActionState` React 19, tombol *Copy Email*, dan tautan WhatsApp terformat.
3. Tambahkan JSON-LD `Person`, `sitemap.ts`, `robots.ts`, dan security headers di `next.config.ts`.

### Phase 5: Verifikasi & Audit Kualitas
Jalankan perintah berikut dan pastikan seluruhnya lulus tanpa error:
```bash
npx tsc --noEmit
npm run lint
npm run build
```
Lakukan audit kode terakhir untuk memastikan tidak ada:
* Kelas `shadow-*` berwarna, `blur-3xl` dekoratif, atau `bg-gradient-to-*` neon.
* Error hidrasi React (khususnya antara Server Component dan Client Component pada Lenis/Motion).
* Overflow horizontal pada viewport mobile (`375px`) maupun desktop (`1440px`).

---

## 9. Prompt Pemula (Copy-Paste ke Claude Code)

Simpan dokumen ini sebagai `PRD.md` di root folder proyek Anda, lalu jalankan perintah awal berikut di terminal Claude Code:

```text
Baca file PRD.md secara menyeluruh sebelum menulis kode apa pun.
Bertindaklah sebagai Senior Fullstack Developer & Design Engineer.

Aturan utama:
1. Patuhi secara mutlak Bagian 3 (Strict Anti-AI-Slop Rules) — nol neon glow, nol radial blur background, nol progress bar skill.
2. Pastikan seluruh data profil, pendidikan, pengalaman, keahlian, dan kontak di src/data/profile.ts sesuai 100% dengan Bagian 4.
3. Eksekusi pekerjaan secara bertahap dari Phase 1 hingga Phase 5.
4. Setelah setiap fase selesai, jalankan pengecekan TypeScript dan laporkan file yang dibuat sebelum lanjut ke fase berikutnya.

Mulai dari Phase 1 sekarang.
```