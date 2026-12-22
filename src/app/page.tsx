import { AboutSkillsSection } from "@/components/sections/AboutSkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceEducationSection } from "@/components/sections/ExperienceEducationSection";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { Navbar } from "@/components/sections/Navbar";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { WorksSection } from "@/components/sections/WorksSection";
import { profile } from "@/data/profile";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/portrait.png`,
  jobTitle: profile.role,
  description: SITE_DESCRIPTION,
  email: `mailto:${profile.email}`,
  telephone: profile.phone.international,
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location.city,
    addressRegion: profile.location.region,
    addressCountry: "ID",
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Dian Nuswantoro",
    alternateName: "UDINUS",
  },
  hasOccupation: {
    "@type": "Occupation",
    name: profile.role,
    occupationLocation: { "@type": "City", name: profile.location.city },
    skills: [...profile.skills.hard, ...profile.skills.tools.map((tool) => tool.name)].join(", "),
  },
  knowsAbout: ["Konten promosi digital", "Short-form video", "Fotografi", "Sistem Informasi"],
  sameAs: profile.socials.map((social) => social.url).filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <div id="top" />
      <Navbar />
      <main id="konten" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <ManifestoSection />
        <WorksSection />
        <WorkflowSection />
        <AboutSkillsSection />
        <ExperienceEducationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
