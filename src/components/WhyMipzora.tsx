import React from 'react';

export const WhyMipzora: React.FC = () => {
  const pillars = [
    {
      number: '01',
      title: 'Engineering Excellence',
      headline: 'Zero-Bloat, Sub-Second Global Architecture',
      description:
        'We do not touch generic WordPress themes or bloated page builders. Every platform is custom-engineered using modern modern reactive architectures, optimized edge delivery, and strict micro-animations that load instantaneously across Pakistani and international networks.',
      highlights: ['< 600ms Time-to-Interactive', '100% Core Web Vitals Standard', 'Bespoke Scalable Codebases'],
      icon: 'fa-code-merge',
    },
    {
      number: '02',
      title: 'Conversational AI Mastery',
      headline: 'Sub-400ms Autonomous Telephony',
      description:
        'Our voice agents sound remarkably human because they are conditioned on real Pakistani business vernacular, objection-handling scripts, and natural pauses. They resolve intricate inquiries, handle interruptions gracefully, and execute multi-branch workflows with zero delay.',
      highlights: ['English, Urdu & Romanized Dialects', 'Graceful Interruption Recovery', 'Zero Voice Robotic Jitter'],
      icon: 'fa-microchip',
    },
    {
      number: '03',
      title: 'High-Conversion Architecture',
      headline: 'Cognitive Neuromarketing & UX Flow',
      description:
        'Traffic without conversion is vanity. We map visitor psychological triggers, friction points, and visual hierarchy so that high-net-worth clients are naturally guided toward booking consultations, calling the AI agent, or initiating high-ticket orders.',
      highlights: ['+280% Inbound Lead Velocity', 'Frictionless Mobile-First Journeys', 'Direct WhatsApp Routing'],
      icon: 'fa-chart-line-up',
    },
    {
      number: '04',
      title: 'Tailored Enterprise Strategy',
      headline: 'White-Glove Integration & SLA Guarantees',
      description:
        'We operate as your dedicated technical arm. From custom CRM synchronizations (GoHighLevel, HubSpot, Salesforce) to WhatsApp Business API webhooks and private telephony trunking, your entire customer acquisition engine operates cohesively 24/7/365.',
      highlights: ['Turnkey WhatsApp Business API', 'Direct Calendar Slot Dispatch', 'Dedicated AI Engineer Support'],
      icon: 'fa-chess-knight',
    },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141414] border border-[#B8860B]/30 text-xs text-[#E8B923] font-semibold tracking-wide mb-3">
            <span>The Four Foundational Pillars</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 font-heading">
            Why Enterprise Leaders Partner With{' '}
            <span className="gold-gradient-text">MIPZORA</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            We merge luxury aesthetic craftsmanship with state-of-the-art autonomous neural intelligence to create unbeatable unfair advantages.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-8 sm:p-10 rounded-2xl bg-[#141414]/70 border border-[#B8860B]/20 hover:border-[#B8860B]/50 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden"
            >
              {/* Subtle gold corner shine */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#B8860B]/5 rounded-bl-full pointer-events-none group-hover:bg-[#B8860B]/10 transition-colors"></div>

              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-bold text-[#E8B923] tracking-widest px-2.5 py-1 rounded bg-[#B8860B]/10 border border-[#B8860B]/30">
                    PILLAR {pillar.number}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-[#1C1C1C] border border-[#B8860B]/30 flex items-center justify-center text-[#E8B923] group-hover:scale-110 group-hover:border-[#B8860B] transition-all">
                    <i className={`fa-solid ${pillar.icon} text-lg`}></i>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 font-heading">
                  {pillar.title}
                </h3>
                <h4 className="text-xs sm:text-sm font-semibold text-[#D4AF37] mb-4">
                  {pillar.headline}
                </h4>

                <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6 font-sans">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-6 border-t border-neutral-800/80 flex flex-wrap gap-2">
                {pillar.highlights.map((tag, hIdx) => (
                  <span
                    key={hIdx}
                    className="text-xs text-neutral-300 bg-neutral-900 px-3 py-1 rounded-md border border-neutral-800 font-medium"
                  >
                    ✓ {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
