import React from 'react';
import AgencySeo from '@/components/AgencySeo.jsx';
import PageTransition from '@/components/PageTransition.jsx';
import AgencyNavbar from '@/components/AgencyNavbar.jsx';
import AgencyHero from '@/components/AgencyHero.jsx';
import AboutSection from '@/components/AboutSection.jsx';
import ServicesSection from '@/components/ServicesSection.jsx';
import PortfolioSection from '@/components/PortfolioSection.jsx';
import FAQSection from '@/components/FAQSection.jsx';
import ContactFormSection from '@/components/ContactFormSection.jsx';
import FooterSection from '@/components/FooterSection.jsx';

export default function HomePage() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-purple-500/30 selection:text-purple-200">
        <AgencySeo path="/" />

        {/* Navigation Header */}
        <AgencyNavbar />

        {/* Hero Section */}
        <AgencyHero />

        {/* About Section */}
        <AboutSection />

        {/* Services Section */}
        <ServicesSection />

        {/* Portfolio/Work Section */}
        <PortfolioSection />

        {/* FAQ Section */}
        <FAQSection />

        {/* Contact Section */}
        <ContactFormSection />

        {/* Footer Section */}
        <FooterSection />
      </div>
    </PageTransition>
  );
}
