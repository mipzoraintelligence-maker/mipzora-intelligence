import React from 'react';

export const TrustBanner: React.FC = () => {
  const metrics = [
    {
      metric: '99.8%',
      label: 'AI Voice Accuracy',
      desc: 'Native conversational synthesis in Urdu & English accents with zero latency stutter.',
      icon: 'fa-microphone-lines',
      stagger: 'stagger-1',
    },
    {
      metric: '< 0.6s',
      label: 'Ultra-Fast Load Speeds',
      desc: 'Bespoke edge architecture delivering 99+ Core Web Vitals on mobile and desktop.',
      icon: 'fa-bolt-lightning',
      stagger: 'stagger-2',
    },
    {
      metric: '100%',
      label: 'Custom Neural Workflows',
      desc: 'Seamless two-way integration with WhatsApp Business, CRM, and appointment calendars.',
      icon: 'fa-network-wired',
      stagger: 'stagger-3',
    },
    {
      metric: '24/7/365',
      label: 'Autonomous Coverage',
      desc: 'Zero missed opportunities. Qualifies high-ticket leads even outside local business hours.',
      icon: 'fa-clock-rotate-left',
      stagger: 'stagger-4',
    },
  ];

  // Repeat twice per group for ultrawide screen coverage
  const groupMetrics = [...metrics, ...metrics];

  return (
    <section className="trust-banner relative z-[1] -mt-6 pt-6 pb-12 border-b border-[#B8860B]/20 bg-[#0A0A0A] overflow-hidden">
      <div className="stats-marquee-container">
        {/* Edge Gradient Fade Overlays */}
        <div className="stats-fade-edge stats-fade-left"></div>
        <div className="stats-fade-edge stats-fade-right"></div>

        {/* Continuous Horizontal Sliding Track */}
        <div className="stats-marquee-track">
          {/* Group 1 */}
          <div className="stats-group">
            {groupMetrics.map((item, idx) => (
              <div
                key={`g1-${idx}`}
                className={`metric-card ${item.stagger}`}
              >
                <div className="metric-card-inner">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-extrabold text-white font-heading tracking-tight">
                      {item.metric}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#B8860B]/15 border border-[#B8860B]/35 flex items-center justify-center text-[#E8B923]">
                      <i className={`fa-solid ${item.icon} text-base`}></i>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-wide mb-1 font-heading">
                    {item.label}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Group 2 (Duplicate for Infinite Marquee Loop) */}
          <div className="stats-group" aria-hidden="true">
            {groupMetrics.map((item, idx) => (
              <div
                key={`g2-${idx}`}
                className={`metric-card ${item.stagger}`}
              >
                <div className="metric-card-inner">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-extrabold text-white font-heading tracking-tight">
                      {item.metric}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#B8860B]/15 border border-[#B8860B]/35 flex items-center justify-center text-[#E8B923]">
                      <i className={`fa-solid ${item.icon} text-base`}></i>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-white tracking-wide mb-1 font-heading">
                    {item.label}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

