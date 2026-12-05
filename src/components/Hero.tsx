import React, { useEffect, useRef, useState } from 'react';
import { HeroCanvas } from './HeroCanvas';

interface HeroProps {
  onOpenBooking?: () => void;
  onExploreDemos?: () => void;
  isEntered?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ isEntered = false }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const revealImgRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [bounds, setBounds] = useState({ width: 0, height: 0 });
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const syncViewport = () => setIsMobile(mq.matches);
    syncViewport();
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', syncViewport);
      return () => mq.removeEventListener('change', syncViewport);
    }
    window.addEventListener('resize', syncViewport);
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  // Update outer boundary dimensions for the border beam (desktop only)
  useEffect(() => {
    if (isMobile) return;
    const el = heroRef.current;
    if (!el) return;

    const updateBounds = () => {
      setBounds({
        width: el.clientWidth,
        height: el.clientHeight,
      });
    };

    updateBounds();
    const ro = new ResizeObserver(() => updateBounds());
    ro.observe(el);

    return () => ro.disconnect();
  }, [isMobile]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // Spotlight reveal on mousemove (desktop/tablet; skipped on mobile to keep touch smooth)
  const applySpotlight = (clientX: number, clientY: number) => {
    if (isMobile) return;
    const revealImg = revealImgRef.current;
    if (!revealImg) return;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      const el = revealImgRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const radius = window.innerWidth < 1024 ? 160 : 260;

      const maskValue = `radial-gradient(circle ${radius}px at ${x}px ${y}px, #fff 0%, transparent 100%)`;
      el.style.webkitMaskImage = maskValue;
      el.style.maskImage = maskValue;
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    applySpotlight(e.clientX, e.clientY);
  };

  const handlePointerLeave = () => {
    if (isMobile) return;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const revealImg = revealImgRef.current;
    if (!revealImg) return;
    const defaultMask = 'radial-gradient(circle 0px at -999px -999px, #fff, transparent)';
    revealImg.style.webkitMaskImage = defaultMask;
    revealImg.style.maskImage = defaultMask;
  };

  // Typing animation for "MIPZORA // INTELLIGENCE SYSTEMS" gated on isEntered === true
  const FULL_TEXT = 'MIPZORA // INTELLIGENCE SYSTEMS';
  const [charCount, setCharCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isMechActive, setIsMechActive] = useState(false);

  useEffect(() => {
    if (!isEntered) {
      setCharCount(0);
      setIsTyping(false);
      return;
    }
    setCharCount(0);
    setIsTyping(true);
  }, [isEntered]);

  useEffect(() => {
    if (!isEntered || !isTyping) return;

    if (charCount < FULL_TEXT.length) {
      const timer = setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, 70);
      return () => clearTimeout(timer);
    } else {
      setIsTyping(false);
    }
  }, [charCount, isTyping, isEntered]);

  // Re-trigger typing animation when visitor scrolls back into the Hero section (only after entered)
  useEffect(() => {
    if (!isEntered) return;
    const heroEl = heroRef.current;
    if (!heroEl) return;

    let hasLeft = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            hasLeft = true;
          } else if (entry.isIntersecting && hasLeft) {
            setCharCount(0);
            setIsTyping(true);
            hasLeft = false;
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(heroEl);

    return () => observer.disconnect();
  }, [isEntered]);

  const part1 = FULL_TEXT.slice(0, Math.min(charCount, 8));
  const part2 = charCount > 8 ? FULL_TEXT.slice(8, Math.min(charCount, 10)) : '';
  const part3 = charCount > 10 ? FULL_TEXT.slice(10, Math.min(charCount, FULL_TEXT.length)) : '';

  return (
    <main
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handlePointerLeave}
      className="hero relative z-[2] w-full max-w-full box-border m-0 h-auto min-h-[440px] pt-[64px] pb-[96px] flex flex-col justify-center md:block md:pt-0 md:pb-0 md:h-[100vh] md:h-[100dvh] overflow-hidden bg-[#0A0A0A] select-none"
    >
      {/* Background visual/character wrapper with single bottom fade mask */}
      <div
        className="hero-visual-mask absolute inset-0 z-[1] pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
        }}
      >
        {/* 1. Base Image Layer (.hero-base-img) */}
        <div
          className="hero-base-img absolute inset-0 z-[1] bg-cover bg-[position:center_20%] md:bg-center pointer-events-none"
          style={{
            backgroundImage:
              "url('https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260831_115955_2a9adb39-5e9b-4ced-96e2-6900eabe3de9.png&w=1920&q=85')",
          }}
        />

        {/* 2. Reveal Image Layer (desktop/tablet spotlight only) */}
        {!isMobile && (
          <div
            ref={revealImgRef}
            id="reveal-img"
            className="hero-reveal-img absolute inset-0 z-[2] bg-cover bg-center pointer-events-none"
            style={{
              backgroundImage:
                "url('https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260831_123709_183f0065-efb2-4bb2-a849-13aaa5af2f3f.png&w=1920&q=85')",
              maskImage: 'radial-gradient(circle 0px at -999px -999px, #fff, transparent)',
              WebkitMaskImage: 'radial-gradient(circle 0px at -999px -999px, #fff, transparent)',
            }}
          />
        )}

        {/* Subtle Atmospheric Vignette Overlays for Depth */}
        <div className="absolute inset-0 z-[4] bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-[#0A0A0A]/40 pointer-events-none" />
        <div className="absolute inset-0 z-[4] bg-gradient-to-r from-[#0A0A0A]/70 via-transparent to-[#0A0A0A]/40 pointer-events-none" />

        {/* Dead-Center Bullseye Glow Inside Innermost Circular Ear Joint Core */}
        <div
          className="robot-ear-mech-glow absolute pointer-events-none z-[7] -translate-x-1/2 -translate-y-1/2 w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] md:w-[20px] md:h-[20px] lg:w-[22px] lg:h-[22px] rounded-full flex items-center justify-center select-none"
          style={{
            opacity: isMechActive ? 1 : 0,
            transition: isMechActive ? 'opacity 0.2s ease-out' : 'opacity 0s',
          }}
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                'radial-gradient(circle at center, #FFFFFF 0%, #FFFFFF 25%, #FFF2A1 48%, #FFD700 70%, #B8860B 92%, rgba(184, 134, 11, 0.6) 100%)',
              boxShadow: '0 0 14px rgba(255, 215, 0, 0.9), 0 0 24px rgba(184, 134, 11, 0.55)',
            }}
          />
        </div>
      </div>

      {/* Hero Continuous Ambient Gold Particle Canvas */}
      <HeroCanvas />

      {/* Interactive Central Character Area */}
      <div
        className="character-interactive-zone absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[440px] md:w-[520px] lg:w-[600px] xl:w-[680px] h-[380px] sm:h-[620px] md:h-[720px] lg:h-[800px] xl:h-[860px] z-[6] pointer-events-auto cursor-crosshair flex flex-col items-center justify-start select-none"
        onPointerEnter={() => setIsMechActive(true)}
        onPointerLeave={() => setIsMechActive(false)}
        onTouchStart={() => setIsMechActive(true)}
        onTouchEnd={() => setIsMechActive(false)}
        onPointerMove={(e) => applySpotlight(e.clientX, e.clientY)}
      />

      {/* 3. Hero UI: Left-Aligned & Cleanly Scaled Headline with Typing Effect (.hero-ui) */}
      <div className="hero-ui relative md:absolute md:inset-0 z-[8] flex items-center justify-start pointer-events-none select-none text-left px-5 py-3 md:py-0 sm:px-12 md:px-16 lg:px-20 xl:px-24">
        <div className="w-full max-w-xl lg:max-w-2xl md:min-h-[180px] lg:min-h-[220px] flex items-center">
          <h1
            className="hero-headline text-[clamp(1.25rem,5.2vw,2.25rem)] md:text-5xl lg:text-6xl font-normal tracking-[0.04em] md:tracking-[0.03em] leading-[1.24] md:leading-[1.14] text-white max-w-full break-words"
            aria-label={FULL_TEXT}
          >
            <span className="inline-block md:inline text-[clamp(1.75rem,8vw,3rem)] md:text-[1em] tracking-[0.08em] md:tracking-[0.03em] text-white">
              {part1}
            </span>
            {part2 && <span className="text-[#E8B923]">{part2}</span>}
            {part3 && <span className="text-white">{part3}</span>}
            <span className="typing-cursor" aria-hidden="true">
              |
            </span>
          </h1>
        </div>
      </div>

      {/* 4. Neural Node & Live Radar Scan HUD Widget */}
      <div
        className="absolute bottom-[14px] right-[14px] sm:bottom-[36px] sm:right-[44px] z-[15] select-none pointer-events-auto"
        style={{
          background: isMobile ? 'rgba(10, 10, 10, 0.86)' : 'rgba(0, 0, 0, 0.25)',
          backdropFilter: isMobile ? 'none' : 'blur(10px)',
          WebkitBackdropFilter: isMobile ? 'none' : 'blur(10px)',
          border: '1px solid rgba(184, 134, 11, 0.35)',
          borderRadius: '12px',
          padding: isMobile ? '10px 12px' : '14px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: isMobile ? '10px' : '14px',
          boxShadow: isMobile ? 'none' : '0 4px 20px rgba(0, 0, 0, 0.4)',
        }}
      >
        {/* Circular Radar Graphic (32px mobile / 36px desktop) */}
        <div
          className={`relative ${
            isMobile ? 'w-[32px] h-[32px]' : 'w-[36px] h-[36px]'
          } rounded-full overflow-hidden flex items-center justify-center shrink-0 border border-[#B8860B]/40 bg-black/50`}
        >
          <div className="absolute w-[18px] h-[18px] rounded-full border border-[#B8860B]/30 pointer-events-none z-[1]" />
          <div className="absolute w-[9px] h-[9px] rounded-full border border-[#B8860B]/20 pointer-events-none z-[1]" />
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[#B8860B]/15 pointer-events-none z-[1]" />
          <div className="absolute inset-y-0 left-1/2 w-[1px] bg-[#B8860B]/15 pointer-events-none z-[1]" />

          <div
            className="absolute inset-0 rounded-full animate-radar-sweep pointer-events-none z-[2]"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(0, 255, 102, 0.45) 0deg, rgba(184, 134, 11, 0.25) 45deg, transparent 85deg, transparent 360deg)',
            }}
          />

          <div className="relative w-[5px] h-[5px] rounded-full bg-[#00FF66] z-[3] animate-radar-center-pulse shrink-0" />
        </div>

        {/* HUD Telemetry Text */}
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00FF66] shrink-0" />
            <span className="font-heading text-[10.5px] sm:text-[11px] font-medium tracking-[0.1em] text-white uppercase leading-tight">
              NODE // ONLINE
            </span>
          </div>
          <div className="text-[9.5px] sm:text-[10px] font-sans text-white/75 tracking-wider uppercase leading-tight mt-1 font-medium">
            LATENCY: &lt; 350ms <span className="text-[#B8860B] mx-0.5">|</span> SYS: OPTIMAL
          </div>
        </div>
      </div>

      {/* 5. Moving White Light Beam along Outer Hero Boundary (Desktop only) */}
      {!isMobile && bounds.width > 0 && bounds.height > 0 && (
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-[9] overflow-visible"
          width={bounds.width}
          height={bounds.height}
        >
          <rect
            x="1"
            y="1"
            width={Math.max(0, bounds.width - 2)}
            height={Math.max(0, bounds.height - 2)}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1000}
            className="animate-outer-border-beam"
          />
        </svg>
      )}

      {/* 6. Bottom Edge Gradient Mask / Seamless Fade into #0A0A0A */}
      <div
        aria-hidden="true"
        style={{
          pointerEvents: 'none',
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '120px',
          zIndex: 10,
          background:
            'linear-gradient(to bottom, rgba(10, 10, 10, 0) 0%, rgba(10, 10, 10, 0.72) 60%, #0A0A0A 100%)',
        }}
      />

      {/* 7. Subtle Amber-Gold Edge Border Overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 20,
          boxSizing: 'border-box',
          border: '1px solid rgba(245, 196, 81, 0.34)',
          boxShadow: isMobile
            ? 'inset 0 0 14px rgba(245, 158, 11, 0.2)'
            : 'inset 0 0 0 1px rgba(255, 215, 110, 0.14), inset 0 0 16px rgba(245, 158, 11, 0.24), inset 0 0 48px rgba(184, 134, 11, 0.16), inset 0 0 96px rgba(120, 72, 12, 0.10)',
        }}
      />
    </main>
  );
};