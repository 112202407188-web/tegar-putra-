/**
 * Portfolio showcase data.
 *
 * HOW TO REPLACE WITH REAL WORK
 * 1. Put the cover image in /public/images/works (WebP/AVIF/JPG, any size —
 *    next/image optimises it). Match the aspect ratio below.
 * 2. Optional: put a short muted preview loop (< 2 MB, MP4/WebM) in
 *    /public/videos and set `previewVideo`. It plays on hover.
 * 3. Update the text fields, set `externalUrl` to the TikTok/Instagram post,
 *    and set `isSample: false`. The "Contoh" label then disappears.
 *
 * The entries below are SAMPLE case-study structures, not real client work.
 */

export type WorkCategory = "promotion" | "short-video" | "editorial-photo";

export type WorkPlatform = "TikTok" | "Instagram" | "Editorial";

export type WorkTool = "CapCut" | "Lightroom" | "TikTok" | "Instagram";

export interface PortfolioWork {
  id: string;
  index: string;
  title: string;
  client: string;
  category: WorkCategory;
  year: string;
  aspectRatio: "9/16" | "4/5" | "16/10";
  coverImage: string;
  /** Optional muted loop that autoplays on hover. */
  previewVideo?: string;
  platform: WorkPlatform[];
  tools: WorkTool[];
  /** Client brief — the problem to solve. */
  brief: string;
  /** Concept & execution. */
  execution: string;
  /** How the content was published / handed over. */
  publishing: string;
  deliverables: string[];
  externalUrl?: string;
  /** true = placeholder entry. Shows a "Contoh" label in the UI. */
  isSample: boolean;
}

export const categoryLabels: Record<WorkCategory, string> = {
  promotion: "Promosi Produk",
  "short-video": "Short-Form Video",
  "editorial-photo": "Photo & Editorial",
};

export const works: PortfolioWork[] = [
  {
    id: "promosi-minuman-lokal",
    index: "01",
    title: "Peluncuran Menu Minuman Musiman",
    client: "Contoh — Kedai Minuman Lokal",
    category: "promotion",
    year: "2025",
    aspectRatio: "9/16",
    coverImage: "/images/works/work-01.svg",
    platform: ["TikTok", "Instagram"],
    tools: ["CapCut", "TikTok", "Instagram"],
    brief:
      "Memperkenalkan menu baru kepada pelajar dan mahasiswa di sekitar outlet dalam format video vertikal yang singkat dan mudah dibagikan.",
    execution:
      "Konsep 'satu gelas, tiga detik pertama': hook visual tuangan minuman di awal, lalu detail rasa dan harga. Diedit di CapCut dengan ritme potongan cepat dan teks on-screen yang ringkas.",
    publishing:
      "Draf dikirim ke klien untuk persetujuan, lalu dipublikasikan di TikTok dan Instagram Reels dengan caption dan jam unggah yang disepakati.",
    deliverables: ["1 video vertikal 9:16 (±20 detik)", "Caption & hashtag", "Versi Reels"],
    isSample: true,
  },
  {
    id: "sesi-photo-model",
    index: "02",
    title: "Sesi Pemotretan Photo Model",
    client: "Contoh — Sesi Pemotretan",
    category: "editorial-photo",
    year: "2019",
    aspectRatio: "4/5",
    coverImage: "/images/works/work-02.svg",
    platform: ["Editorial"],
    tools: ["Lightroom"],
    brief:
      "Berpartisipasi sebagai model foto dalam sesi pemotretan dengan arahan pose dan ekspresi dari fotografer.",
    execution:
      "Mengikuti arahan komposisi, pose, dan ekspresi di lokasi. Pengalaman ini menjadi bekal memahami sisi depan kamera saat kini mengarahkan konten sendiri.",
    publishing: "Hasil foto digunakan oleh penyelenggara sesi pemotretan.",
    deliverables: ["Partisipasi sesi pemotretan", "Foto editorial 4:5"],
    isSample: true,
  },
  {
    id: "review-jasa-short-form",
    index: "03",
    title: "Review Jasa dalam 30 Detik",
    client: "Contoh — Usaha Jasa Lokal",
    category: "short-video",
    year: "2025",
    aspectRatio: "9/16",
    coverImage: "/images/works/work-03.svg",
    platform: ["TikTok"],
    tools: ["CapCut", "TikTok"],
    brief:
      "Menjelaskan alur layanan sebuah usaha jasa secara jujur dan singkat agar calon pelanggan paham apa yang mereka dapatkan.",
    execution:
      "Format POV 'datang – dilayani – hasil' dengan narasi suara dan subtitle. Struktur tiga babak agar tetap padat dalam 30 detik.",
    publishing:
      "Revisi satu putaran berdasarkan masukan klien, lalu dipublikasikan di TikTok. Hasil tayang dikomunikasikan kembali ke klien.",
    deliverables: ["1 video short-form 9:16", "Subtitle terbakar", "Thumbnail cover"],
    isSample: true,
  },
  {
    id: "katalog-produk-fashion",
    index: "04",
    title: "Katalog Visual Produk Fashion",
    client: "Contoh — Brand Fashion Lokal",
    category: "promotion",
    year: "2025",
    aspectRatio: "16/10",
    coverImage: "/images/works/work-04.svg",
    platform: ["Instagram"],
    tools: ["Lightroom", "Instagram"],
    brief:
      "Menyiapkan foto produk yang konsisten untuk feed dan katalog Instagram sebuah brand fashion yang baru merilis koleksi.",
    execution:
      "Pemotretan produk dengan latar netral dan cahaya alami, lalu grading seragam di Lightroom menggunakan satu preset agar feed tampak kohesif.",
    publishing:
      "Foto final diserahkan dalam format feed dan story, lalu dijadwalkan bersama klien untuk unggahan Instagram.",
    deliverables: ["Foto produk ter-grading", "Format feed 4:5 & story 9:16", "Preset Lightroom"],
    isSample: true,
  },
  {
    id: "tutorial-produk-perawatan",
    index: "05",
    title: "Tutorial Pemakaian Produk Perawatan",
    client: "Contoh — Brand Perawatan Diri",
    category: "short-video",
    year: "2025",
    aspectRatio: "4/5",
    coverImage: "/images/works/work-05.svg",
    platform: ["Instagram", "TikTok"],
    tools: ["CapCut", "Instagram", "TikTok"],
    brief:
      "Membuat konten edukasi cara pakai produk yang terasa natural, bukan sekadar iklan, untuk audiens usia muda.",
    execution:
      "Demonstrasi langkah demi langkah dengan close-up tekstur produk, diedit di CapCut dengan penanda langkah bernomor di layar.",
    publishing:
      "Dipublikasikan sebagai konten endorsement di Instagram dan TikTok sesuai jadwal yang disepakati bersama klien.",
    deliverables: ["1 video tutorial", "Versi 4:5 & 9:16", "Caption edukatif"],
    isSample: true,
  },
];
