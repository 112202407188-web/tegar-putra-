/**
 * Single source of truth for every personal fact on the site.
 * Every value below comes from Tegar Putra Setiawan's CV — do not add
 * awards, metrics, follower counts or history that are not in the CV.
 */

export interface Education {
  institution: string;
  shortName: string;
  location: string;
  program: string;
  semester: number;
  period: { start: string; end: string };
  gpa: { value: string; scale: string; display: string };
  highlights: string[];
}

export interface Experience {
  role: string;
  type: string;
  period: string;
  responsibilities: string[];
}

export interface ToolSkill {
  name: string;
  use: string;
}

export interface SocialLink {
  label: string;
  /** Leave empty until the real profile URL is available — empty links are not rendered. */
  url: string;
}

export interface WorkflowStep {
  index: string;
  title: string;
  description: string;
  tools: string[];
}

export interface Profile {
  name: string;
  monogram: string;
  role: string;
  location: { city: string; region: string; country: string; code: string };
  email: string;
  phone: { display: string; international: string; whatsappUrl: string };
  availability: string;
  summary: string;
  careerObjective: string;
  education: Education[];
  experience: Experience[];
  skills: {
    hard: string[];
    tools: ToolSkill[];
    soft: string[];
  };
  socials: SocialLink[];
  workflow: WorkflowStep[];
}

export const profile: Profile = {
  name: "Tegar Putra Setiawan",
  monogram: "TPS.",
  role: "Content Creator Freelance",
  location: {
    city: "Semarang",
    region: "Jawa Tengah",
    country: "Indonesia",
    code: "SMG, ID",
  },
  email: "tegarputrasetiawan615@gmail.com",
  phone: {
    display: "085-742-897-159",
    international: "+6285742897159",
    whatsappUrl: "https://wa.me/6285742897159",
  },
  availability: "Terbuka untuk kolaborasi & peluang",
  summary:
    "Mahasiswa Sistem Informasi Universitas Dian Nuswantoro (UDINUS) Semarang yang memiliki kemampuan adaptasi tinggi, komunikasi yang baik, serta mampu bekerja secara individu maupun dalam tim. Memiliki pengalaman sebagai Content Creator Freelance dalam pembuatan konten promosi digital. Teliti, bertanggung jawab, dan memiliki motivasi untuk terus belajar serta mengembangkan kemampuan.",
  careerObjective:
    "Berkembang secara profesional di dunia kerja serta memberikan kontribusi nyata bagi perusahaan melalui kinerja yang disiplin, jujur, dan bertanggung jawab.",
  education: [
    {
      institution: "Universitas Dian Nuswantoro",
      shortName: "UDINUS",
      location: "Semarang, Jawa Tengah",
      program: "S1 Sistem Informasi",
      semester: 5,
      period: { start: "2024", end: "Sekarang" },
      gpa: { value: "3.62", scale: "4.00", display: "3,62" },
      highlights: [
        "Fokus pada komunikasi interpersonal.",
        "Aktif dalam pengembangan soft skill dan kerja tim.",
      ],
    },
  ],
  experience: [
    {
      role: "Content Creator / Endorsement",
      type: "Freelance",
      period: "Sekarang",
      responsibilities: [
        "Membuat konten promosi produk dan jasa untuk media sosial.",
        "Menyusun konsep konten sesuai kebutuhan klien dan target audiens.",
        "Berkomunikasi dengan klien terkait konsep dan hasil konten.",
        "Mengelola proses pembuatan konten hingga tahap publikasi.",
      ],
    },
    {
      role: "Photo Model",
      type: "Sesi Pemotretan",
      period: "2019",
      responsibilities: ["Berpartisipasi dalam sesi pemotretan sebagai model foto."],
    },
  ],
  skills: {
    hard: ["Pembuatan konten digital", "Dokumentasi dan pengolahan informasi"],
    tools: [
      { name: "CapCut", use: "Editing video" },
      { name: "Lightroom", use: "Editing foto" },
      { name: "TikTok", use: "Publikasi & pengelolaan konten" },
      { name: "Instagram", use: "Publikasi & pengelolaan konten" },
    ],
    soft: [
      "Teamwork dan kolaborasi",
      "Komunikasi yang baik",
      "Cepat beradaptasi dan bertanggung jawab",
      "Manajemen waktu",
      "Problem solving",
      "Bersedia mengikuti tantangan dan pengalaman baru",
      "Kemauan untuk berkembang di lingkungan profesional",
    ],
  },
  // TODO(Tegar): isi URL profil asli. Tautan kosong tidak akan ditampilkan.
  socials: [
    { label: "TikTok", url: "" },
    { label: "Instagram", url: "" },
    { label: "LinkedIn", url: "" },
  ],
  workflow: [
    {
      index: "01",
      title: "Brief & Audiens",
      description:
        "Memahami kebutuhan klien dan target audiens lebih dulu: produk apa yang dipromosikan, untuk siapa, dan di platform mana konten akan tayang.",
      tools: ["Diskusi klien"],
    },
    {
      index: "02",
      title: "Penyusunan Konsep",
      description:
        "Menyusun konsep konten, alur, dan pesan utama yang sesuai dengan kebutuhan klien, lalu menyelaraskannya bersama klien sebelum produksi.",
      tools: ["Konsep", "Naskah"],
    },
    {
      index: "03",
      title: "Produksi & Editing",
      description:
        "Mengambil gambar dan video, lalu mengolahnya hingga rapi — CapCut untuk video short-form, Lightroom untuk foto.",
      tools: ["CapCut", "Lightroom"],
    },
    {
      index: "04",
      title: "Publikasi & Evaluasi",
      description:
        "Mengelola publikasi di TikTok dan Instagram, lalu mengomunikasikan hasil konten kepada klien sebagai bahan evaluasi.",
      tools: ["TikTok", "Instagram"],
    },
  ],
};

export const activeSocials = profile.socials.filter((social) => social.url.trim().length > 0);
