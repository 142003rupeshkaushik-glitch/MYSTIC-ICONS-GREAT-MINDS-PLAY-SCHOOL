import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { About } from "@/components/About";
import { Programs } from "@/components/Programs";
import { LearningActivities } from "@/components/LearningActivities";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { CampusGallery } from "@/components/CampusGallery";
import { Events } from "@/components/Events";
import { Testimonials } from "@/components/Testimonials";
import { AdmissionForm } from "@/components/AdmissionForm";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PlaygroundBand } from "@/components/ScrollAnimations";
import { buildStructuredData } from "@/lib/structured-data";

export default function Home() {
  const jsonLd = buildStructuredData();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <About />
        <Programs />
        <LearningActivities />
        <PlaygroundBand />
        <WhyChooseUs />
        <CampusGallery />
        <Events />
        <Testimonials />
        <AdmissionForm />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
