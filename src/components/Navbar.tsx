import React, { useState, useEffect, useRef, useCallback } from 'react';

interface NavbarProps {
  onOpenBooking: () => void;
}

const SECTIONS_TO_SPY = ['services', 'transformation', 'voice-demo', 'founder', 'pricing', 'contact'] as const;

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const headerRef = useRef<HTMLElement | null>(null);
  const clickLockSectionRef = useRef<string>('');
  const clickLockTimerRef = useRef<number | null>(null);

  const navLinks = [
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'transformation', label: 'Transformation', href: '#transformation' },
    { id: 'voice-demo', label: 'Voice Demo', href: '#voice-demo' },
    { id: 'founder', label: 'Founder', href: '#founder' },
    { id: 'pricing', label: 'Pricing', href: '#pricing' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  const clearClickLock = useCallback(() => {
    clickLockSectionRef.current = '';
    if (clickLockTimerRef.current !== null) {
      window.clearTimeout(clickLockTimerRef.current);
      clickLockTimerRef.current = null;
    }
  }, []);

  const updateActiveSection = useCallback(() => {
    setIsScrolled(window.scrollY > 20);

    if (clickLockSectionRef.current) {
      setActiveSection(clickLockSectionRef.current);
      return;
    }

    const navbarHeight = headerRef.current ? headerRef.current.getBoundingClientRect().height : 72;
    const triggerY = window.scrollY + navbarHeight + 140;
    const servicesEl = document.getElementById('services');

    if (servicesEl) {
      const servicesTop = servicesEl.getBoundingClientRect().top + window.scrollY;
      if (triggerY < servicesTop) {
        setActiveSection('');
        return;
      }
    }

    let currentSectionId = '';
    let bestSpanningTop = -Infinity;
    let passedSectionId = '';
    let bestPassedTop = -Infinity;

    for (let i = 0; i < SECTIONS_TO_SPY.length; i++) {
      const id = SECTIONS_TO_SPY[i];
      const sec = document.getElementById(id);
      if (!sec) continue;
      const rect = sec.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const bottom = rect.bottom + window.scrollY;

      if (top <= triggerY && bottom > triggerY) {
        if (top >= bestSpanningTop) {
          bestSpanningTop = top;
          currentSectionId = id;
        }
      } else if (top <= triggerY && top >= bestPassedTop) {
        bestPassedTop = top;
        passedSectionId = id;
      }
    }

    if (!currentSectionId && passedSectionId) {
      currentSectionId = passedSectionId;
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      const contactEl = document.getElementById('contact');
      if (contactEl && contactEl.getBoundingClientRect().top < window.innerHeight) {
        currentSectionId = 'contact';
      }
    }

    setActiveSection(currentSectionId);
  }, []);

  useEffect(() => {
    const handleManualInteract = () => {
      if (clickLockSectionRef.current) {
        clearClickLock();
        updateActiveSection();
      }
    };

    updateActiveSection();
    const mountTimer = window.setTimeout(updateActiveSection, 100);

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    window.addEventListener('wheel', handleManualInteract, { passive: true });
    window.addEventListener('touchstart', handleManualInteract, { passive: true });
    window.addEventListener('scrollend', handleManualInteract, { passive: true });

    return () => {
      window.clearTimeout(mountTimer);
      clearClickLock();
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
      window.removeEventListener('wheel', handleManualInteract);
      window.removeEventListener('touchstart', handleManualInteract);
      window.removeEventListener('scrollend', handleManualInteract);
    };
  }, [clearClickLock, updateActiveSection]);

  const handleNavClick = (id: string) => {
    clearClickLock();
    clickLockSectionRef.current = id;
    setActiveSection(id);
    clickLockTimerRef.current = window.setTimeout(() => {
      clearClickLock();
      updateActiveSection();
    }, 900);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 w-full max-w-full box-border z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0B0B]/60 backdrop-blur-md border-b border-[#B8860B]/20 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.6)]'
          : 'bg-transparent py-3 md:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Left: MIPZORA Logo emblem + "MIPZORA INTELLIGENCE" text */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group select-none shrink-0 whitespace-nowrap">
            {/* Golden Emblem */}
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E8B923]/20 via-[#B8860B]/30 to-[#141414] border border-[#B8860B]/70 flex items-center justify-center shadow-[0_0_15px_rgba(184,134,11,0.3)] transition-transform duration-300 group-hover:scale-105 shrink-0">
              <span className="font-heading font-black text-lg tracking-wider text-[#E8B923]">M</span>
            </div>
            {/* Text Brand */}
            <div className="flex flex-col text-left">
              <span className="font-heading font-bold text-base tracking-wider text-white leading-none">
                MIPZORA
              </span>
              <span className="text-[10px] tracking-[0.24em] font-semibold text-[#B8860B] uppercase leading-tight mt-0.5 font-sans">
                INTELLIGENCE
              </span>
            </div>
          </a>

          {/* Center: Interactive Glassmorphic Pill Buttons */}
          <nav className="hidden lg:flex items-center nav-pill-container">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleNavClick(link.id)}
                  className={`nav-pill-btn ${isActive ? 'active' : ''}`}
                >
                  {isActive && <span className="nav-status-dot" />}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: "BOOK STRATEGY CALL ->" outline CTA button */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenBooking}
              className="px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider text-white border border-[#B8860B]/60 hover:bg-[#B8860B] hover:text-black hover:shadow-[0_0_20px_rgba(184,134,11,0.35)] transition-all duration-300 whitespace-nowrap flex items-center gap-2 group cursor-pointer"
            >
              <span>BOOK STRATEGY CALL</span>
              <span className="text-[#E8B923] group-hover:text-black transition-transform duration-300 group-hover:translate-x-1 font-mono font-bold">
                -&gt;
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#A1A1AA] hover:text-white focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0F0F0F]/95 backdrop-blur-2xl border-b border-[#B8860B]/25 px-6 py-6 transition-all">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    handleNavClick(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`nav-pill-btn justify-between w-full ${isActive ? 'active' : ''}`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="nav-status-dot" />}
                </a>
              );
            })}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="mt-3 w-full py-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black text-center shadow-[0_0_20px_rgba(184,134,11,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>BOOK STRATEGY CALL</span>
              <span className="font-mono font-bold">-&gt;</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
