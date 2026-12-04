/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBanner } from './components/TrustBanner';
import { Footer } from './components/Footer';
import { AuthEntryGate } from './components/AuthEntryGate';

// Lazy-load heavier sections and modal so mobile initial load and entry gate stay fast
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const VoiceAgentVisualizer = lazy(() =>
  import('./components/VoiceAgentVisualizer').then((m) => ({ default: m.VoiceAgentVisualizer }))
);
const ProblemSolution = lazy(() =>
  import('./components/ProblemSolution').then((m) => ({ default: m.ProblemSolution }))
);
const BeforeAfterSlider = lazy(() =>
  import('./components/BeforeAfterSlider').then((m) => ({ default: m.BeforeAfterSlider }))
);
const WhyMipzora = lazy(() =>
  import('./components/WhyMipzora').then((m) => ({ default: m.WhyMipzora }))
);
const FounderSection = lazy(() =>
  import('./components/FounderSection').then((m) => ({ default: m.FounderSection }))
);
const PricingSection = lazy(() =>
  import('./components/PricingSection').then((m) => ({ default: m.PricingSection }))
);
const CtaSection = lazy(() =>
  import('./components/CtaSection').then((m) => ({ default: m.CtaSection }))
);
const BookingModal = lazy(() =>
  import('./components/Modals').then((m) => ({ default: m.BookingModal }))
);

function SectionFallback() {
  return <div className="w-full py-12 px-4 text-center text-xs text-white/40">Loading section...</div>;
}

export default function App() {
  const [hasEnteredSite, setHasEnteredSite] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Both Solutions');
  const [selectedPlan, setSelectedPlan] = useState('Professional');

  const handleEntryComplete = useCallback(() => {
    setHasEnteredSite(true);
  }, []);

  const handleOpenBooking = useCallback(() => {
    setSelectedService('Both Solutions');
    setSelectedPlan('Professional');
    setIsModalOpen(true);
  }, []);

  const handleSelectPlan = useCallback((planName: string, serviceType: string) => {
    setSelectedPlan(planName);
    setSelectedService(serviceType);
    setIsModalOpen(true);
  }, []);

  const handleExploreDemos = useCallback(() => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <div className="mipzora-app-shell min-h-dvh w-full max-w-full bg-[#0A0A0A] text-white selection:bg-[#B8860B]/30 selection:text-white relative">
      {/* Top Sticky Header */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Flow */}
      <main className="w-full max-w-full">
        {/* 1. Hero Section */}
        <Hero
          onOpenBooking={handleOpenBooking}
          onExploreDemos={handleExploreDemos}
          isEntered={hasEnteredSite}
        />

        {/* 2. Trust & Credibility Banner */}
        <TrustBanner />

        <Suspense fallback={<SectionFallback />}>
          {/* 3. Services & Capabilities: Two Systems Complete Transformation */}
          <ServicesSection />

          {/* 4. Autonomous AI Voice Telephony Visualizer */}
          <VoiceAgentVisualizer />

          {/* 5. Problem -> Solution Transformation */}
          <ProblemSolution />

          {/* 6. Interactive Demo: Before vs. After Website Transformation */}
          <BeforeAfterSlider />

          {/* 7. About & Why MIPZORA (4 Core Pillars) */}
          <WhyMipzora />

          {/* 8. Meet Our Founder (Zain Ali) */}
          <FounderSection onOpenBooking={handleOpenBooking} />

          {/* 9. Packages & Pricing in PKR */}
          <PricingSection onSelectPlan={handleSelectPlan} />

          {/* 10. Final High-Conversion CTA */}
          <CtaSection onOpenBooking={handleOpenBooking} />
        </Suspense>
      </main>

      {/* 11. Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Strategy Session & Lead Capture Modal */}
      {isModalOpen && (
        <Suspense fallback={null}>
          <BookingModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            initialService={selectedService}
            initialPlan={selectedPlan}
          />
        </Suspense>
      )}

      {!hasEnteredSite && <AuthEntryGate onComplete={handleEntryComplete} />}
    </div>
  );
}