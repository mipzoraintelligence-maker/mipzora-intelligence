import React from 'react';
import { FeatureCardsStack } from './FeatureCardsStack';

export const ProblemSolution: React.FC = () => {
  const traditionalIssues = [
    { title: 'Sluggish Load Times', detail: 'Over 4.5s load speeds cause 53% of mobile Pakistani visitors to abandon your site.' },
    { title: 'Sub-1.5% Conversion Rates', detail: 'Generic templates fail to instill trust with high-net-worth clients or corporate buyers.' },
    { title: 'Zero Automated Follow-up', detail: 'Inquiries sit in generic inbox forms for 24-48 hours while competitors take the sale.' },
    { title: 'Missed After-Hours Leads', detail: 'Calls go to voicemail between 6 PM and 9 AM, bleeding prospective revenue every single night.' },
    { title: 'Disconnected Systems', detail: 'Manual data entry between WhatsApp, Excel, and CRM creates friction and human error.' },
  ];

  const mipzoraSolutions = [
    { title: 'Sub-Second Edge Speeds', detail: 'Proprietary performance architecture delivers instantaneous page loads across all mobile networks.' },
    { title: 'Bespoke Luxury Aesthetics', detail: 'Precision design language crafted specifically to elevate Pakistani enterprises to international prestige.' },
    { title: 'Autonomous AI Voice Qualification', detail: 'Neural voice agents pick up within 2 rings, answer complex FAQs, and book calendar slots.' },
    { title: '24/7 Continuous Revenue Engine', detail: 'Every late-night caller or website visitor is actively engaged, qualified, and routed automatically.' },
    { title: 'Unified WhatsApp & CRM Ecosystem', detail: 'Live bi-directional synchronization with WhatsApp Business, Google Calendar, and your CRM.' },
  ];

  return (
    <section
      id="problem-solution"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0B0B0B] relative overflow-hidden"
      style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 900px' }}
    >
      {/* Lightweight Radial Background Glow */}
      <div
        className="absolute top-1/2 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184, 134, 11, 0.08) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-[#B8860B]/30 text-xs text-[#E8B923] font-medium tracking-wide mb-4">
            <span>The Strategic Paradigm Shift</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 font-heading">
            Why Traditional Websites Fail & How{' '}
            <span className="gold-gradient-text">MIPZORA Dominates</span>
          </h2>
          <p className="text-base text-[#A1A1AA] leading-relaxed">
            Most agencies sell static digital brochures that leak potential revenue. We engineer autonomous high-converting infrastructure built for market dominance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Traditional Weak Site */}
          <div className="rounded-2xl p-8 sm:p-10 bg-[#121212]/70 border border-neutral-800/80 relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-neutral-800 mb-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">The Old Paradigm</span>
                  <h3 className="text-xl font-bold text-neutral-200 mt-1 font-heading">Generic / Traditional Website</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-red-950/40 border border-red-800/50 flex items-center justify-center text-red-400">
                  <i className="fa-solid fa-xmark text-lg"></i>
                </div>
              </div>

              <div className="space-y-4">
                {traditionalIssues.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-3.5 rounded-lg bg-neutral-900/40 border border-neutral-800/50">
                    <div className="w-5 h-5 rounded-full bg-neutral-800 text-neutral-400 flex items-center justify-center text-xs shrink-0 mt-0.5">
                      <i className="fa-solid fa-minus text-[10px]"></i>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-300 font-heading">{item.title}</h4>
                      <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
              <span>Avg Conversion: <strong>~1.2%</strong></span>
              <span>Lead Response: <strong>12–36 hrs</strong></span>
              <span className="text-red-400 font-medium">Bleeding Revenue</span>
            </div>
          </div>

          {/* MIPZORA Intelligent Platform */}
          <div className="rounded-2xl p-8 sm:p-10 bg-gradient-to-b from-[#18150D]/80 via-[#141414]/90 to-[#0F0F0F] border-2 border-[#B8860B]/50 relative flex flex-col justify-between shadow-[0_0_40px_rgba(184,134,11,0.15)]">
            <div className="absolute -top-3 right-8 px-4 py-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black text-[11px] font-extrabold uppercase tracking-widest shadow-md">
              MIPZORA Advantage
            </div>

            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#B8860B]/25 mb-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#E8B923] font-semibold">The Intelligent Standard</span>
                  <h3 className="text-xl font-bold text-white mt-1 font-heading">Autonomous Enterprise Experience</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#B8860B]/20 border border-[#B8860B]/60 flex items-center justify-center text-[#E8B923]">
                  <i className="fa-solid fa-check text-lg"></i>
                </div>
              </div>

              <div className="space-y-4">
                {mipzoraSolutions.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-3.5 rounded-lg bg-[#181818]/80 border border-[#B8860B]/20 hover:border-[#B8860B]/50 transition-colors">
                    <div className="w-5 h-5 rounded-full bg-[#B8860B]/20 text-[#E8B923] flex items-center justify-center text-xs shrink-0 mt-0.5">
                      <i className="fa-solid fa-check text-[10px]"></i>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white font-heading">{item.title}</h4>
                      <p className="text-xs text-[#A1A1AA] mt-0.5 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#B8860B]/25 flex items-center justify-between text-xs text-[#E8B923]">
              <span>Avg Conversion: <strong>~5.8% (+4.8x)</strong></span>
              <span>Lead Response: <strong>&lt; 3 Seconds</strong></span>
              <span className="text-emerald-400 font-semibold">Maximum ROI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
