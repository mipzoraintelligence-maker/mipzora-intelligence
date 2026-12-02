import React, { useRef, useEffect } from 'react';

const PRESET_ACTIVE_CLS = 'bg-[#B8860B] text-black font-bold';
const PRESET_IDLE_CLS = 'bg-[#181818] text-[#A1A1AA] hover:text-white';

export const BeforeAfterSlider: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const btn20Ref = useRef<HTMLButtonElement | null>(null);
  const btn50Ref = useRef<HTMLButtonElement | null>(null);
  const btn80Ref = useRef<HTMLButtonElement | null>(null);

  const isDraggingRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const pendingXRef = useRef<number | null>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const syncPresetButtons = (clamped: number) => {
    const pairs: Array<[HTMLButtonElement | null, number]> = [
      [btn20Ref.current, 20],
      [btn50Ref.current, 50],
      [btn80Ref.current, 80],
    ];
    for (const [btn, target] of pairs) {
      if (!btn) continue;
      const isActive = Math.abs(clamped - target) < 2;
      btn.className = `px-3 py-1 rounded text-xs transition-colors cursor-pointer ${
        isActive ? PRESET_ACTIVE_CLS : PRESET_IDLE_CLS
      }`;
    }
  };

  const applySliderPercent = (percent: number) => {
    const clamped = Math.max(0, Math.min(100, percent));
    if (containerRef.current) {
      containerRef.current.style.setProperty('--slider-pos', `${clamped}%`);
    }
    syncPresetButtons(clamped);
  };

  const schedulePosition = (clientX: number) => {
    pendingXRef.current = clientX;
    if (rafIdRef.current !== null) return;
    rafIdRef.current = window.requestAnimationFrame(() => {
      rafIdRef.current = null;
      const container = containerRef.current;
      const targetX = pendingXRef.current;
      if (!container || targetX === null) return;
      const rect = rectRef.current ?? container.getBoundingClientRect();
      rectRef.current = rect;
      if (rect.width <= 0) return;
      const percentage = ((targetX - rect.left) / rect.width) * 100;
      applySliderPercent(percentage);
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    rectRef.current = containerRef.current?.getBoundingClientRect() ?? null;
    schedulePosition(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!e.touches[0]) return;
    isDraggingRef.current = true;
    rectRef.current = containerRef.current?.getBoundingClientRect() ?? null;
    schedulePosition(e.touches[0].clientX);
  };

  useEffect(() => {
    const sectionEl = sectionRef.current;
    let observer: IntersectionObserver | null = null;

    if (sectionEl && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry) return;
          if (entry.isIntersecting) {
            sectionEl.classList.remove('transformation-animations-paused');
          } else {
            sectionEl.classList.add('transformation-animations-paused');
          }
        },
        { rootMargin: '120px 0px', threshold: 0.01 }
      );
      observer.observe(sectionEl);
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      schedulePosition(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || !e.touches[0]) return;
      schedulePosition(e.touches[0].clientX);
    };

    const handleEnd = () => {
      isDraggingRef.current = false;
      rectRef.current = null;
    };

    const containerEl = containerRef.current;
    let resizeObs: ResizeObserver | null = null;
    const syncDashScale = () => {
      if (!containerEl) return;
      const w = containerEl.clientWidth;
      const h = containerEl.clientHeight;
      if (w > 0 && h > 0) {
        const scale = Math.min(w / 1120, h / 630);
        containerEl.style.setProperty('--dash-scale', scale.toFixed(4));
      }
    };
    syncDashScale();
    if (containerEl && 'ResizeObserver' in window) {
      resizeObs = new ResizeObserver(syncDashScale);
      resizeObs.observe(containerEl);
    }

    const handleResize = () => {
      rectRef.current = null;
      syncDashScale();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseup', handleEnd, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleEnd, { passive: true });
    window.addEventListener('touchcancel', handleEnd, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      observer?.disconnect();
      resizeObs?.disconnect();
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
      window.removeEventListener('touchcancel', handleEnd);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="transformation"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D] relative overflow-hidden"
      style={{ contentVisibility: 'auto', containIntrinsicSize: '1px 960px' }}
    >
      {/* Subtle Atmospheric Animated MIPZORA Logo Watermark */}
      <div 
        className="mipzora-watermark-wrap background-logo" 
        style={{
          position: 'absolute',
          top: '16px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(520px, 88vw)',
          maxWidth: '520px',
          aspectRatio: '1 / 1',
          zIndex: 0,
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      >
        <img
          src="/assets/aistudio/MIPZORA_Logo_57660708.png"
          alt=""
          className="mipzora-watermark-img"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-[1]">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141414] border border-[#B8860B]/30 text-xs text-[#E8B923] font-semibold tracking-wide mb-3">
            <i className="fa-solid fa-sliders text-[11px]"></i>
            <span>Interactive Visual Benchmark</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 font-heading">
            Before vs. After: <span className="gold-gradient-text">The Architecture Transformation</span>
          </h2>
          <p className="subtitle-travel-light-wrap text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            <span className="relative z-[1]">
              Drag the gold slider handle to compare an outdated business web presence against MIPZORA's ultra-premium AI architecture.
            </span>
            <span className="subtitle-arrow-carrier" aria-hidden="true">
              <span className="subtitle-arrow-head">
                <svg className="subtitle-arrow-svg" viewBox="0 0 70 30" fill="none" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="subArrowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                      <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.3" />
                      <stop offset="75%" stopColor="#FFFFFF" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
                    </linearGradient>
                  </defs>
                  <path d="M 0 4 L 40 4 L 70 15 L 40 26 L 0 26 L 24 15 Z" fill="url(#subArrowGrad)" />
                  <path d="M 30 8 L 54 15 L 30 22 L 40 15 Z" fill="#FFFFFF" opacity="0.9" />
                </svg>
              </span>
            </span>
          </p>
        </div>

        {/* Quick presets */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6">
          <span className="text-xs text-[#71717A] uppercase tracking-wider font-semibold">Presets:</span>
          <button
            ref={btn20Ref}
            type="button"
            onClick={() => applySliderPercent(20)}
            className="px-3 py-1 rounded text-xs transition-colors cursor-pointer bg-[#181818] text-[#A1A1AA] hover:text-white"
          >
            20% (Mainly MIPZORA)
          </button>
          <button
            ref={btn50Ref}
            type="button"
            onClick={() => applySliderPercent(50)}
            className="px-3 py-1 rounded text-xs transition-colors cursor-pointer bg-[#B8860B] text-black font-bold"
          >
            50% Split
          </button>
          <button
            ref={btn80Ref}
            type="button"
            onClick={() => applySliderPercent(80)}
            className="px-3 py-1 rounded text-xs transition-colors cursor-pointer bg-[#181818] text-[#A1A1AA] hover:text-white"
          >
            80% (Mainly Generic)
          </button>
        </div>

        {/* Main Slider Container */}
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          style={{ '--slider-pos': '50%' } as React.CSSProperties}
          className="relative w-full min-h-[268px] aspect-[4/3] md:aspect-[16/9] rounded-2xl overflow-hidden select-none border-2 border-[#B8860B]/40 shadow-[0_15px_50px_rgba(0,0,0,0.8)] cursor-ew-resize group"
        >
          {/* Right Layer (After: Live HTML/SVG MIPZORA AI Operational Dashboard) */}
          <div
            className="absolute inset-0 w-full h-full bg-[#070709] overflow-hidden flex items-center justify-center"
            style={{
              clipPath: 'inset(0 0 0 var(--slider-pos, 50%))',
              willChange: 'clip-path',
              transform: 'translateZ(0)',
            }}
          >
            <div
              className="w-[1120px] h-[630px] shrink-0 pt-3 px-4 pb-16 flex items-center justify-center select-none pointer-events-none"
              style={{
                transform: 'scale(var(--dash-scale, 1)) translateZ(0)',
                transformOrigin: 'center center',
                willChange: 'transform',
                background: 'radial-gradient(circle at 12% 10%, rgba(232,185,35,0.09), transparent 42%), radial-gradient(circle at 88% 82%, rgba(0,240,255,0.06), transparent 44%), #070709',
              }}
            >
              {/* Main Dashboard Frame */}
              <div className="w-full rounded-2xl bg-[#0B0C10] border border-[#E8B923]/35 p-3 flex gap-3 shadow-[0_14px_40px_rgba(0,0,0,0.85)] overflow-hidden">
                {/* Left Sidebar */}
                <aside className="w-[154px] shrink-0 rounded-xl bg-[#0E0F14] border border-white/[0.07] p-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 pb-3 mb-2.5 border-b border-white/[0.06]">
                      <div className="w-8 h-8 rounded-lg bg-[#1A160B] border border-[#E8B923]/55 flex items-center justify-center text-[#E8B923] font-black text-sm">
                        M
                      </div>
                      <div className="leading-tight">
                        <div className="text-[11px] font-extrabold tracking-wider text-white">MIPZORA</div>
                        <div className="text-[9px] tracking-[0.14em] text-[#E8B923]/80 uppercase">AI Agency</div>
                      </div>
                    </div>

                    <nav className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#B8860B]/15 border border-[#E8B923]/35 text-[11px] font-semibold text-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E8B923]"></span>
                        <span>Dashboard</span>
                      </div>
                      {['Projects', 'Clients', 'Analytics', 'Solutions', 'Account'].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11px] text-[#8E93A2]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </nav>
                  </div>

                  <div className="rounded-lg bg-[#111216] border border-white/[0.06] px-2.5 py-2">
                    <div className="text-[9px] uppercase tracking-wider text-[#71717A]">Engine Status</div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[10px] font-semibold text-[#E8B923]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse"></span>
                      <span>Autonomous Live</span>
                    </div>
                  </div>
                </aside>

                {/* Main 3-Row Dashboard Workspace */}
                <div className="flex-1 min-w-0 flex flex-col gap-2.5">
                  {/* Compact Top Header */}
                  <div className="flex items-center justify-between pr-44 shrink-0">
                    <div>
                      <div className="text-[10px] text-[#9CA3AF]">
                        GLOBAL SOLUTIONS INC. — <span className="text-[#E8B923] font-medium">Powered by MIPZORA AI Agency</span>
                      </div>
                      <h3 className="text-[15px] font-extrabold tracking-wide text-white leading-tight">
                        AI OPERATIONAL DASHBOARD
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative w-7 h-7 rounded-full bg-[#13151C] border border-white/10 flex items-center justify-center text-[#A1A1AA] text-[11px]">
                        <i className="fa-regular fa-bell"></i>
                        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#E8B923] text-black text-[8px] font-bold flex items-center justify-center">
                          1
                        </span>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-[#1B160B] border border-[#E8B923]/60 flex items-center justify-center text-[#E8B923] text-[11px]">
                        <i className="fa-regular fa-user"></i>
                      </div>
                    </div>
                  </div>

                  {/* Row 1: Top KPI Row */}
                  <div className="grid grid-cols-12 gap-2.5 shrink-0">
                    <div className="col-span-3 rounded-xl bg-[#111216] border border-white/[0.08] p-2.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[10px] text-[#9CA3AF]">
                        <span>Active AI Projects</span>
                        <span>›</span>
                      </div>
                      <div className="text-[22px] font-extrabold text-white leading-none mt-1.5">6</div>
                    </div>

                    <div className="col-span-4 rounded-xl bg-[#111216] border border-white/[0.08] p-2.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-[#9CA3AF]">Real-time Node Activity</span>
                        <span className="px-2 py-0.5 rounded bg-[#1A1C24] border border-white/10 text-[9px] text-[#D4D4D8]">
                          Live Graph
                        </span>
                      </div>
                      <div className="flex items-end justify-between gap-2 mt-1">
                        <svg className="w-[64%] h-[32px] overflow-visible" viewBox="0 0 180 40" fill="none">
                          <defs>
                            <linearGradient id="kpiWaveBlueReact" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#00F0FF" />
                              <stop offset="55%" stopColor="#E8B923" />
                              <stop offset="100%" stopColor="#00F0FF" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M 2 32 C 18 10, 32 10, 48 26 C 64 38, 76 14, 94 14 C 110 14, 122 34, 138 22 C 152 10, 164 12, 178 18"
                            stroke="rgba(255,255,255,0.14)"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M 2 24 C 16 34, 34 12, 50 16 C 66 20, 80 34, 98 20 C 114 8, 128 10, 144 26 C 158 34, 168 18, 178 14"
                            stroke="url(#kpiWaveBlueReact)"
                            strokeWidth="2"
                            className="neural-pulse-stream"
                          />
                          <circle cx="48" cy="16" r="2.6" fill="#00F0FF" className="neural-node pulse-delay-1" />
                          <circle cx="98" cy="20" r="2.6" fill="#FFD700" className="neural-node pulse-delay-2" />
                          <circle cx="144" cy="26" r="2.6" fill="#C084FC" className="neural-node pulse-delay-3" />
                          <circle cx="176" cy="14" r="3" fill="#00F0FF" className="neural-node pulse-delay-4" />
                        </svg>
                        <div className="text-right leading-tight">
                          <div className="text-[14px] font-extrabold text-white">98.2%</div>
                          <div className="text-[9px] text-[#9CA3AF]">Accuracy</div>
                        </div>
                      </div>
                    </div>

                    <div className="col-span-3 rounded-xl bg-[#111216] border border-white/[0.08] p-2.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[10px] text-[#9CA3AF]">
                        <span>Total AI Workloads</span>
                        <span>›</span>
                      </div>
                      <div className="flex items-baseline gap-1.5 mt-1.5">
                        <span className="text-[21px] font-extrabold text-white leading-none">3.1M</span>
                        <span className="text-[10px] text-[#9CA3AF]">Ops/sec</span>
                      </div>
                    </div>

                    <div className="col-span-2 rounded-xl bg-[#111216] border border-white/[0.08] p-2.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between text-[10px] text-[#9CA3AF]">
                        <span>Active Models</span>
                        <span>›</span>
                      </div>
                      <div className="text-[22px] font-extrabold text-white leading-none mt-1.5">14</div>
                    </div>
                  </div>

                  {/* Row 2: Middle 3-Card Row */}
                  <div className="grid grid-cols-12 gap-2.5 shrink-0">
                    {/* Card 1: PROJECT OVERVIEW */}
                    <div className="col-span-4 rounded-xl bg-[#111216] border border-white/[0.08] p-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-white">PROJECT OVERVIEW</span>
                        <span className="px-2 py-0.5 rounded bg-[#181A20] border border-white/10 text-[9px] text-[#D4D4D8]">
                          Progress ▾
                        </span>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <div className="rounded-lg bg-[#16181F] border border-white/[0.05] px-2.5 py-1.5">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-white font-medium">Project Titan</span>
                            <span className="text-[#4ADE80] text-[9px]">Active ›</span>
                          </div>
                          <div className="mt-1 flex items-center justify-between gap-2">
                            <div className="h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                              <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#38BDF8] to-[#00F0FF]"></div>
                            </div>
                            <span className="text-[9px] text-[#9CA3AF]">Team: 12</span>
                          </div>
                        </div>

                        <div className="rounded-lg bg-[#16181F] border border-white/[0.05] px-2.5 py-1.5">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-white font-medium">Apollo</span>
                            <span className="text-[#E8B923] text-[9px]">Optimal ›</span>
                          </div>
                          <div className="mt-1 flex items-center justify-between gap-2">
                            <div className="h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                              <div className="h-full w-[66%] rounded-full bg-gradient-to-r from-[#B8860B] to-[#FFD700]"></div>
                            </div>
                            <span className="text-[9px] text-[#9CA3AF]">Team: 11</span>
                          </div>
                        </div>

                        <div className="rounded-lg bg-[#16181F] border border-white/[0.05] px-2.5 py-1.5">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-white font-medium">Quantum</span>
                            <span className="text-[#C084FC] text-[9px]">Scaling ›</span>
                          </div>
                          <div className="mt-1 flex items-center justify-between gap-2">
                            <div className="h-1.5 flex-1 rounded-full bg-white/10 overflow-hidden">
                              <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#C084FC] to-[#38BDF8]"></div>
                            </div>
                            <span className="text-[9px] text-[#9CA3AF]">Team: 14</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-1.5 flex items-center justify-center gap-1">
                        <span className="w-3 h-1 rounded-full bg-[#E8B923]"></span>
                        <span className="w-1 h-1 rounded-full bg-white/25"></span>
                        <span className="w-1 h-1 rounded-full bg-white/25"></span>
                      </div>
                    </div>

                    {/* Card 2: NEURAL NETWORK STATUS (~20% tighter canvas height) */}
                    <div className="col-span-4 rounded-xl bg-[#111216] border border-white/[0.08] p-3 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-white">NEURAL NETWORK STATUS</span>
                          <span className="text-[10px] text-[#71717A]">•••</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded-full bg-[#B8860B]/20 border border-[#E8B923]/45 text-[9px] text-[#E8B923] font-medium">
                            Node Performance
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#181A20] border border-white/10 text-[9px] text-[#9CA3AF]">
                            Query Volume
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#181A20] border border-white/10 text-[9px] text-[#9CA3AF]">
                            Latency
                          </span>
                        </div>
                      </div>

                      <div className="h-[98px] w-full flex items-center justify-center mt-1">
                        <svg className="w-full h-full overflow-visible" viewBox="0 0 280 128">
                          <defs>
                            <radialGradient id="nnHaloBlue" cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.85" />
                              <stop offset="45%" stopColor="#00F0FF" stopOpacity="0.28" />
                              <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
                            </radialGradient>
                            <radialGradient id="nnHaloGold" cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor="#FFD700" stopOpacity="0.85" />
                              <stop offset="45%" stopColor="#FFD700" stopOpacity="0.28" />
                              <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
                            </radialGradient>
                            <radialGradient id="nnHaloPurple" cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor="#C084FC" stopOpacity="0.85" />
                              <stop offset="45%" stopColor="#C084FC" stopOpacity="0.28" />
                              <stop offset="100%" stopColor="#C084FC" stopOpacity="0" />
                            </radialGradient>
                          </defs>
                          <g opacity="0.9">
                            <line x1="25" y1="64" x2="76" y2="64" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
                            <line x1="25" y1="64" x2="76" y2="64" stroke="#00F0FF" strokeWidth="1.8" className="neural-pulse-line pulse-delay-1" />

                            <line x1="76" y1="64" x2="144" y2="20" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                            <line x1="76" y1="64" x2="144" y2="20" stroke="#FFD700" strokeWidth="1.5" className="neural-pulse-line pulse-delay-2" />
                            <line x1="76" y1="64" x2="144" y2="49" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                            <line x1="76" y1="64" x2="144" y2="49" stroke="#FFD700" strokeWidth="1.5" className="neural-pulse-line pulse-delay-1" />
                            <line x1="76" y1="64" x2="144" y2="79" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                            <line x1="76" y1="64" x2="144" y2="79" stroke="#FFD700" strokeWidth="1.5" className="neural-pulse-line pulse-delay-3" />
                            <line x1="76" y1="64" x2="144" y2="108" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                            <line x1="76" y1="64" x2="144" y2="108" stroke="#FFD700" strokeWidth="1.5" className="neural-pulse-line pulse-delay-4" />

                            <line x1="144" y1="20" x2="210" y2="33" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                            <line x1="144" y1="20" x2="210" y2="33" stroke="#00F0FF" strokeWidth="1.5" className="neural-pulse-line pulse-delay-2" />
                            <line x1="144" y1="49" x2="210" y2="64" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                            <line x1="144" y1="49" x2="210" y2="64" stroke="#00F0FF" strokeWidth="1.5" className="neural-pulse-line pulse-delay-4" />
                            <line x1="144" y1="79" x2="210" y2="64" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                            <line x1="144" y1="79" x2="210" y2="95" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                            <line x1="144" y1="79" x2="210" y2="95" stroke="#C084FC" strokeWidth="1.5" className="neural-pulse-line pulse-delay-1" />
                            <line x1="144" y1="108" x2="210" y2="95" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

                            <line x1="210" y1="33" x2="255" y2="64" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                            <line x1="210" y1="33" x2="255" y2="64" stroke="#FFD700" strokeWidth="1.5" className="neural-pulse-line pulse-delay-2" />
                            <line x1="210" y1="64" x2="255" y2="64" stroke="#00F0FF" strokeWidth="1.5" className="neural-pulse-line pulse-delay-1" />
                            <line x1="210" y1="95" x2="255" y2="64" stroke="#C084FC" strokeWidth="1.5" className="neural-pulse-line pulse-delay-3" />
                          </g>
                          <circle cx="25" cy="64" r="12" fill="url(#nnHaloBlue)" className="neural-node-halo pulse-delay-1" />
                          <circle cx="25" cy="64" r="4.5" fill="#00F0FF" className="neural-node pulse-delay-1" />
                          <circle cx="76" cy="64" r="14" fill="url(#nnHaloGold)" className="neural-node-halo pulse-delay-2" />
                          <circle cx="76" cy="64" r="5.5" fill="#FFD700" className="neural-node pulse-delay-2" />
                          <circle cx="144" cy="20" r="10" fill="url(#nnHaloBlue)" className="neural-node-halo pulse-delay-3" />
                          <circle cx="144" cy="20" r="4" fill="#00D8FF" className="neural-node pulse-delay-3" />
                          <circle cx="144" cy="49" r="11" fill="url(#nnHaloBlue)" className="neural-node-halo pulse-delay-1" />
                          <circle cx="144" cy="49" r="4.5" fill="#38BDF8" className="neural-node pulse-delay-1" />
                          <circle cx="144" cy="79" r="11" fill="url(#nnHaloBlue)" className="neural-node-halo pulse-delay-4" />
                          <circle cx="144" cy="79" r="4.5" fill="#06B6D4" className="neural-node pulse-delay-4" />
                          <circle cx="144" cy="108" r="10" fill="url(#nnHaloBlue)" className="neural-node-halo pulse-delay-2" />
                          <circle cx="144" cy="108" r="4" fill="#0284C7" className="neural-node pulse-delay-2" />
                          <circle cx="210" cy="33" r="11" fill="url(#nnHaloGold)" className="neural-node-halo pulse-delay-2" />
                          <circle cx="210" cy="33" r="4.5" fill="#F59E0B" className="neural-node pulse-delay-2" />
                          <circle cx="210" cy="64" r="11" fill="url(#nnHaloBlue)" className="neural-node-halo pulse-delay-3" />
                          <circle cx="210" cy="64" r="4.5" fill="#38BDF8" className="neural-node pulse-delay-3" />
                          <circle cx="210" cy="95" r="12" fill="url(#nnHaloPurple)" className="neural-node-halo pulse-delay-1" />
                          <circle cx="210" cy="95" r="4.8" fill="#C084FC" className="neural-node pulse-delay-1" />
                          <circle cx="255" cy="64" r="14" fill="url(#nnHaloPurple)" className="neural-node-halo pulse-delay-4" />
                          <circle cx="255" cy="64" r="5.5" fill="#D946EF" className="neural-node pulse-delay-4" />
                        </svg>
                      </div>
                    </div>

                    {/* Card 3: CLIENT INSIGHTS */}
                    <div className="col-span-4 rounded-xl bg-[#111216] border border-white/[0.08] p-3 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-white">CLIENT INSIGHTS</span>
                          <span className="text-[10px] text-[#71717A]">•••</span>
                        </div>
                        <div className="text-[9px] text-[#9CA3AF] mt-0.5">Key metrics, recent achievements</div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 my-1.5">
                        <div className="rounded-lg bg-[#16181F] border border-white/[0.06] px-2.5 py-2">
                          <div className="text-[9px] text-[#9CA3AF]">Pipeline Value</div>
                          <div className="text-[15px] font-extrabold text-white mt-0.5">$3.8M</div>
                        </div>
                        <div className="rounded-lg bg-[#16181F] border border-white/[0.06] px-2.5 py-2">
                          <div className="text-[9px] text-[#9CA3AF]">Recent Trade</div>
                          <div className="text-[15px] font-extrabold text-white mt-0.5">
                            417 <span className="text-[9px] font-normal text-[#9CA3AF]">deals</span>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-lg bg-[#16181F] border border-white/[0.06] px-2.5 py-2">
                        <div className="flex items-center justify-between text-[9px] text-white mb-1">
                          <span>Recent Insights</span>
                          <span className="text-[#E8B923]">›</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full w-[76%] rounded-full bg-gradient-to-r from-[#B8860B] to-[#FFD700]"></div>
                        </div>
                        <div className="mt-1.5 flex items-center justify-between text-[9px] text-[#9CA3AF]">
                          <span>Target: $1.9M</span>
                          <span className="text-[#E8B923]">YTD Active</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Bottom Row (compressed padding & chart heights on REVENUE METRICS & AI AGENT ACTIVITY only) */}
                  <div className="grid grid-cols-12 gap-2.5 shrink-0">
                    {/* Card 1: REVENUE METRICS */}
                    <div className="col-span-5 rounded-xl bg-[#111216] border border-[#E8B923]/25 p-2.5 flex flex-col justify-between">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-white">REVENUE METRICS</div>
                          <div className="text-[9px] text-[#9CA3AF]">Line graph, growth trajectory</div>
                        </div>
                        <span className="text-[10px] text-[#71717A]">•••</span>
                      </div>

                      <div className="flex items-center gap-2.5 mt-1">
                        <div className="flex-1 h-[76px] flex items-center">
                          <svg className="w-full h-full overflow-visible" viewBox="0 0 250 96">
                            <defs>
                              <radialGradient id="revHaloGoldR" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="#FFD700" stopOpacity="0.95" />
                                <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
                              </radialGradient>
                              <radialGradient id="revHaloBlueR" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.95" />
                                <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
                              </radialGradient>
                            </defs>
                            <text x="0" y="16" fill="#71717A" fontSize="8">$1.9M</text>
                            <text x="0" y="42" fill="#71717A" fontSize="8">$1.4M</text>
                            <text x="0" y="68" fill="#71717A" fontSize="8">$1.3M</text>
                            <text x="14" y="88" fill="#71717A" fontSize="8">0</text>
                            <line x1="34" y1="14" x2="244" y2="14" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                            <line x1="34" y1="40" x2="244" y2="40" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                            <line x1="34" y1="66" x2="244" y2="66" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                            <line x1="34" y1="86" x2="244" y2="86" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

                            <path
                              d="M 36 84 C 66 74, 88 62, 114 60 C 138 58, 152 46, 174 44 C 194 42, 212 24, 236 16"
                              fill="none"
                              stroke="rgba(255,215,0,0.35)"
                              strokeWidth="1.6"
                            />
                            <path
                              d="M 36 84 C 66 74, 88 62, 114 60 C 138 58, 152 46, 174 44 C 194 42, 212 24, 236 16"
                              fill="none"
                              stroke="#FFD700"
                              strokeWidth="2.2"
                              className="neural-pulse-stream pulse-delay-1"
                            />
                            <path
                              d="M 36 74 C 64 66, 86 54, 112 50 C 136 46, 154 52, 176 48 C 198 44, 216 36, 236 30"
                              fill="none"
                              stroke="rgba(0,240,255,0.35)"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M 36 74 C 64 66, 86 54, 112 50 C 136 46, 154 52, 176 48 C 198 44, 216 36, 236 30"
                              fill="none"
                              stroke="#00F0FF"
                              strokeWidth="2"
                              className="neural-pulse-stream pulse-delay-2"
                            />

                            <circle cx="236" cy="16" r="9" fill="url(#revHaloGoldR)" className="neural-node-halo pulse-delay-4" />
                            <circle cx="236" cy="16" r="3.2" fill="#FFD700" className="neural-node pulse-delay-4" />
                            <circle cx="236" cy="30" r="8" fill="url(#revHaloBlueR)" className="neural-node-halo pulse-delay-2" />
                            <circle cx="236" cy="30" r="2.8" fill="#00F0FF" className="neural-node pulse-delay-2" />
                          </svg>
                        </div>

                        <div className="shrink-0 pl-2.5 border-l border-white/[0.06] flex flex-col justify-center">
                          <div className="text-[9px] uppercase tracking-wider text-[#9CA3AF]">YTD</div>
                          <div className="text-[19px] font-extrabold text-white leading-tight mt-0.5">$1.4M</div>
                          <div className="text-[9px] text-[#E8B923] mt-0.5">Target: $1.9M</div>
                        </div>
                      </div>
                    </div>

                    {/* Card 2: AI AGENT ACTIVITY */}
                    <div className="col-span-7 rounded-xl bg-[#111216] border border-[#E8B923]/25 p-2.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-white">AI AGENT ACTIVITY</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#181A20] border border-white/10 text-[9px] text-[#D4D4D8]">
                          Gantt chart view ▾
                        </span>
                      </div>

                      <div className="relative mt-[3px] flex flex-col justify-between">
                        {/* Month columns header */}
                        <div className="grid grid-cols-12 text-[9px] text-[#71717A] pb-0.5 border-b border-white/[0.06]">
                          <div className="col-span-3">Workflow</div>
                          <div className="col-span-2 text-center">Jan</div>
                          <div className="col-span-2 text-center">Feb</div>
                          <div className="col-span-2 text-center text-[#E8B923] font-semibold">Mar</div>
                          <div className="col-span-3 text-center">Apr</div>
                        </div>

                        {/* Vertical Mar Gold Meridian */}
                        <div
                          className="absolute top-[18px] bottom-0 left-[66.5%] w-[1.5px] bg-[#E8B923]/55 pointer-events-none"
                          aria-hidden="true"
                        />

                        {/* Compact 5-row Gantt Bars */}
                        <div className="flex flex-col justify-between gap-[3px] pt-[3px] text-[9.5px] text-[#D4D4D8]">
                          <div className="grid grid-cols-12 items-center h-[14px]">
                            <span className="col-span-3 text-[#A1A1AA]">Project 1</span>
                            <div className="col-span-9 relative h-[9px] flex items-center">
                              <div className="ml-[8%] w-[26%] h-[7px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#FFD700]"></div>
                            </div>
                          </div>
                          <div className="grid grid-cols-12 items-center h-[14px]">
                            <span className="col-span-3 text-[#A1A1AA]">Agent 2</span>
                            <div className="col-span-9 relative h-[9px] flex items-center">
                              <div className="ml-[30%] w-[19%] h-[7px] rounded-full bg-gradient-to-r from-[#38BDF8] to-[#00F0FF]"></div>
                            </div>
                          </div>
                          <div className="grid grid-cols-12 items-center h-[14px]">
                            <span className="col-span-3 text-[#A1A1AA]">Project 3</span>
                            <div className="col-span-9 relative h-[9px] flex items-center">
                              <div className="ml-[45%] w-[26%] h-[7px] rounded-full bg-gradient-to-r from-[#06B6D4] to-[#38BDF8]"></div>
                            </div>
                          </div>
                          <div className="grid grid-cols-12 items-center h-[14px]">
                            <span className="col-span-3 text-[#A1A1AA]">Agent 4</span>
                            <div className="col-span-9 relative h-[9px] flex items-center">
                              <div className="ml-[64%] w-[20%] h-[7px] rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#C084FC]"></div>
                            </div>
                          </div>
                          <div className="grid grid-cols-12 items-center h-[14px]">
                            <span className="col-span-3 text-[#A1A1AA]">Agent 5</span>
                            <div className="col-span-9 relative h-[9px] flex items-center">
                              <div className="ml-[76%] w-[21%] h-[7px] rounded-full bg-gradient-to-r from-[#B8860B] to-[#FFD700]"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Right Label */}
            <div className="absolute top-2.5 right-2.5 md:top-4 md:right-4 z-10 px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-lg bg-[#111111]/95 border border-[#B8860B]/60 text-[10px] md:text-xs font-bold text-[#E8B923] shadow-lg flex items-center gap-1.5 md:gap-2 whitespace-nowrap">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#E8B923] animate-pulse shrink-0"></span>
              <span>
                AFTER: MIPZORA AI<span className="hidden md:inline"> Platform</span>
              </span>
            </div>
            {/* Bottom Right Metrics */}
            <div className="absolute bottom-2.5 right-2.5 md:bottom-4 md:right-4 z-10 max-w-[calc(50%-14px)] md:max-w-none flex flex-wrap items-center justify-end gap-x-1.5 gap-y-0.5 md:gap-2.5 px-2 py-1 md:px-3.5 md:py-1.5 rounded-lg bg-[#111111]/95 border border-[#B8860B]/35 text-[9.5px] md:text-[11px] leading-tight text-[#D4AF37]">
              <span className="whitespace-nowrap">⚡ Load: 0.48s</span>
              <span className="text-[#B8860B]/60">•</span>
              <span className="whitespace-nowrap">Conv: 5.8%</span>
              <span className="text-[#B8860B]/60">•</span>
              <span className="whitespace-nowrap">Voice AI</span>
            </div>
          </div>

          {/* Left Layer (Before: Self-Contained Pure CSS/HTML Legacy Light-Mode Wireframe) */}
          <div
            className="absolute inset-0 w-full h-full bg-[#E5E7EB] overflow-hidden flex items-center justify-center pointer-events-none"
            style={{
              clipPath: 'inset(0 calc(100% - var(--slider-pos, 50%)) 0 0)',
              willChange: 'clip-path',
              transform: 'translateZ(0)',
            }}
          >
            {/* Scaled Legacy Light-Mode Browser Wireframe */}
            <div
              className="w-[1120px] h-[630px] shrink-0 pt-3 px-4 pb-16 flex items-center justify-center select-none pointer-events-none bg-[#E5E7EB]"
              style={{
                transform: 'scale(var(--dash-scale, 1)) translateZ(0)',
                transformOrigin: 'center center',
                willChange: 'transform',
              }}
            >
              <div className="w-full h-full rounded-lg bg-white border border-[#CBD5E1] shadow-md overflow-hidden flex flex-col text-[#1E293B] font-sans">
                {/* Legacy Browser Bar */}
                <div className="h-9 bg-[#F1F5F9] border-b border-[#CBD5E1] px-4 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]"></span>
                  </div>
                  <div className="w-[52%] h-5 rounded bg-white border border-[#CBD5E1] px-3 flex items-center justify-between text-[10px] text-[#64748B]">
                    <span>http://www.legacy-biz-template.com/index.html</span>
                    <span className="text-[#DC2626] font-semibold">Not Secure</span>
                  </div>
                  <div className="text-[10px] text-[#94A3B8]">14 scripts blocking...</div>
                </div>

                {/* Cluttered Legacy Navbar */}
                <div className="h-14 bg-[#F8FAFC] border-b border-[#E2E8F0] px-7 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded bg-[#94A3B8] text-white font-bold text-xs flex items-center justify-center">
                      CO
                    </div>
                    <div>
                      <div className="text-[14px] font-bold text-[#334155]">Generic Biz Corp.</div>
                      <div className="text-[9px] text-[#94A3B8]">Est. 2011 • Default Theme v2</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 text-[11px] font-medium text-[#475569]">
                    <span className="underline text-[#2563EB]">Home</span>
                    <span>About Us</span>
                    <span>Services</span>
                    <span>FAQ</span>
                    <span>Testimonials</span>
                    <span className="px-3 py-1.5 rounded bg-[#2563EB] text-white font-semibold">Contact Form</span>
                  </div>
                </div>

                {/* Rigid Legacy Hero Banner */}
                <div className="grid grid-cols-12 gap-6 px-8 py-6 bg-[#F3F4F6] border-b border-[#E5E7EB] items-center">
                  <div className="col-span-7 flex flex-col gap-3">
                    <div className="inline-flex w-fit px-2.5 py-0.5 bg-[#E2E8F0] text-[#475569] text-[10px] font-semibold uppercase tracking-wide">
                      Standard Brochure Template
                    </div>
                    <div className="text-[28px] font-bold leading-tight text-[#1E293B]">
                      Welcome to Our Business Website
                    </div>
                    <p className="text-[13px] leading-relaxed text-[#64748B] max-w-[92%]">
                      We offer reliable business services for local customers. Fill out our static inquiry form below and a representative will call back within 48 hours.
                    </p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="px-4 py-2 rounded bg-[#2563EB] text-white text-[12px] font-bold shadow-sm">
                        Submit Contact Form
                      </span>
                      <span className="px-4 py-2 rounded bg-white border border-[#CBD5E1] text-[#475569] text-[12px] font-semibold">
                        Download Brochure (PDF)
                      </span>
                    </div>
                  </div>

                  {/* Pure CSS Wireframe Placeholder Box (Zero img tags) */}
                  <div className="col-span-5 h-[196px] rounded border-2 border-dashed border-[#94A3B8] bg-[#E2E8F0] relative flex flex-col items-center justify-center gap-2 p-4">
                    <div className="w-12 h-10 rounded border-2 border-[#64748B] bg-[#F8FAFC] flex items-center justify-center relative overflow-hidden">
                      <div className="w-3 h-3 rounded-full bg-[#94A3B8] -translate-x-2 -translate-y-1"></div>
                      <div className="w-5 h-5 bg-[#64748B] rotate-45 translate-y-3"></div>
                    </div>
                    <div className="text-[11px] font-bold text-[#475569] uppercase tracking-wider">
                      Unoptimized Stock Banner
                    </div>
                    <div className="px-2.5 py-0.5 rounded bg-[#FEF2F2] border border-[#FECACA] text-[10px] font-semibold text-[#B91C1C]">
                      Slow Render • 4.8s Blocking
                    </div>
                  </div>
                </div>

                {/* Legacy 3-Column Cluttered Content Boxes */}
                <div className="flex-1 grid grid-cols-3 gap-5 px-8 py-5 bg-white">
                  <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-4 flex flex-col justify-between">
                    <div>
                      <div className="text-[12px] font-bold text-[#334155] mb-2">1. Passive Contact Form</div>
                      <div className="space-y-2">
                        <div className="h-5 rounded bg-white border border-[#CBD5E1] px-2 flex items-center text-[10px] text-[#94A3B8]">
                          Full Name...
                        </div>
                        <div className="h-5 rounded bg-white border border-[#CBD5E1] px-2 flex items-center text-[10px] text-[#94A3B8]">
                          Email Address...
                        </div>
                      </div>
                    </div>
                    <div className="text-[10px] text-[#DC2626] font-medium mt-2">
                      68% drop-off before submit
                    </div>
                  </div>

                  <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-4 flex flex-col justify-between">
                    <div>
                      <div className="text-[12px] font-bold text-[#334155] mb-2">2. Missed After-Hours Calls</div>
                      <div className="space-y-2 mt-2">
                        <div className="h-2.5 w-[88%] rounded bg-[#CBD5E1]"></div>
                        <div className="h-2.5 w-[72%] rounded bg-[#CBD5E1]"></div>
                        <div className="h-2.5 w-[60%] rounded bg-[#E2E8F0]"></div>
                      </div>
                    </div>
                    <div className="text-[10px] text-[#64748B] font-medium mt-2">
                      Voicemail only • Zero AI routing
                    </div>
                  </div>

                  <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-4 flex flex-col justify-between">
                    <div>
                      <div className="text-[12px] font-bold text-[#334155] mb-2">3. Outdated Mobile Layout</div>
                      <div className="space-y-2 mt-2">
                        <div className="h-2.5 w-[92%] rounded bg-[#CBD5E1]"></div>
                        <div className="h-2.5 w-[80%] rounded bg-[#CBD5E1]"></div>
                        <div className="h-2.5 w-[54%] rounded bg-[#E2E8F0]"></div>
                      </div>
                    </div>
                    <div className="text-[10px] text-[#64748B] font-medium mt-2">
                      Last updated 2019 • Low trust
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Left Label */}
            <div className="absolute top-2.5 left-2.5 md:top-4 md:left-4 z-10 px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-lg bg-[#111111]/95 border border-neutral-700 text-[10px] md:text-xs font-bold text-neutral-200 shadow-lg flex items-center gap-1.5 md:gap-2 whitespace-nowrap">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-red-400 shrink-0"></span>
              <span>
                BEFORE: Outdated<span className="hidden md:inline"> Business</span> Site
              </span>
            </div>
            {/* Bottom Left Metrics */}
            <div className="absolute bottom-2.5 left-2.5 md:bottom-4 md:left-4 z-10 max-w-[calc(50%-14px)] md:max-w-none flex flex-wrap items-center justify-start gap-x-1.5 gap-y-0.5 md:gap-2.5 px-2 py-1 md:px-3.5 md:py-1.5 rounded-lg bg-[#111111]/95 border border-neutral-700 text-[9.5px] md:text-[11px] leading-tight text-neutral-300">
              <span className="whitespace-nowrap">🐌 Load: 4.8s</span>
              <span className="text-neutral-600">•</span>
              <span className="whitespace-nowrap">Conv: 1.1%</span>
              <span className="text-neutral-600">•</span>
              <span className="whitespace-nowrap">No AI</span>
            </div>
          </div>

          {/* GPU-Composited Vertical Divider Line Track */}
          <div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              transform: 'translate3d(calc(var(--slider-pos, 50%) - 50%), 0, 0)',
              willChange: 'transform',
            }}
          >
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-[#FFF7D6] via-[#B8860B] to-[#FFF7D6] shadow-[0_0_15px_rgba(184,134,11,0.8)]">
              {/* Center Handle Button */}
              <div
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
                className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#141414] border-2 border-[#E8B923] shadow-[0_0_20px_rgba(184,134,11,0.6)] flex items-center justify-center text-[#E8B923] cursor-ew-resize hover:scale-110 active:scale-95 transition-transform"
              >
                <div className="flex items-center gap-1 text-[11px]">
                  <i className="fa-solid fa-chevron-left text-[10px]"></i>
                  <i className="fa-solid fa-chevron-right text-[10px]"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature comparison strip underneath */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="p-4 rounded-xl bg-[#141414]/60 border border-[#B8860B]/20 text-center">
            <p className="text-xs text-[#A1A1AA]">Visual Aesthetic</p>
            <p className="text-sm font-semibold text-white mt-1">Generic Stock Theme vs. Award-Winning Dark Luxury</p>
          </div>
          <div className="p-4 rounded-xl bg-[#141414]/60 border border-[#B8860B]/20 text-center">
            <p className="text-xs text-[#A1A1AA]">User Action Velocity</p>
            <p className="text-sm font-semibold text-white mt-1">Passive Form Submits vs. Instant Real-Time Voice Engagement</p>
          </div>
          <div className="p-4 rounded-xl bg-[#141414]/60 border border-[#B8860B]/20 text-center">
            <p className="text-xs text-[#A1A1AA]">Business Outcome</p>
            <p className="text-sm font-semibold text-[#E8B923] mt-1">+340% Higher Inbound Call-to-Close Ratio</p>
          </div>
        </div>
      </div>

      {/* Subtle Glowing Amber-Gold Top-Edge Border Light Overlay (Top Edge Only) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 20,
          boxSizing: 'border-box',
          borderTop: '1px solid rgba(245, 196, 81, 0.36)',
          boxShadow:
            'inset 0 1px 0 rgba(255, 215, 110, 0.16), inset 0 14px 20px -12px rgba(245, 158, 11, 0.34), inset 0 42px 52px -28px rgba(184, 134, 11, 0.22), inset 0 90px 88px -56px rgba(120, 72, 12, 0.14)',
          background:
            'linear-gradient(to bottom, rgba(245, 185, 66, 0.14) 0%, rgba(217, 138, 22, 0.08) 44px, rgba(184, 134, 11, 0.025) 110px, transparent 190px)',
        }}
      />
    </section>
  );
};
