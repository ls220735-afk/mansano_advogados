import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OfficeSection, PracticeAreasSection } from './components/OfficeAndPractice';
import {
  FinalCalloutSection,
  LawyersSection,
  WorkflowSection,
} from './components/LawyersAndWorkflow';
import { ContactSection, Footer } from './components/ContactAndFooter';
import {
  CookieConsentBanner,
  FloatingWhatsAppButton,
  PrivacyPolicyModal,
} from './components/FloatingAndLgpd';

export default function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F2EFE8]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#C9A24D] focus:text-[#0B0B0B] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest"
      >
        Ir para o conteúdo principal
      </a>

      <Navbar />

      <main id="conteudo-principal">
        <HeroSection />
        <OfficeSection />
        <PracticeAreasSection />
        <LawyersSection />
        <WorkflowSection />
        <FinalCalloutSection />
        <ContactSection onOpenPrivacy={() => setPrivacyOpen(true)} />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      <CookieConsentBanner onOpenPrivacy={() => setPrivacyOpen(true)} />
      <FloatingWhatsAppButton />
      <PrivacyPolicyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
