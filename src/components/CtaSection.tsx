import React, { useEffect, useRef, useState } from 'react';

interface CtaSectionProps {
  onOpenBooking: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenBooking }) => {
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

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] relative overflow-hidden ${
        isVisible ? '' : 'contact-animations-paused'
      }`}
      style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 680px' }}
    >
      {/* Soft Curved Amber & Subtle Emerald Light Ribbons Blending Into #0A0A0A */}
      <div aria-hidden="true" className="contact-ribbon-layer absolute inset-0 pointer-events-none select-none">
        <svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" className="w-full h-full block" fill="none">
          <defs>
            <radialGradient id="contactAmberAura" cx="74%" cy="46%" r="44%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.16" />
              <stop offset="48%" stopColor="#D97706" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="contactEmeraldAura" cx="46%" cy="76%" r="36%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.08" />
              <stop offset="55%" stopColor="#059669" stopOpacity="0.025" />
              <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="contactRibbonSweepTop" x1="58%" y1="0%" x2="96%" y2="34%">
              <stop offset="0%" stopColor="#0A0A0A" stopOpacity="0" />
              <stop offset="45%" stopColor="#FDE68A" stopOpacity="0.38" />
              <stop offset="78%" stopColor="#F59E0B" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="contactRibbonSweepBot" x1="54%" y1="100%" x2="100%" y2="54%">
              <stop offset="0%" stopColor="#0A0A0A" stopOpacity="0" />
              <stop offset="42%" stopColor="#10B981" stopOpacity="0.18" />
              <stop offset="70%" stopColor="#F59E0B" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#0A0A0A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1440" height="720" fill="url(#contactAmberAura)" />
          <rect width="1440" height="720" fill="url(#contactEmeraldAura)" />
          <path d="M680 -18 C880 72 1085 68 1445 148" stroke="url(#contactRibbonSweepTop)" strokeWidth="2" strokeLinecap="round" />
          <path d="M745 -10 C950 96 1135 95 1455 190" stroke="url(#contactRibbonSweepTop)" strokeWidth="1" strokeLinecap="round" opacity="0.65" />
          <path d="M560 730 C835 612 1095 628 1450 470" stroke="url(#contactRibbonSweepBot)" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M660 740 C920 638 1170 658 1465 535" stroke="url(#contactRibbonSweepBot)" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>

      {/* Borderless Two-Column Grid Open Directly on #0A0A0A */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] items-center gap-12 lg:gap-16 relative z-10">
        {/* Left Column: Open Text & Conversion Actions */}
        <div className="text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-amber-500/30 text-[11px] text-[#F59E0B] font-bold uppercase tracking-[0.08em] mb-5">
            <i className="fa-solid fa-sparkles text-[10px]"></i>
            <span>Immediate Pipeline Acceleration</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.12] mb-5 font-heading">
            Ready to{' '}
            <span className="bg-gradient-to-r from-[#FEF3C7] via-[#F59E0B] to-amber-600 bg-clip-text text-transparent">
              Scale Your Brand?
            </span>
          </h2>

          <p className="text-base text-[#A1A1AA] max-w-xl leading-relaxed mb-8">
            Stop losing high-value clients to outdated digital presences and delayed phone responses. Let us engineer your autonomous growth engine.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenBooking}
              className="px-8 py-4 rounded-xl text-xs font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#FDE68A] via-[#F59E0B] to-amber-600 text-[#0A0A0A] shadow-[0_10px_30px_rgba(245,158,11,0.34)] hover:-translate-y-0.5 hover:opacity-95 transition-[transform,opacity] duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <i className="fa-solid fa-calendar-check text-sm"></i>
              <span>Schedule Discovery Strategy Call</span>
            </button>

            <a
              href="https://wa.me/923444283041?text=Hi%20Zain%2C%20I%27m%20interested%20in%20MIPZORA%20Intelligence%27s%20Founding%20Client%20Launch%20Offer%21"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-xl text-xs font-extrabold uppercase tracking-wider bg-[#10B981] text-[#051610] shadow-[0_8px_24px_rgba(16,185,129,0.28)] hover:-translate-y-0.5 hover:opacity-95 transition-[transform,opacity] duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <i className="fa-brands fa-whatsapp text-base"></i>
              <span>Chat on WhatsApp Directly</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 text-xs text-[#71717A]">
            <span>⚡ 24-Hour Proposal Turnaround</span>
            <span>·</span>
            <span>🔒 NDA &amp; Enterprise Privacy Protected</span>
            <span>·</span>
            <span>🇵🇰 Nationwide Pakistan &amp; Global Clients</span>
          </div>
        </div>

        {/* Right Column: Borderless Attached Brand Up Visual Blended Smoothly on #0A0A0A */}
        <div className="contact-brandup-stage">
          <div aria-hidden="true" className="contact-brandup-aura" />
          <img
            src="/assets/aistudio/MIPZORA_Intelligence__Brand_Up_98dd883e.webp"
            width={980}
            height={1224}
            loading="lazy"
            decoding="async"
            alt="MIPZORA Intelligence Brand Up — Time to pull your brand back up"
            className="contact-brandup-img"
          />
          <div aria-hidden="true" className="contact-brandup-vignette" />
        </div>
      </div>
    </section>
  );
};
