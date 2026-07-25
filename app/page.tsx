import AboutSection from '@/sections/AboutSection';
import CertificatesSection from '@/sections/CertificatesSection';
import ContactSection from '@/sections/ContactSection';
import ExperienceSection from '@/sections/ExperienceSection';
import HeroSection from '@/sections/HeroSection';
import ProjectsSection from '@/sections/ProjectsSection';
import TechStackSection from '@/sections/TechStackSection';
import FooterSection from '@/sections/FooterSection';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-60 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.18),transparent_35%)]" />
      <Navbar />
      <div className="mx-auto max-w-[1440px] px-6 pb-20 pt-6 sm:px-10 lg:px-14">
        <HeroSection />
        <AboutSection />
        <TechStackSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificatesSection />
        <ContactSection />
      </div>
      <FooterSection />
    </main>
  );
}
