import React, { useEffect, useRef, useState } from 'react';

const FOUNDER_MISSION_TEXT =
  "MIPZORA was founded with a singular mission: to elevate Pakistani businesses to international standards through world-class web design and intelligent voice automation. We don't just build websites; we build scalable digital assets.";

interface FounderSectionProps {
  onOpenBooking?: () => void;
}

export function FounderSection({ onOpenBooking }: FounderSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // Viewport observer to pause animations when off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="founder"
      ref={sectionRef}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 font-['Kanit',sans-serif] bg-[#0A0A0A] text-[#D7E2EA]"
    >
      <style>{`
        @keyframes travelLightFounder {
          0% { stroke-dashoffset: 400; }
          100% { stroke-dashoffset: 0; }
        }
        .traveling-border-founder {
          stroke-dasharray: 95 305;
          animation: travelLightFounder 4.5s linear infinite;
        }
        @keyframes handshakeFloat {
          0% { transform: translateY(0px) scale(1); }
          100% { transform: translateY(-4px) scale(1.03); }
        }
        @keyframes handshakeGlowPulse {
          0% { opacity: 0.75; }
          100% { opacity: 1; }
        }
        .handshake-float-anim {
          will-change: transform;
          transform-origin: center center;
          animation: handshakeFloat 6s ease-in-out infinite alternate;
        }
        .handshake-glow-pulse-anim {
          will-change: opacity;
          animation: handshakeGlowPulse 4.5s ease-in-out infinite alternate;
        }
      `}</style>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* LEFT COLUMN: Founder Portrait with Traveling Border */}
        <div className="lg:col-span-5 flex justify-center">
          <div
            className="relative w-full max-w-[420px] rounded-[24px] bg-[#0C0C0C] overflow-hidden shadow-2xl"
            style={{
              boxShadow: '0 0 40px rgba(245, 158, 11, 0.16), inset 0 0 20px rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(245, 158, 11, 0.35)',
              transform: 'translateZ(0)',
            }}
          >
            <div className="absolute -top-20 -left-20 w-56 h-56 bg-amber-500/15 rounded-full blur-3xl pointer-events-none z-10" />
            <div className="absolute -bottom-20 -right-20 w-56 h-56 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none z-10" />

            <svg className="absolute inset-0 w-full h-full pointer-events-none z-30 overflow-visible rounded-[24px]">
              <rect
                x="1"
                y="1"
                width="calc(100% - 2px)"
                height="calc(100% - 2px)"
                rx="24"
                ry="24"
                pathLength={400}
                fill="none"
                stroke="url(#founderBorderGrad)"
                strokeWidth="2"
                className="traveling-border-founder"
                style={{ animationPlayState: isInView ? 'running' : 'paused' }}
              />
              <defs>
                <linearGradient id="founderBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="50%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#FBBF24" />
                </linearGradient>
              </defs>
            </svg>

            <div className="relative aspect-[4/5] w-full bg-[#111111]">
              <img
                src="/assets/aistudio/Professional_Black_Blazer_Portrait_d43e7c7c.png"
                alt="Zain Ali - Founder of MIPZORA Intelligence"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top select-none"
              />

              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent pointer-events-none z-20" />
              <div className="absolute bottom-5 left-6 right-6 z-20 flex items-end justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                    Zain Ali
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-amber-400 font-mono">
                    Founder &amp; AI Specialist &middot; MIPZORA Intelligence
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Desktop Monitor Studio Reference Frame + Stand */}
        <div className="lg:col-span-7 flex flex-col items-center relative">
          <div
            aria-hidden="true"
            className="absolute -inset-6 bottom-8 bg-[radial-gradient(ellipse_at_52%_46%,rgba(234,88,12,0.24)_0%,rgba(245,158,11,0.08)_46%,transparent_72%)] blur-2xl pointer-events-none"
          />

          <div className="relative z-10 w-full transition-transform duration-300 lg:[transform:perspective(1600px)_rotateY(-4deg)_rotateX(1.5deg)] lg:hover:[transform:perspective(1600px)_rotateY(-1.5deg)_rotateX(0.5deg)]">
            <div
              className="w-full rounded-[16px] p-[4px] border-t border-l border-white/25 border-b border-zinc-400/25 border-r-[7px] border-r-zinc-300 shadow-[0_28px_65px_rgba(0,0,0,0.88),10px_16px_36px_rgba(0,0,0,0.65)]"
              style={{
                background: 'linear-gradient(145deg, #27272A 0%, #0E0B0A 45%, #18181B 100%)',
              }}
            >
              <div
                className="relative w-full min-h-[460px] rounded-[12px] overflow-hidden p-6 sm:p-8 flex flex-col justify-between"
                style={{
                  background:
                    'radial-gradient(circle at 50% 40%, rgba(124, 58, 22, 0.42) 0%, rgba(36, 18, 10, 0.9) 44%, #0B0807 100%)',
                }}
              >
                {/* Subtle Monitor Scanlines */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none z-[1]"
                  style={{
                    background:
                      'repeating-linear-gradient(to bottom, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 3px)',
                  }}
                />

                {/* Seamless Borderless Handshake Centerpiece (Radial Mask + Obsidian Vignette + Warm Studio Tint) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[5%] left-1/2 -translate-x-1/2 w-[84%] max-w-[440px] h-[68%] z-[2]"
                >
                  {/* Soft Warm Amber / Cyan Ambient Glow Pulse Behind Clasp */}
                  <div
                    className="handshake-glow-pulse-anim absolute inset-[-8%] pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 46% 48%, rgba(245, 158, 11, 0.34) 0%, rgba(245, 158, 11, 0.10) 34%, transparent 64%), radial-gradient(circle at 56% 54%, rgba(34, 211, 238, 0.22) 0%, rgba(14, 165, 233, 0.08) 36%, transparent 66%)',
                      animationPlayState: isInView ? 'running' : 'paused',
                    }}
                  />

                  <div
                    className="relative z-[1] w-full h-full"
                    style={{
                      maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 72%)',
                      WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 72%)',
                    }}
                  >
                    <img
                      src="/assets/aistudio/34ab1e287a13d198a66417c1f2dedd53_15bdd529.jpg"
                      alt=""
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="handshake-float-anim w-full h-full object-cover object-[50%_54%] opacity-75 contrast-110 saturate-90 select-none"
                      style={{ animationPlayState: isInView ? 'running' : 'paused' }}
                    />
                    {/* Soft Dark Obsidian Edge Vignettes */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(ellipse at center, transparent 30%, rgba(10, 10, 10, 0.72) 64%, #0A0A0A 92%)',
                      }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to bottom, rgba(10, 10, 10, 0.5) 0%, transparent 28%, transparent 56%, rgba(10, 10, 10, 0.96) 100%)',
                      }}
                    />
                    {/* Warm Agency Amber / Gold Studio Lighting Grade */}
                    <div
                      className="absolute inset-0 mix-blend-screen"
                      style={{
                        background:
                          'radial-gradient(circle at 52% 48%, rgba(245, 158, 11, 0.30) 0%, rgba(217, 119, 6, 0.14) 48%, transparent 76%)',
                      }}
                    />
                    <div
                      className="absolute inset-0 mix-blend-color"
                      style={{
                        background: 'rgba(217, 119, 6, 0.22)',
                      }}
                    />
                  </div>
                </div>

                {/* Top Studio Header Bar (Menu Button Only on Top Right) */}
                <div className="relative z-20 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-expanded={menuOpen}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/20 text-slate-100 text-xs font-medium hover:bg-white/10 hover:border-amber-400/45 transition-colors cursor-pointer"
                  >
                    <span>Menu</span>
                    <span aria-hidden="true" className="text-sm leading-none">&#8801;</span>
                  </button>

                  {menuOpen && (
                    <div className="absolute top-10 right-0 z-30 min-w-[195px] p-2 rounded-xl bg-[#0E0B0A]/95 border border-white/15 shadow-2xl backdrop-blur-lg flex flex-col gap-0.5">
                      <a
                        href="#services"
                        onClick={() => setMenuOpen(false)}
                        className="px-3 py-2 rounded-lg text-xs text-slate-200 hover:bg-amber-500/15 hover:text-amber-300"
                      >
                        Web &amp; AI Services
                      </a>
                      <a
                        href="#voice-demo"
                        onClick={() => setMenuOpen(false)}
                        className="px-3 py-2 rounded-lg text-xs text-slate-200 hover:bg-amber-500/15 hover:text-amber-300"
                      >
                        Voice Agent Studio
                      </a>
                      <a
                        href="#pricing"
                        onClick={() => setMenuOpen(false)}
                        className="px-3 py-2 rounded-lg text-xs text-slate-200 hover:bg-amber-500/15 hover:text-amber-300"
                      >
                        Packages &amp; Pricing
                      </a>
                      {onOpenBooking && (
                        <button
                          type="button"
                          onClick={() => {
                            setMenuOpen(false);
                            onOpenBooking();
                          }}
                          className="px-3 py-2 rounded-lg text-xs font-bold text-left text-amber-400 hover:bg-amber-500/15 cursor-pointer"
                        >
                          Book 1-on-1 Strategy Call
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Open Center Stage for Seamless Blended Handshake Visual */}
                <div className="flex-1 min-h-[140px]" />

                {/* Bottom Screen Split: Headline (Left) & Quote (Right) + Full-Width Footer Row */}
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
                  <div className="sm:col-span-7">
                    <h2 className="text-2xl sm:text-3xl md:text-[36px] font-black italic uppercase tracking-tight leading-[0.96] text-white">
                      BUILDING BETTER
                      <span className="block text-amber-400 mt-1">AUTONOMOUS SYSTEMS</span>
                    </h2>
                  </div>

                  <div className="sm:col-span-5 flex flex-col items-start justify-end">
                    <p className="text-xs leading-relaxed text-slate-200/85 font-light">
                      &ldquo;{FOUNDER_MISSION_TEXT}&rdquo;
                    </p>
                  </div>

                  <div className="sm:col-span-12 w-full pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-[11.5px]">
                    <div>
                      {onOpenBooking ? (
                        <button
                          type="button"
                          onClick={onOpenBooking}
                          className="px-6 py-2.5 rounded-full bg-white text-zinc-950 font-bold text-xs sm:text-sm shadow-lg hover:bg-amber-200 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Let&apos;s Collaborate
                        </button>
                      ) : (
                        <a
                          href="#contact"
                          className="inline-flex items-center px-6 py-2.5 rounded-full bg-white text-zinc-950 font-bold text-xs sm:text-sm shadow-lg hover:bg-amber-200 transition-colors whitespace-nowrap"
                        >
                          Let&apos;s Collaborate
                        </a>
                      )}
                    </div>
                    <span className="font-mono text-amber-400">BS Artificial Intelligence Student &middot; University of Wah</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Physical Monitor Stand Graphic */}
          <div aria-hidden="true" className="relative z-[1] flex flex-col items-center -mt-px pointer-events-none">
            <div
              className="w-[144px] h-[82px] flex justify-center pt-3 shadow-[inset_0_10px_16px_rgba(0,0,0,0.45)]"
              style={{
                background: 'linear-gradient(90deg, #52525B 0%, #D4D4D8 20%, #F4F4F5 48%, #A1A1AA 80%, #3F3F46 100%)',
                clipPath: 'polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)',
              }}
            >
              <div className="w-[26px] h-[26px] rounded-full bg-[#0A0A0A] border border-white/30 shadow-[inset_0_3px_6px_rgba(0,0,0,0.92)]" />
            </div>
            <div
              className="w-[210px] h-[8px] rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.85)]"
              style={{
                background: 'linear-gradient(90deg, #3F3F46 0%, #D4D4D8 50%, #3F3F46 100%)',
              }}
            />
            <div className="w-[280px] h-[14px] -mt-0.5 bg-[radial-gradient(ellipse,rgba(0,0,0,0.88)_0%,transparent_72%)]" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FounderSection;

