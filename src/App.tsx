/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBanner } from './components/TrustBanner';
import { ServicesSection } from './components/ServicesSection';
import { ProblemSolution } from './components/ProblemSolution';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { VoiceAgentVisualizer } from './components/VoiceAgentVisualizer';
import { WhyMipzora } from './components/WhyMipzora';
import { FounderSection } from './components/FounderSection';
import { PricingSection } from './components/PricingSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/Modals';
import { AuthEntryGate } from './components/AuthEntryGate';

export default function App() {
  const [hasEnteredSite, setHasEnteredSite] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Both Solutions');
  const [selectedPlan, setSelectedPlan] = useState('Professional');

  const handleEntryComplete = useCallback(() => {
    setHasEnteredSite(true);
  }, []);

  const handleOpenBooking = () => {
    setSelectedService('Both Solutions');
    setSelectedPlan('Professional');
    setIsModalOpen(true);
  };

  const handleSelectPlan = (planName: string, serviceType: string) => {
    setSelectedPlan(planName);
    setSelectedService(serviceType);
    setIsModalOpen(true);
  };

  const handleExploreDemos = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="mipzora-app-shell min-h-screen w-full max-w-full overflow-x-hidden box-border bg-[#0A0A0A] text-white selection:bg-[#B8860B]/30 selection:text-white relative">
      {/* Top Sticky Header */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Flow */}
      <main className="w-full max-w-full overflow-x-hidden box-border">
        {/* 1. Hero Section */}
        <Hero
          onOpenBooking={handleOpenBooking}
          onExploreDemos={handleExploreDemos}
          isEntered={hasEnteredSite}
        />

        {/* 2. Trust & Credibility Banner */}
        <TrustBanner />

        {/* 3. Services & Capabilities: Two Systems Complete Transformation */}
        <ServicesSection />

        {/* 4. Autonomous AI Voice Telephony Visualizer */}
        <VoiceAgentVisualizer />

        {/* 5. Problem -> Solution Transformation */}
        <ProblemSolution />

        {/* 6. Interactive Demo: Before vs. After Website Transformation */}
        <BeforeAfterSlider />

        {/* 6. About & Why MIPZORA (4 Core Pillars) */}
        <WhyMipzora />

        {/* 7. Meet Our Founder (Zain Ali) */}
        <FounderSection onOpenBooking={handleOpenBooking} />

        {/* 8. Packages & Pricing in PKR */}
        <PricingSection onSelectPlan={handleSelectPlan} />

        {/* 9. Final High-Conversion CTA */}
        <CtaSection onOpenBooking={handleOpenBooking} />
      </main>

      {/* 10. Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Strategy Session & Lead Capture Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialService={selectedService}
        initialPlan={selectedPlan}
      />

      {!hasEnteredSite && <AuthEntryGate onComplete={handleEntryComplete} />}
    </div>
  );
}
