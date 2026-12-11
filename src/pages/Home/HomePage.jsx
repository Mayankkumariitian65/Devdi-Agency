import HeroSection from '../../components/Hero/HeroSection';
import AboutPreview from '../../components/Sections/AboutPreview';
import ServicesSection from '../../components/Sections/ServicesSection';
import TechMarquee from '../../components/TechMarquee/TechMarquee';
import TeamSection from '../../components/Sections/TeamSection';
import PortfolioSection from '../../components/ProjectGallery/PortfolioSection';
import Gallery from '../../components/Gallery/Gallery';
import ContactSection from '../../components/ContactForm/ContactSection';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function HomePage() {
  useDocumentTitle('DEVdi | BUILD • CREATE • GROW — Creative Digital Agency');

  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ServicesSection />
      <TechMarquee />
      <TeamSection />
      <PortfolioSection />
      <Gallery />
      <ContactSection />
    </>
  );
}
