import React, { useEffect, useRef, useState } from 'react';

interface PricingSectionProps {
  onSelectPlan: (planName: string, serviceType: string) => void;
}

type FoundingSlot = 1 | 2 | 3;

const FOUNDING_SLOTS: {
  slot: FoundingSlot;
  code: string;
  discountLabel: string;
  slotLabel: string;
  badge: string;
  stageTag: string;
  scarcity: string;
}[] = [
  {
    slot: 1,
    code: '01',
    discountLabel: '65% OFF',
    slotLabel: 'Spot 01 of 03 · Launch Tier',
    badge: 'ALLOCATION 01 // ACTIVE',
    stageTag: 'STAGE 01 OF 03',
    scarcity:
      'Slot 01 unlocks our deepest 65% OFF launch rate. Once claimed, allocation advances automatically to 50% OFF, then 25% OFF before standard agency pricing locks in.',
  },
  {
    slot: 2,
    code: '02',
    discountLabel: '50% OFF',
    slotLabel: 'Spot 02 of 03 · Priority Tier',
    badge: 'ALLOCATION 02 // PRIORITY',
    stageTag: 'STAGE 02 OF 03',
    scarcity:
      'Slot 02 secures 50% OFF across Voice AI or Web Platforms. Only one founding allocation remains after this tier before standard rates resume.',
  },
  {
    slot: 3,
    code: '03',
    discountLabel: '25% OFF',
    slotLabel: 'Spot 03 of 03 · Final Launch Spot',
    badge: 'ALLOCATION 03 // FINAL SPOT',
    stageTag: 'FINAL ALLOCATION 03',
    scarcity:
      'Slot 03 is the final founding client release at 25% OFF. Once claimed, full standard MIPZORA enterprise pricing applies permanently.',
  },
];

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const [pricingCategory, setPricingCategory] = useState<'voice' | 'website'>('voice');
  const [selectedSlot, setSelectedSlot] = useState<FoundingSlot>(1);
  const [isVisible, setIsVisible] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.01, rootMargin: '120px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const voiceTiers = [
    {
      name: 'Starter',
      period: 'Monthly Retainer · Voice Suite',
      description: 'Ideal for clinics, boutique agencies, and local practices automating inbound inquiry calls.',
      popular: false,
      features: [
        '1 Dedicated Autonomous AI Voice Agent',
        'Inbound FAQ & Lead Qualification',
        'Urdu & English Dialect Recognition',
        'Instant WhatsApp Confirmation Dispatch',
        'Up to 500 Call Minutes / Month',
        'High-Availability Telephony SLA',
        'Basic CRM Webhook Integration',
        'Standard Email Support',
      ],
    },
    {
      name: 'Professional',
      period: 'Monthly Retainer · Growth Suite',
      description: 'High-velocity inbound qualification and outbound appointment sales for established enterprises.',
      popular: true,
      features: [
        '3 Autonomous AI Voice Agents (Inbound + Outbound)',
        'Sub-400ms Ultra-Low Voice Latency',
        'Custom Domain Knowledge Base Ingestion',
        'Live Calendar Slot Direct Booking',
        'Up to 2,000 Call Minutes / Month',
        'Roman Urdu & Multi-Accent Adaptation',
        'Full CRM Two-Way Sync (HubSpot / GoHighLevel)',
        'Real-Time Live Call Transcripts & Audio Recordings',
        'Priority 24/7 Engineering Support via WhatsApp',
      ],
    },
    {
      name: 'Enterprise',
      period: 'Monthly Infrastructure · Custom SLA',
      description: 'Dedicated telephony infrastructure for high-volume call centers and multinational operations.',
      popular: false,
      features: [
        'Unlimited Autonomous Calling Agents',
        'Custom Proprietary Voice Cloning & Tone Modeling',
        'Custom SIP Trunking & High-Volume Routing',
        'Up to 6,000 Call Minutes / Month (Scalable)',
        'Complex Multi-Branch ERP & Database Integrations',
        'On-Premise or Private Cloud Deployment Option',
        'Dedicated AI Engineer & Account Director',
        'Custom Enterprise SLA Guarantee',
      ],
    },
  ];

  const websiteTiers = [
    {
      name: 'Basic',
      period: 'One-Time Deployment · Web Suite',
      description: 'Ultra-fast, high-converting single-page digital asset for emerging startups and executive brands.',
      popular: false,
      features: [
        'Bespoke Tailored Single-Page UI/UX Design',
        'Sub-Second Edge Infrastructure Deployment',
        'Mobile & Tablet Precision Responsive',
        'Direct WhatsApp & Instant Lead Capture Funnel',
        'On-Page Core Web Vitals & SEO Setup',
        'Social Share OpenGraph & Structured Schema',
        'Domain & Hosting Configuration Assistance',
        '14-Day Post-Launch Technical Support',
      ],
    },
    {
      name: 'Professional',
      period: 'One-Time Deployment · Flagship Platform',
      description: 'Award-winning multi-page web platform engineered for luxury aesthetics and aggressive conversion.',
      popular: true,
      features: [
        'Up to 6 Custom High-Fidelity Tailored Pages',
        'Dynamic CMS for Case Studies & Publications',
        'HTML5 Canvas & Glassmorphic Micro-Interactions',
        'Automated Lead Routing to WhatsApp & Email',
        'Comprehensive Technical SEO & Speed Optimization',
        'Interactive Pricing Calculators or Estimators',
        'Conversion Funnel Optimization & Heatmap Ready',
        '30-Day Dedicated Post-Launch Growth Support',
      ],
    },
    {
      name: 'Enterprise',
      period: 'Custom Scope · Full-Stack Ecosystem',
      description: 'Full-stack web application with client portals, custom payment gateways, and custom database integrations.',
      popular: false,
      features: [
        'Unlimited Custom High-Fidelity Views & Portals',
        'Full-Stack Auth, Database & API Architecture',
        'Payment Gateway Integration (Stripe / PayFast)',
        'Enterprise Security & Sub-0.5s Edge Speed Index',
        'Complete Luxury Brand Design System & Asset Kit',
        'Bi-lingual (English / Urdu) Localization Options',
        'Full Analytics & Conversion Tracking Dashboard',
        'Dedicated AI Engineer & 60-Day SLA Support',
      ],
    },
  ];

  const currentTiers = pricingCategory === 'voice' ? voiceTiers : websiteTiers;
  const activeSlotConfig = FOUNDING_SLOTS.find((item) => item.slot === selectedSlot) || FOUNDING_SLOTS[0];

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className={`py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] relative overflow-hidden ${
        isVisible ? '' : 'pricing-animations-paused'
      }`}
      style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 920px' }}
    >
      {/* Atmospheric Layered Background: Amber Gold & Emerald Radial Light Wave */}
      <div
        aria-hidden="true"
        className="pricing-ambient-wave absolute inset-0 pointer-events-none select-none overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 960"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
          fill="none"
        >
          <defs>
            <radialGradient id="pricingAmberBloomTop" cx="62%" cy="22%" r="42%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.16" />
              <stop offset="34%" stopColor="#F59E0B" stopOpacity="0.11" />
              <stop offset="70%" stopColor="#D97706" stopOpacity="0.035" />
              <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="pricingEmeraldBloomBottom" cx="34%" cy="84%" r="36%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.10" />
              <stop offset="48%" stopColor="#059669" stopOpacity="0.045" />
              <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pricingWaveRibbon" x1="28%" y1="92%" x2="72%" y2="8%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.015" />
              <stop offset="28%" stopColor="#F59E0B" stopOpacity="0.10" />
              <stop offset="56%" stopColor="#FDE68A" stopOpacity="0.14" />
              <stop offset="82%" stopColor="#F59E0B" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.015" />
            </linearGradient>
            <linearGradient id="pricingWaveCore" x1="34%" y1="96%" x2="68%" y2="12%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.08" />
              <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.16" />
              <stop offset="72%" stopColor="#FEF3C7" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.025" />
            </linearGradient>
          </defs>

          <rect width="1440" height="960" fill="url(#pricingAmberBloomTop)" />
          <rect width="1440" height="960" fill="url(#pricingEmeraldBloomBottom)" />

          {/* Sweeping Diagonal Illuminated Wave Passing Behind Frosted Cards */}
          <path
            d="M320 960 C380 730 560 660 725 560 C895 456 975 300 940 70 L1145 70 C1195 335 1070 535 845 655 C645 762 515 835 485 960 Z"
            fill="url(#pricingWaveRibbon)"
          />
          <path
            d="M415 960 C465 765 620 695 775 595 C925 498 995 340 975 110 L1065 110 C1095 355 1005 535 820 645 C650 745 545 815 510 960 Z"
            fill="url(#pricingWaveCore)"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-[1]">
        {/* Launch-Drop Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 relative z-[2]">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] backdrop-blur-md border border-amber-500/30 font-mono text-[11px] text-[#F59E0B] font-bold tracking-[0.12em] uppercase mb-3.5">
            <span className="pricing-live-dot"></span>
            <span>LAUNCH ALLOCATION // FIRST 3 CLIENTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-3.5 font-heading">
            Brand Launch{' '}
            <span className="bg-gradient-to-r from-amber-200 via-[#F59E0B] to-amber-600 bg-clip-text text-transparent">
              Allocation
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Limited founding release for Pakistan&apos;s next category leaders across Website Development and Autonomous AI Voice Calling Agents. Discounts step down as each slot is claimed.
          </p>
        </div>

        {/* Launch-Drop Allocation Bar & Interactive Progression Selectors */}
        <div
          className="mb-9 p-6 sm:px-8 sm:py-6 rounded-2xl bg-[#0A0A0A]/85 backdrop-blur-xl border border-amber-500/35 relative z-[3] flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 shadow-[inset_0_1px_0_rgba(253,230,138,0.16),0_18px_44px_rgba(0,0,0,0.65)]"
          style={{ contain: 'layout style', transform: 'translateZ(0)' }}
        >
          <div className="max-w-xl pl-4 sm:pl-5 border-l-2 border-amber-500/80 text-left">
            <div className="inline-flex items-center gap-2.5 mb-2 flex-wrap">
              <span className="pricing-live-dot"></span>
              <span className="text-xs sm:text-[14px] font-heading font-extrabold uppercase tracking-[0.15em] leading-snug bg-gradient-to-r from-[#FEF3C7] via-[#F59E0B] to-amber-500 bg-clip-text text-transparent">
                LAUNCH ALLOCATION // FIRST 3 CLIENTS
              </span>
              <span className="font-mono text-[10px] font-bold tracking-[0.08em] px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400">
                {activeSlotConfig.stageTag}
              </span>
            </div>
            <p className="text-[13.5px] sm:text-sm text-zinc-300 leading-[1.55] mb-3">
              {activeSlotConfig.scarcity}
            </p>
            <div className="pricing-allocation-meter" aria-hidden="true">
              {FOUNDING_SLOTS.map((step) => (
                <div
                  key={step.slot}
                  className={`pricing-allocation-step ${step.slot <= selectedSlot ? 'is-filled' : ''} ${
                    step.slot === selectedSlot ? 'is-current' : ''
                  }`}
                >
                  <span className="pricing-allocation-step-fill"></span>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Interactive Allocation Selectors (01 · 65% OFF, 02 · 50% OFF, 03 · 25% OFF) */}
          <div className="flex flex-wrap items-center gap-3 xl:justify-end" role="group" aria-label="Select founding allocation slot">
            {FOUNDING_SLOTS.map((item) => {
              const isActive = selectedSlot === item.slot;
              return (
                <button
                  key={item.slot}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedSlot(item.slot)}
                  className={`min-h-[52px] px-5 sm:px-6 py-3 rounded-full text-sm font-bold tracking-wider cursor-pointer inline-flex items-center justify-center gap-2.5 border-[1.5px] transition-[transform,opacity,border-color,background-color,color,box-shadow] duration-200 ease-out ${
                    isActive
                      ? 'bg-gradient-to-r from-[#F59E0B]/25 to-emerald-500/12 border-[#F59E0B]/90 text-[#FEF3C7] shadow-[inset_0_1px_0_rgba(253,230,138,0.35),0_0_22px_rgba(245,158,11,0.24)] -translate-y-0.5 opacity-100'
                      : 'bg-[#121216]/90 border-white/15 text-zinc-300 hover:text-white hover:border-[#F59E0B]/55 hover:-translate-y-0.5 opacity-85 hover:opacity-100'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      isActive ? 'bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.85)]' : 'bg-white/25'
                    }`}
                  ></span>
                  <span className="font-heading font-extrabold">
                    {item.code} &middot;{' '}
                    <span className={isActive ? 'text-[#FBBF24]' : 'text-white'}>{item.discountLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Oversized Translucent Display Watermark Behind Upper Edge of Cards */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:flex items-center justify-center pointer-events-none select-none absolute -top-20 left-0 right-0 z-0 overflow-hidden"
          >
            <span
              className="font-heading font-black tracking-[-0.04em] leading-none whitespace-nowrap"
              style={{
                fontSize: 'clamp(110px, 14vw, 195px)',
                background:
                  'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(245,158,11,0.08) 55%, rgba(10,10,10,0) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Pricing
            </span>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch relative z-[2] pt-2 md:pt-8">
            {currentTiers.map((tier, idx) => (
              <div
                key={idx}
                style={{
                  contain: 'layout style',
                  transform: tier.popular ? undefined : 'translateZ(0)',
                  background: tier.popular
                    ? 'linear-gradient(180deg, rgba(245, 158, 11, 0.06) 0%, rgba(10, 10, 10, 0.84) 48%, rgba(10, 10, 10, 0.90) 100%)'
                    : undefined,
                  boxShadow: tier.popular
                    ? 'inset 0 1px 0 rgba(253, 230, 138, 0.24), inset 0 0 24px rgba(245, 158, 11, 0.06), 0 0 26px rgba(245, 158, 11, 0.10), 0 24px 60px rgba(0, 0, 0, 0.72)'
                    : 'inset 0 1px 0 rgba(255, 255, 255, 0.10), 0 22px 52px rgba(0, 0, 0, 0.68)',
                }}
                className={`rounded-3xl p-8 bg-[#0A0A0A]/80 backdrop-blur-xl flex flex-col justify-between relative transition-[transform,border-color] duration-300 ease-out ${
                  tier.popular
                    ? 'border-[1.5px] border-[#F59E0B]/45 hover:border-[#F59E0B]/75 md:-translate-y-2 md:hover:-translate-y-3 hover:-translate-y-1'
                    : 'border border-white/10 hover:border-[#F59E0B]/45 hover:-translate-y-1'
                }`}
              >
                {tier.popular && (
                  <>
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-[12%] right-[12%] h-[1.5px] pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent, rgba(253,230,138,0.55), rgba(245,158,11,0.65), rgba(16,185,129,0.35), transparent)',
                      }}
                    />
                    <div className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-amber-600 text-[#0A0A0A] text-[10px] font-extrabold uppercase tracking-widest shadow-[0_6px_18px_rgba(245,158,11,0.35)] inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                      <span>Most Popular</span>
                    </div>
                  </>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-white/95 font-heading tracking-tight">
                      {tier.name}
                    </h3>
                    <span
                      className={`text-[10px] px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider border ${
                        tier.popular
                          ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                          : 'bg-white/[0.04] border-white/10 text-[#A1A1AA]'
                      }`}
                    >
                      {pricingCategory === 'voice' ? 'Voice Suite' : 'Web Architecture'}
                    </span>
                  </div>

                  {/* Brand Launch Allocation Geometric Offer Centerpiece */}
                  <div className="mb-5 pt-2">
                    <div
                      className={`pricing-luxury-banner bg-gradient-to-br from-[#1a150c] via-[#111111] to-[#0d1310] border border-amber-500/40 ${
                        tier.popular ? 'pricing-luxury-banner--featured' : ''
                      }`}
                    >
                      <div className="pricing-allocation-tag">
                        <span className="pricing-live-dot" style={{ width: '5px', height: '5px' }}></span>
                        <span>{activeSlotConfig.badge}</span>
                      </div>
                      <span key={selectedSlot} className="font-heading pricing-luxury-figure pricing-slot-reveal">
                        {activeSlotConfig.discountLabel}
                      </span>
                      <div className="pricing-tech-divider" aria-hidden="true">
                        <span className="pricing-tech-line pricing-tech-line-left"></span>
                        <span className="pricing-tech-node"></span>
                        <span className="pricing-tech-line pricing-tech-line-right"></span>
                      </div>
                      <p className="pricing-luxury-tagline">Exclusive Founding Partner Rate &mdash; Limited Allocation</p>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-emerald-400">
                        {activeSlotConfig.slotLabel}
                      </span>
                      <span className="text-xs font-medium text-[#A1A1AA]">{tier.period}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#A1A1AA] leading-relaxed mb-6 min-h-[38px]">
                    {tier.description}
                  </p>

                  {/* Circular Checkmark Feature List */}
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-xs sm:text-[13px] text-neutral-200">
                        <span
                          className={`w-[20px] h-[20px] rounded-full shrink-0 mt-0.5 inline-flex items-center justify-center text-[9px] border ${
                            tier.popular
                              ? 'bg-[#F59E0B]/14 border-[#F59E0B]/40 text-[#FBBF24]'
                              : 'bg-white/[0.08] border-white/15 text-emerald-400'
                          }`}
                        >
                          <i className="fa-solid fa-check"></i>
                        </span>
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Full-Width Rounded Pill CTA Button */}
                <button
                  type="button"
                  onClick={() =>
                    onSelectPlan(
                      tier.name,
                      pricingCategory === 'voice' ? 'AI Voice Agent' : 'Premium Website'
                    )
                  }
                  className={`w-full py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-[transform,background-color,border-color,filter] duration-200 ${
                    tier.popular
                      ? 'bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-amber-500 border border-[#FDE68A]/50 text-[#0A0A0A] shadow-[0_8px_24px_rgba(245,158,11,0.32)] hover:brightness-105 hover:-translate-y-0.5'
                      : 'bg-white text-[#0A0A0A] border border-white/80 hover:bg-amber-100 hover:-translate-y-0.5'
                  }`}
                >
                  <span>Claim {activeSlotConfig.discountLabel} &middot; {tier.name}</span>
                  <i className="fa-solid fa-arrow-right text-[10px]"></i>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Polished Bottom Toggle Switcher */}
        <div className="mt-11 flex flex-col items-center gap-3">
          <div
            className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_32px_rgba(0,0,0,0.45)]"
            role="tablist"
            aria-label="Service Pricing Category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={pricingCategory === 'voice'}
              onClick={() => setPricingCategory('voice')}
              className={`px-6 py-2.5 rounded-full text-xs font-bold tracking-wide cursor-pointer flex items-center gap-2 border transition-[transform,background-color,border-color,color] duration-200 ${
                pricingCategory === 'voice'
                  ? 'bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-amber-600 text-[#0A0A0A] border-[#FDE68A]/40 shadow-[0_0_18px_rgba(245,158,11,0.32)]'
                  : 'bg-transparent text-[#A1A1AA] border-transparent hover:text-white hover:border-[#F59E0B]/45 hover:bg-[#F59E0B]/10'
              }`}
            >
              <i className="fa-solid fa-microphone-lines"></i>
              <span>Autonomous Voice AI Calling</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={pricingCategory === 'website'}
              onClick={() => setPricingCategory('website')}
              className={`px-6 py-2.5 rounded-full text-xs font-bold tracking-wide cursor-pointer flex items-center gap-2 border transition-[transform,background-color,border-color,color] duration-200 ${
                pricingCategory === 'website'
                  ? 'bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-amber-600 text-[#0A0A0A] border-[#FDE68A]/40 shadow-[0_0_18px_rgba(245,158,11,0.32)]'
                  : 'bg-transparent text-[#A1A1AA] border-transparent hover:text-white hover:border-[#F59E0B]/45 hover:bg-[#F59E0B]/10'
              }`}
            >
              <i className="fa-solid fa-layer-group"></i>
              <span>High-Converting Web Platforms</span>
            </button>
          </div>
          <p className="text-xs text-[#71717A]">
            <span className="text-emerald-400">●</span> Exclusive First 3 Clients Offer &middot; Switch between Voice AI agents &amp; bespoke Web Platforms
          </p>
        </div>

        {/* Enterprise note */}
        <div className="mt-8 text-center p-5 rounded-3xl bg-white/[0.02] backdrop-blur-xl border border-white/10 max-w-2xl mx-auto text-xs text-[#A1A1AA]">
          <span className="text-white font-semibold">Custom Corporate Requirements?</span> We provide customized SLA agreements, private data tenancy, and dedicated software integration sprints. Contact Zain directly for enterprise procurement.
        </div>
      </div>
    </section>
  );
};
