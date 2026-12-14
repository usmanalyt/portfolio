import React from "react";
import { PROFILE } from "@/lib/portfolio-data";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/sections/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { Navbar } from "@/components/sections/navbar";
import { PrintableResume } from "@/components/sections/printable-resume";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ResumeSection } from "@/components/sections/resume-section";

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.fullName,
  jobTitle: `${PROFILE.title} | ${PROFILE.specialty}`,
  email: `mailto:${PROFILE.email}`,
  url: PROFILE.siteUrl,
  sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Perlis",
    addressCountry: "MY",
  },
};

export default function HomePage() {
  return (
    <>
      <div
        data-screen-only="true"
        className="min-h-screen bg-[var(--body-color)] text-[var(--text-color)]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ResumeSection />
          <ContactSection />
        </main>
        <Footer />
      </div>

      {/* Dedicated Print-Only Official Resume Sheet */}
      <PrintableResume />
    </>
  );
}
