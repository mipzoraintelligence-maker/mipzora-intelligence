import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

type EntryPhase = 'auth' | 'welcome' | 'main';

interface AuthEntryGateProps {
  onComplete: (visitor?: { name?: string; email?: string }) => void;
}

interface WelcomeOverlayProps {
  enteredName: string;
  isMobile: boolean;
}

const WelcomeOverlay: React.FC<WelcomeOverlayProps> = ({ enteredName, isMobile }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const initialSeekDoneRef = useRef(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const safelyStartNearThree = (videoEl: HTMLVideoElement) => {
    if (isMobile) return;
    try {
      const dur = Number.isFinite(videoEl.duration) ? videoEl.duration : 0;
      const safeStart = Math.min(3, Math.max(0, dur - 0.5));
      if (!initialSeekDoneRef.current) {
        initialSeekDoneRef.current = true;
        if (safeStart > 0 && (videoEl.currentTime < safeStart || videoEl.currentTime >= 8)) {
          videoEl.currentTime = safeStart;
        }
      }
      videoEl.muted = true;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } catch {
      // Ignore seek/autoplay interruption in restricted environments
    }
  };

  useEffect(() => {
    if (isMobile) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (videoEl.readyState >= 1) {
      safelyStartNearThree(videoEl);
      const dur = Number.isFinite(videoEl.duration) ? videoEl.duration : 0;
      const safeStart = Math.min(3, Math.max(0, dur - 0.5));
      if (videoEl.readyState >= 2 && videoEl.currentTime >= safeStart) {
        setVideoReady(true);
      }
    } else {
      try {
        videoEl.muted = true;
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      } catch {
        // Defer seek until loadedmetadata/canplay fires
      }
    }
  }, [isMobile]);

  const subtitleText = enteredName.trim()
    ? `WELCOME, ${enteredName.trim().toUpperCase()}`
    : 'TO MIPZORA INTELLIGENCE';

  const totalDurationMs = isMobile ? 2200 : 3600;
  const exitDelayMs = totalDurationMs - 450;

  const overlayContent = (
    <div
      role="status"
      aria-live="polite"
      className="mipzora-welcome-overlay fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0A]"
      style={{
        position: 'fixed',
        inset: 0,
        height: '100dvh',
        zIndex: 9999,
        backgroundColor: '#0A0A0A',
        color: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        animation: `mipzoraScreenExit 450ms cubic-bezier(0.22, 1, 0.36, 1) ${exitDelayMs}ms forwards`,
      }}
    >
      <style>{`
        @keyframes mipzoraGlowPulse {
          0% {
            opacity: 0;
            transform: scale(0.75);
          }
          40% {
            opacity: 1;
            transform: scale(1.04);
          }
          100% {
            opacity: 0.75;
            transform: scale(1.1);
          }
        }

        @keyframes mipzoraBadgeIn {
          0% {
            opacity: 0;
            transform: scale(0.8) translate3d(0, 12px, 0);
          }
          100% {
            opacity: 1;
            transform: scale(1) translate3d(0, 0, 0);
          }
        }

        @keyframes mipzoraBeamExpand {
          0% {
            opacity: 0;
            transform: scaleX(0);
          }
          100% {
            opacity: 1;
            transform: scaleX(1);
          }
        }

        @keyframes mipzoraTextUp {
          0% {
            opacity: 0;
            transform: translate3d(0, 20px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes mipzoraScreenExit {
          0% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
          100% {
            opacity: 0;
            transform: translate3d(0, -18px, 0);
          }
        }
      `}</style>

      {/* Ambient Amber-Gold & Emerald Radial Glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 'min(78vw, 560px)',
          height: 'min(78vw, 560px)',
          borderRadius: '9999px',
          pointerEvents: 'none',
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.24) 0%, rgba(16, 185, 129, 0.12) 45%, rgba(10, 10, 10, 0) 72%)',
          animation: `mipzoraGlowPulse ${totalDurationMs}ms cubic-bezier(0.16, 1, 0.3, 1) 0ms forwards`,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 16px',
          maxWidth: '680px',
        }}
      >
        {/* Dark-Framed Crest (Video on Desktop, Instant Lightweight Crest on Mobile) */}
        <div
          style={{
            position: 'relative',
            width: isMobile ? '116px' : '148px',
            height: isMobile ? '82px' : '96px',
            borderRadius: '16px',
            marginBottom: '24px',
            overflow: 'hidden',
            backgroundColor: '#000000',
            border: '1px solid rgba(245, 158, 11, 0.45)',
            boxShadow: '0 0 28px rgba(245, 158, 11, 0.24)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0,
            animation: 'mipzoraBadgeIn 480ms cubic-bezier(0.16, 1, 0.3, 1) 0ms forwards',
          }}
        >
          {(isMobile || !videoReady || videoFailed) && (
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px',
                background:
                  'radial-gradient(circle at 50% 42%, rgba(245, 158, 11, 0.24) 0%, rgba(16, 185, 129, 0.12) 52%, #0A0A0A 100%)',
              }}
            >
              <span
                className="font-heading"
                style={{
                  fontWeight: 900,
                  fontSize: '28px',
                  lineHeight: 1,
                  background: 'linear-gradient(135deg, #FEF3C7 0%, #F59E0B 55%, #34D399 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                M
              </span>
              <span
                style={{
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                  fontSize: '8px',
                  fontWeight: 700,
                  letterSpacing: '0.28em',
                  paddingLeft: '0.28em',
                  color: 'rgba(253, 230, 138, 0.85)',
                }}
              >
                MIPZORA
              </span>
            </div>
          )}

          {!isMobile && (
            <video
              ref={videoRef}
              src="/assets/aistudio/From_Klickpin.com-_Try_Modern_Christmas_craft_ideas_that_feel_curated_elegant_and_easy_enough_to_recreate_this_weekend_for_your_next_Pinterest_sav_9b625b71.mp4"
              autoPlay
              muted
              playsInline
              loop={false}
              preload="metadata"
              onLoadedMetadata={(e) => {
                safelyStartNearThree(e.currentTarget);
              }}
              onLoadedData={(e) => {
                const v = e.currentTarget;
                safelyStartNearThree(v);
                if (!v.seeking && !videoFailed) setVideoReady(true);
              }}
              onCanPlay={(e) => {
                const v = e.currentTarget;
                safelyStartNearThree(v);
                if (!v.seeking && !videoFailed) setVideoReady(true);
              }}
              onSeeked={() => {
                if (!videoFailed) setVideoReady(true);
              }}
              onPlaying={(e) => {
                if (!e.currentTarget.seeking && !videoFailed) setVideoReady(true);
              }}
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (v.currentTime >= 8) {
                  v.currentTime = 3;
                  const p = v.play();
                  if (p && typeof p.catch === 'function') p.catch(() => {});
                }
              }}
              onEnded={(e) => {
                const v = e.currentTarget;
                const dur = Number.isFinite(v.duration) ? v.duration : 0;
                v.currentTime = Math.min(3, Math.max(0, dur - 0.5));
                const p = v.play();
                if (p && typeof p.catch === 'function') p.catch(() => {});
              }}
              onError={() => {
                setVideoFailed(true);
                setVideoReady(false);
              }}
              style={{
                position: 'relative',
                zIndex: 2,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center center',
                transform: 'scale(1.15)',
                display: videoFailed ? 'none' : 'block',
                opacity: videoReady && !videoFailed ? 1 : 0,
                transition: 'opacity 240ms ease',
              }}
            />
          )}
        </div>

        {/* Expanding Horizontal Amber-Gold & Emerald Light Beam */}
        <div
          aria-hidden="true"
          style={{
            width: 'min(84vw, 480px)',
            height: '2px',
            marginBottom: '22px',
            borderRadius: '9999px',
            background:
              'linear-gradient(90deg, transparent 0%, #FDE68A 22%, #F59E0B 50%, #34D399 78%, transparent 100%)',
            boxShadow: '0 0 18px rgba(245, 158, 11, 0.55)',
            opacity: 0,
            transformOrigin: 'center center',
            animation: 'mipzoraBeamExpand 550ms cubic-bezier(0.16, 1, 0.3, 1) 240ms forwards',
          }}
        />

        {/* Bold Tracked-Out Kinetic Typography */}
        <h2
          className="font-heading"
          style={{
            margin: 0,
            fontSize: 'clamp(28px, 7vw, 68px)',
            fontWeight: 900,
            letterSpacing: '0.24em',
            paddingLeft: '0.24em',
            lineHeight: 1.08,
            background: 'linear-gradient(90deg, #FEF3C7 0%, #F59E0B 52%, #34D399 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            opacity: 0,
            animation: 'mipzoraTextUp 500ms cubic-bezier(0.16, 1, 0.3, 1) 360ms forwards',
          }}
        >
          WELCOME
        </h2>

        <p
          style={{
            margin: '14px 0 0 0',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            fontSize: 'clamp(11px, 2vw, 15px)',
            fontWeight: 700,
            letterSpacing: '0.22em',
            color: '#E4E4E7',
            textTransform: 'uppercase',
            opacity: 0,
            animation: 'mipzoraTextUp 500ms cubic-bezier(0.16, 1, 0.3, 1) 480ms forwards',
          }}
        >
          {subtitleText}
        </p>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(overlayContent, document.body);
  }
  return overlayContent;
};

interface SavedGoogleAccount {
  name: string;
  email: string;
}

const GOOGLE_ACCOUNTS_STORAGE_KEY = 'mipzora_saved_google_accounts';

function formatDisplayNameFromEmail(email: string): string {
  const prefix = email.split('@')[0] || '';
  const cleaned = prefix.replace(/[._+-]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned) return 'Guest';
  return cleaned.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export const AuthEntryGate: React.FC<AuthEntryGateProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<EntryPhase>('auth');
  const [isSignUp, setIsSignUp] = useState(false);

  // Sign In state
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [showSignInPass, setShowSignInPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotNotice, setForgotNotice] = useState(false);
  const [signInEmailError, setSignInEmailError] = useState('');
  const [signInPasswordError, setSignInPasswordError] = useState('');

  // Create Account state
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [showSignUpPass, setShowSignUpPass] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [signUpNameError, setSignUpNameError] = useState('');
  const [signUpEmailError, setSignUpEmailError] = useState('');
  const [signUpPasswordError, setSignUpPasswordError] = useState('');
  const [termsError, setTermsError] = useState('');

  // Google Account Chooser Modal state
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [savedGoogleAccounts, setSavedGoogleAccounts] = useState<SavedGoogleAccount[]>([]);
  const [googleEmailInput, setGoogleEmailInput] = useState('');
  const [googleNameInput, setGoogleNameInput] = useState('');
  const [googleEmailError, setGoogleEmailError] = useState('');

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const [enteredName, setEnteredName] = useState('');
  const [visitorPayload, setVisitorPayload] = useState<{ name?: string; email?: string }>({});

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

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(GOOGLE_ACCOUNTS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (item): item is SavedGoogleAccount =>
              Boolean(item && typeof item.email === 'string' && typeof item.name === 'string')
          );
          setSavedGoogleAccounts(valid.slice(0, 3));
        }
      }
    } catch {
      // Ignore storage read errors in restricted environments
    }
  }, []);

  useEffect(() => {
    if (phase === 'main') return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'welcome') return;

    const welcomeTimeout = isMobile ? 2200 : 3600;
    const timer = window.setTimeout(() => {
      setPhase('main');
      onComplete(visitorPayload);
    }, welcomeTimeout);

    return () => window.clearTimeout(timer);
  }, [phase, onComplete, visitorPayload, isMobile]);

  if (phase === 'main') {
    return null;
  }

  const switchMode = (nextIsSignUp: boolean) => {
    if (phase !== 'auth' || isSignUp === nextIsSignUp) return;
    setIsSignUp(nextIsSignUp);
    setForgotNotice(false);
    setSignInEmailError('');
    setSignInPasswordError('');
    setSignUpNameError('');
    setSignUpEmailError('');
    setSignUpPasswordError('');
    setTermsError('');
  };

  const triggerWelcome = (nameOverride?: string, emailOverride?: string) => {
    if (phase !== 'auth') return;
    const resolvedName = (nameOverride !== undefined ? nameOverride : signUpName).trim();
    const resolvedEmail = (
      emailOverride !== undefined
        ? emailOverride
        : isSignUp
          ? signUpEmail
          : signInEmail
    ).trim();

    setEnteredName(resolvedName);
    setVisitorPayload({
      name: resolvedName || undefined,
      email: resolvedEmail || undefined,
    });
    setPhase('welcome');
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase !== 'auth') return;
    const trimmedEmail = signInEmail.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    const hasPassword = signInPassword.trim().length > 0;

    let blocked = false;
    if (!isValidEmail) {
      setSignInEmailError('Please enter a valid email address.');
      blocked = true;
    } else {
      setSignInEmailError('');
    }

    if (!hasPassword) {
      setSignInPasswordError('Please enter your password.');
      blocked = true;
    } else {
      setSignInPasswordError('');
    }

    if (blocked) return;
    triggerWelcome('', trimmedEmail);
  };

  const handleCreateAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase !== 'auth') return;
    const trimmedName = signUpName.trim();
    const trimmedEmail = signUpEmail.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    const isValidPassword = signUpPassword.trim().length >= 6;

    let blocked = false;
    if (trimmedName.length < 2) {
      setSignUpNameError('Please enter your full name.');
      blocked = true;
    } else {
      setSignUpNameError('');
    }

    if (!isValidEmail) {
      setSignUpEmailError('Please enter a valid email address.');
      blocked = true;
    } else {
      setSignUpEmailError('');
    }

    if (!isValidPassword) {
      setSignUpPasswordError('Password must be at least 6 characters.');
      blocked = true;
    } else {
      setSignUpPasswordError('');
    }

    if (!agreedToTerms) {
      setTermsError('Please agree to the Terms & Privacy Policy to continue.');
      blocked = true;
    } else {
      setTermsError('');
    }

    if (blocked) return;
    triggerWelcome(trimmedName, trimmedEmail);
  };

  const openGoogleChooser = () => {
    if (phase !== 'auth') return;
    setGoogleEmailError('');
    if (!googleEmailInput && signInEmail.trim()) {
      setGoogleEmailInput(signInEmail.trim());
    }
    setIsGoogleModalOpen(true);
  };

  const completeGoogleSignIn = (emailValue: string, nameValue?: string) => {
    const cleanEmail = emailValue.trim();
    const resolvedName = (nameValue || '').trim() || formatDisplayNameFromEmail(cleanEmail);

    const nextAccount: SavedGoogleAccount = {
      name: resolvedName,
      email: cleanEmail,
    };
    const updatedList = [
      nextAccount,
      ...savedGoogleAccounts.filter((acc) => acc.email.toLowerCase() !== cleanEmail.toLowerCase()),
    ].slice(0, 3);

    setSavedGoogleAccounts(updatedList);
    try {
      window.localStorage.setItem(GOOGLE_ACCOUNTS_STORAGE_KEY, JSON.stringify(updatedList));
    } catch {
      // Ignore storage write errors in restricted environments
    }

    setIsGoogleModalOpen(false);
    setGoogleEmailError('');
    triggerWelcome(resolvedName, cleanEmail);
  };

  const handleGoogleAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = googleEmailInput.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setGoogleEmailError('Enter a valid Google email address');
      return;
    }
    completeGoogleSignIn(cleanEmail, googleNameInput);
  };

  return (
    <>
      {phase === 'auth' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="MIPZORA Intelligence Entry Gate"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9998,
            backgroundColor: '#0A0A0A',
            color: '#FFFFFF',
            overflowY: 'auto',
            overflowX: 'hidden',
            WebkitOverflowScrolling: 'touch',
            colorScheme: 'dark',
          }}
        >
          <style>{`
            .mipzora-auth-input {
              width: 100%;
              padding: 10px 38px 10px 34px;
              border-radius: 12px;
              background-color: #141414;
              border: 1px solid rgba(255, 255, 255, 0.12);
              color: #FFFFFF;
              font-size: 13px;
              outline: none;
              box-sizing: border-box;
              transition: border-color 180ms ease;
            }
            .mipzora-auth-input:focus {
              border-color: rgba(245, 158, 11, 0.85);
            }
            .mipzora-auth-input.is-error {
              border-color: rgba(248, 113, 113, 0.85) !important;
              box-shadow: 0 0 0 2px rgba(248, 113, 113, 0.16);
            }
            .mipzora-field-error {
              margin: 4px 0 0 0;
              font-size: 11px;
              font-weight: 500;
              color: #FCA5A5;
              line-height: 1.3;
            }
            .mipzora-auth-input::placeholder {
              color: #71717A;
            }
            .mipzora-auth-input:-webkit-autofill,
            .mipzora-auth-input:-webkit-autofill:hover,
            .mipzora-auth-input:-webkit-autofill:focus,
            .mipzora-auth-input:-webkit-autofill:active {
              -webkit-box-shadow: 0 0 0 1000px #141414 inset !important;
              box-shadow: 0 0 0 1000px #141414 inset !important;
              -webkit-text-fill-color: #FFFFFF !important;
              caret-color: #FFFFFF !important;
              transition: background-color 5000s ease-in-out 0s;
            }
            .mipzora-split-grid {
              display: grid;
              grid-template-columns: 1fr;
            }
            @media (max-width: 767px) {
              .mipzora-auth-input {
                padding: 10px 36px 10px 34px;
                font-size: 16px;
              }
            }
            @media (min-width: 768px) {
              .mipzora-split-grid {
                grid-template-columns: 1fr 1fr;
                min-height: 580px;
              }
            }
          `}</style>

          <div
            style={{
              width: '100%',
              minHeight: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: isMobile ? 'flex-start' : 'center',
              padding: isMobile ? '14px 14px 28px' : '24px 16px',
              backgroundColor: '#0A0A0A',
              boxSizing: 'border-box',
            }}
          >
            {/* Subtle Ambient Obsidian Glows */}
            <div
              aria-hidden="true"
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 1,
                pointerEvents: 'none',
                background:
                  'radial-gradient(ellipse 55% 45% at 18% 18%, rgba(245,158,11,0.10) 0%, transparent 70%), radial-gradient(ellipse 50% 45% at 84% 82%, rgba(16,185,129,0.08) 0%, transparent 72%)',
              }}
            />

            {/* AUTH CARD CONTAINER */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                width: '100%',
                maxWidth: isMobile ? '440px' : '960px',
                margin: '0 auto',
                boxSizing: 'border-box',
                borderRadius: '16px',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                backgroundColor: '#0F0F0F',
                overflow: 'hidden',
                perspective: isMobile ? 'none' : '1500px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.85)',
              }}
            >
              {/* MOBILE COMPACT BRAND & MODE SWITCHER HEADER (< 768px) */}
              {isMobile && (
                <div
                  style={{
                    padding: '18px 20px',
                    background: 'linear-gradient(135deg, #1a1409 0%, #2b1f09 50%, #0c1912 100%)',
                    borderBottom: '1px solid rgba(245, 158, 11, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <img
                      src="/assets/aistudio/MIPZORA_Logo_57660708.png"
                      alt="MIPZORA Intelligence Logo"
                      style={{
                        height: '38px',
                        width: '38px',
                        objectFit: 'contain',
                        borderRadius: '10px',
                        backgroundColor: '#0A0A0A',
                        border: '1px solid rgba(251, 191, 36, 0.35)',
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                          fontSize: '10px',
                          fontWeight: 700,
                          letterSpacing: '0.16em',
                          color: '#FBBF24',
                          textTransform: 'uppercase',
                        }}
                      >
                        MIPZORA INTELLIGENCE
                      </div>
                      <div style={{ fontSize: '11.5px', color: '#D4D4D8', marginTop: '2px' }}>
                        {isSignUp ? 'Already have an account?' : 'New to MIPZORA?'}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => switchMode(!isSignUp)}
                    className="font-heading"
                    style={{
                      padding: '8px 14px',
                      borderRadius: '9999px',
                      border: isSignUp
                        ? '1px solid rgba(52, 211, 153, 0.55)'
                        : '1px solid rgba(251, 191, 36, 0.6)',
                      backgroundColor: 'rgba(0, 0, 0, 0.45)',
                      color: isSignUp ? '#A7F3D0' : '#FDE68A',
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      whiteSpace: 'nowrap',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    {isSignUp ? 'Sign in' : 'Create account'}
                  </button>
                </div>
              )}

              <div className="mipzora-split-grid">
                {/* ZONE 1: WELCOME BACK (SIGN IN) */}
                {(!isMobile || !isSignUp) && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      padding: isMobile ? '20px' : 'clamp(24px, 3.5vw, 40px)',
                      boxSizing: 'border-box',
                      transition: isMobile
                        ? 'none'
                        : 'transform 640ms cubic-bezier(0.22, 1, 0.36, 1), opacity 460ms ease',
                      opacity: isMobile ? 1 : isSignUp ? 0.15 : 1,
                      transform: isMobile
                        ? 'none'
                        : isSignUp
                          ? 'translate3d(-18px, 0, 0)'
                          : 'translate3d(0, 0, 0)',
                      pointerEvents: isSignUp ? 'none' : 'auto',
                    }}
                  >
                    {!isMobile && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                        <div
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '8px',
                            background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.2), rgba(245, 158, 11, 0.2), #141414)',
                            border: '1px solid rgba(245, 158, 11, 0.55)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 0 16px rgba(245, 158, 11, 0.25)',
                          }}
                        >
                          <span className="font-heading" style={{ fontWeight: 900, fontSize: '14px', color: '#FBBF24' }}>
                            M
                          </span>
                        </div>
                        <span
                          style={{
                            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                            fontSize: '10.5px',
                            fontWeight: 700,
                            letterSpacing: '0.2em',
                            color: 'rgba(251, 191, 36, 0.95)',
                            textTransform: 'uppercase',
                          }}
                        >
                          MIPZORA INTELLIGENCE
                        </span>
                      </div>
                    )}

                    <h1
                      className="font-heading"
                      style={{
                        fontSize: 'clamp(21px, 2.8vw, 28px)',
                        fontWeight: 700,
                        color: '#FFFFFF',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.2,
                        margin: 0,
                      }}
                    >
                      Welcome back
                    </h1>
                    <p
                      style={{
                        margin: isMobile ? '6px 0 14px 0' : '6px 0 18px 0',
                        fontSize: '12.5px',
                        color: '#A1A1AA',
                        lineHeight: 1.45,
                      }}
                    >
                      Sign in to access MIPZORA Intelligence&apos;s autonomous web &amp; voice AI ecosystem
                    </p>

                    {forgotNotice && (
                      <div
                        style={{
                          marginBottom: '12px',
                          padding: '10px 12px',
                          borderRadius: '12px',
                          backgroundColor: 'rgba(245, 158, 11, 0.1)',
                          border: '1px solid rgba(245, 158, 11, 0.35)',
                          fontSize: '11.5px',
                          color: '#FDE68A',
                          lineHeight: 1.5,
                        }}
                      >
                        Enter your email or contact{' '}
                        <span style={{ color: '#FCD34D', fontWeight: 600 }}>mipzoraintelligence@gmail.com</span>{' '}
                        for priority access recovery.
                      </div>
                    )}

                    <form
                      noValidate
                      onSubmit={handleSignInSubmit}
                      style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '11px' : '12px' }}
                    >
                      <div>
                        <label
                          htmlFor="auth-signin-email"
                          style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#D4D4D8', marginBottom: '5px' }}
                        >
                          Email address
                        </label>
                        <div style={{ position: 'relative' }}>
                          <span
                            style={{
                              pointerEvents: 'none',
                              position: 'absolute',
                              left: '12px',
                              top: '50%',
                              transform: 'translate3d(0, -50%, 0)',
                              color: 'rgba(251, 191, 36, 0.75)',
                              fontSize: '12px',
                            }}
                          >
                            <i className="fa-regular fa-envelope"></i>
                          </span>
                          <input
                            id="auth-signin-email"
                            type="email"
                            autoComplete="email"
                            value={signInEmail}
                            aria-invalid={Boolean(signInEmailError)}
                            onChange={(e) => {
                              setSignInEmail(e.target.value);
                              if (signInEmailError) setSignInEmailError('');
                            }}
                            placeholder="you@company.com"
                            className={`mipzora-auth-input${signInEmailError ? ' is-error' : ''}`}
                          />
                        </div>
                        {signInEmailError && (
                          <p role="alert" className="mipzora-field-error">
                            {signInEmailError}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="auth-signin-password"
                          style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#D4D4D8', marginBottom: '5px' }}
                        >
                          Password
                        </label>
                        <div style={{ position: 'relative' }}>
                          <span
                            style={{
                              pointerEvents: 'none',
                              position: 'absolute',
                              left: '12px',
                              top: '50%',
                              transform: 'translate3d(0, -50%, 0)',
                              color: 'rgba(251, 191, 36, 0.75)',
                              fontSize: '12px',
                            }}
                          >
                            <i className="fa-solid fa-lock"></i>
                          </span>
                          <input
                            id="auth-signin-password"
                            type={showSignInPass ? 'text' : 'password'}
                            autoComplete="current-password"
                            value={signInPassword}
                            aria-invalid={Boolean(signInPasswordError)}
                            onChange={(e) => {
                              setSignInPassword(e.target.value);
                              if (signInPasswordError) setSignInPasswordError('');
                            }}
                            placeholder="Enter your password"
                            className={`mipzora-auth-input${signInPasswordError ? ' is-error' : ''}`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowSignInPass((v) => !v)}
                            aria-label={showSignInPass ? 'Hide password' : 'Show password'}
                            style={{
                              position: 'absolute',
                              right: '10px',
                              top: '50%',
                              transform: 'translate3d(0, -50%, 0)',
                              background: 'transparent',
                              border: 'none',
                              color: '#A1A1AA',
                              fontSize: '12px',
                              padding: '4px',
                              cursor: 'pointer',
                            }}
                          >
                            <i className={`fa-regular ${showSignInPass ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                          </button>
                        </div>
                        {signInPasswordError && (
                          <p role="alert" className="mipzora-field-error">
                            {signInPasswordError}
                          </p>
                        )}
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          paddingTop: '2px',
                          fontSize: '12px',
                        }}
                      >
                        <label
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '7px',
                            color: '#A1A1AA',
                            cursor: 'pointer',
                            userSelect: 'none',
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            style={{ width: '14px', height: '14px', accentColor: '#F59E0B', cursor: 'pointer' }}
                          />
                          <span>Remember me</span>
                        </label>

                        <button
                          type="button"
                          onClick={() => setForgotNotice((v) => !v)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            padding: 0,
                            color: '#FBBF24',
                            fontWeight: 500,
                            fontSize: '12px',
                            cursor: 'pointer',
                          }}
                        >
                          Forgot password?
                        </button>
                      </div>

                      <button
                        type="submit"
                        className="font-heading"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          borderRadius: '12px',
                          border: 'none',
                          background: 'linear-gradient(90deg, #FDE68A 0%, #F59E0B 52%, #D97706 100%)',
                          color: '#0A0A0A',
                          fontWeight: 700,
                          fontSize: '13.5px',
                          letterSpacing: '0.03em',
                          cursor: 'pointer',
                          boxShadow: '0 8px 24px rgba(245, 158, 11, 0.22)',
                        }}
                      >
                        Sign in
                      </button>
                    </form>

                    <div style={{ position: 'relative', margin: '14px 0', display: 'flex', alignItems: 'center' }}>
                      <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />
                      <span
                        style={{
                          padding: '0 10px',
                          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                          fontSize: '10px',
                          letterSpacing: '0.15em',
                          color: '#71717A',
                          textTransform: 'uppercase',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        OR CONTINUE WITH
                      </span>
                      <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />
                    </div>

                    <button
                      type="button"
                      onClick={openGoogleChooser}
                      style={{
                        width: '100%',
                        padding: '11px 16px',
                        borderRadius: '12px',
                        backgroundColor: '#141414',
                        border: '1px solid rgba(255, 255, 255, 0.14)',
                        color: '#F4F4F5',
                        fontSize: '13px',
                        fontWeight: 500,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        cursor: 'pointer',
                      }}
                    >
                      <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#EA4335"
                          d="M12 10.2v3.9h5.4c-.2 1.2-1.4 3.6-5.4 3.6-3.2 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.2 14.6 2.3 12 2.3 6.7 2.3 2.3 6.6 2.3 12s4.4 9.7 9.7 9.7c5.6 0 9.3-3.9 9.3-9.5 0-.6-.1-1.1-.2-1.6H12Z"
                        />
                        <path
                          fill="#34A853"
                          d="M3.4 7.3l3.2 2.4C7.5 7.6 9.6 6.1 12 6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.2 14.6 2.3 12 2.3 8.2 2.3 4.9 4.5 3.4 7.3Z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M12 21.7c2.5 0 4.7-.8 6.3-2.3l-2.9-2.4c-.8.6-1.9 1-3.4 1-3.9 0-5.1-2.4-5.4-3.7l-3.2 2.5c1.5 2.9 4.6 4.9 8.6 4.9Z"
                        />
                        <path
                          fill="#4285F4"
                          d="M21.3 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.4c-.3 1.3-1.1 2.4-2.1 3.1l2.9 2.4c1.7-1.6 3.1-4 3.1-7.8Z"
                        />
                      </svg>
                      <span>Continue with Google</span>
                    </button>
                  </div>
                )}

                {/* ZONE 2: CREATE YOUR ACCOUNT (SIGN UP) */}
                {(!isMobile || isSignUp) && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      padding: isMobile ? '20px' : 'clamp(24px, 3.5vw, 40px)',
                      boxSizing: 'border-box',
                      transition: isMobile
                        ? 'none'
                        : 'transform 640ms cubic-bezier(0.22, 1, 0.36, 1), opacity 460ms ease',
                      opacity: isMobile ? 1 : isSignUp ? 1 : 0.15,
                      transform: isMobile
                        ? 'none'
                        : isSignUp
                          ? 'translate3d(0, 0, 0)'
                          : 'translate3d(18px, 0, 0)',
                      pointerEvents: isSignUp ? 'auto' : 'none',
                    }}
                  >
                    {!isMobile && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                        <div
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '8px',
                            background: 'linear-gradient(135deg, rgba(52, 211, 153, 0.2), rgba(245, 158, 11, 0.2), #141414)',
                            border: '1px solid rgba(16, 185, 129, 0.45)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <span className="font-heading" style={{ fontWeight: 900, fontSize: '14px', color: '#FBBF24' }}>
                            M
                          </span>
                        </div>
                        <span
                          style={{
                            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                            fontSize: '10.5px',
                            fontWeight: 700,
                            letterSpacing: '0.2em',
                            color: '#34D399',
                            textTransform: 'uppercase',
                          }}
                        >
                          FOUNDING ACCESS
                        </span>
                      </div>
                    )}

                    <h2
                      className="font-heading"
                      style={{
                        fontSize: 'clamp(21px, 2.8vw, 28px)',
                        fontWeight: 700,
                        color: '#FFFFFF',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.2,
                        margin: 0,
                      }}
                    >
                      Create your account
                    </h2>
                    <p
                      style={{
                        margin: isMobile ? '6px 0 14px 0' : '6px 0 16px 0',
                        fontSize: '12.5px',
                        color: '#A1A1AA',
                        lineHeight: 1.45,
                      }}
                    >
                      Join MIPZORA Intelligence to unlock founding client allocations &amp; AI systems
                    </p>

                    <form
                      noValidate
                      onSubmit={handleCreateAccountSubmit}
                      style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '11px' : '12px' }}
                    >
                      <div>
                        <label
                          htmlFor="auth-signup-name"
                          style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#D4D4D8', marginBottom: '5px' }}
                        >
                          Full name
                        </label>
                        <div style={{ position: 'relative' }}>
                          <span
                            style={{
                              pointerEvents: 'none',
                              position: 'absolute',
                              left: '12px',
                              top: '50%',
                              transform: 'translate3d(0, -50%, 0)',
                              color: 'rgba(251, 191, 36, 0.75)',
                              fontSize: '12px',
                            }}
                          >
                            <i className="fa-regular fa-user"></i>
                          </span>
                          <input
                            id="auth-signup-name"
                            type="text"
                            autoComplete="name"
                            value={signUpName}
                            aria-invalid={Boolean(signUpNameError)}
                            onChange={(e) => {
                              setSignUpName(e.target.value);
                              if (signUpNameError) setSignUpNameError('');
                            }}
                            placeholder="Zain Ali"
                            className={`mipzora-auth-input${signUpNameError ? ' is-error' : ''}`}
                          />
                        </div>
                        {signUpNameError && (
                          <p role="alert" className="mipzora-field-error">
                            {signUpNameError}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="auth-signup-email"
                          style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#D4D4D8', marginBottom: '5px' }}
                        >
                          Email address
                        </label>
                        <div style={{ position: 'relative' }}>
                          <span
                            style={{
                              pointerEvents: 'none',
                              position: 'absolute',
                              left: '12px',
                              top: '50%',
                              transform: 'translate3d(0, -50%, 0)',
                              color: 'rgba(251, 191, 36, 0.75)',
                              fontSize: '12px',
                            }}
                          >
                            <i className="fa-regular fa-envelope"></i>
                          </span>
                          <input
                            id="auth-signup-email"
                            type="email"
                            autoComplete="email"
                            value={signUpEmail}
                            aria-invalid={Boolean(signUpEmailError)}
                            onChange={(e) => {
                              setSignUpEmail(e.target.value);
                              if (signUpEmailError) setSignUpEmailError('');
                            }}
                            placeholder="you@company.com"
                            className={`mipzora-auth-input${signUpEmailError ? ' is-error' : ''}`}
                          />
                        </div>
                        {signUpEmailError && (
                          <p role="alert" className="mipzora-field-error">
                            {signUpEmailError}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="auth-signup-password"
                          style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#D4D4D8', marginBottom: '5px' }}
                        >
                          Password
                        </label>
                        <div style={{ position: 'relative' }}>
                          <span
                            style={{
                              pointerEvents: 'none',
                              position: 'absolute',
                              left: '12px',
                              top: '50%',
                              transform: 'translate3d(0, -50%, 0)',
                              color: 'rgba(251, 191, 36, 0.75)',
                              fontSize: '12px',
                            }}
                          >
                            <i className="fa-solid fa-lock"></i>
                          </span>
                          <input
                            id="auth-signup-password"
                            type={showSignUpPass ? 'text' : 'password'}
                            autoComplete="new-password"
                            value={signUpPassword}
                            aria-invalid={Boolean(signUpPasswordError)}
                            onChange={(e) => {
                              setSignUpPassword(e.target.value);
                              if (signUpPasswordError) setSignUpPasswordError('');
                            }}
                            placeholder="At least 6 characters"
                            className={`mipzora-auth-input${signUpPasswordError ? ' is-error' : ''}`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowSignUpPass((v) => !v)}
                            aria-label={showSignUpPass ? 'Hide password' : 'Show password'}
                            style={{
                              position: 'absolute',
                              right: '10px',
                              top: '50%',
                              transform: 'translate3d(0, -50%, 0)',
                              background: 'transparent',
                              border: 'none',
                              color: '#A1A1AA',
                              fontSize: '12px',
                              padding: '4px',
                              cursor: 'pointer',
                            }}
                          >
                            <i className={`fa-regular ${showSignUpPass ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                          </button>
                        </div>
                        {signUpPasswordError && (
                          <p role="alert" className="mipzora-field-error">
                            {signUpPasswordError}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="auth-signup-terms"
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '9px',
                            paddingTop: '2px',
                            fontSize: '12px',
                            color: termsError ? '#FCA5A5' : '#A1A1AA',
                            cursor: 'pointer',
                            userSelect: 'none',
                          }}
                        >
                          <input
                            id="auth-signup-terms"
                            type="checkbox"
                            checked={agreedToTerms}
                            onChange={(e) => {
                              setAgreedToTerms(e.target.checked);
                              setTermsError('');
                            }}
                            style={{
                              marginTop: '2px',
                              width: '15px',
                              height: '15px',
                              accentColor: '#F59E0B',
                              cursor: 'pointer',
                              flexShrink: 0,
                              borderRadius: '4px',
                              outline: termsError ? '2px solid rgba(248, 113, 113, 0.85)' : 'none',
                            }}
                          />
                          <span>
                            I agree to the <span style={{ color: '#FBBF24', fontWeight: 500 }}>Terms</span> &amp;{' '}
                            <span style={{ color: '#FBBF24', fontWeight: 500 }}>Privacy Policy</span>
                          </span>
                        </label>
                        {termsError && (
                          <p
                            role="alert"
                            style={{
                              margin: '6px 0 0 24px',
                              fontSize: '11.5px',
                              fontWeight: 500,
                              color: '#FCA5A5',
                              lineHeight: 1.4,
                            }}
                          >
                            {termsError}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="font-heading"
                        style={{
                          width: '100%',
                          padding: '12px 16px',
                          borderRadius: '12px',
                          border: 'none',
                          background: 'linear-gradient(90deg, #FDE68A 0%, #F59E0B 52%, #D97706 100%)',
                          color: '#0A0A0A',
                          fontWeight: 700,
                          fontSize: '13.5px',
                          letterSpacing: '0.03em',
                          cursor: 'pointer',
                          boxShadow: '0 8px 24px rgba(245, 158, 11, 0.22)',
                        }}
                      >
                        Create account
                      </button>
                    </form>
                  </div>
                )}
              </div>

              {/* DESKTOP SLIDING 3D OVERLAY PANEL (>= 768px ONLY) */}
              {!isMobile && (
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '50%',
                    height: '100%',
                    zIndex: 30,
                    overflow: 'hidden',
                    borderLeft: '1px solid rgba(245, 158, 11, 0.28)',
                    borderRight: '1px solid rgba(245, 158, 11, 0.28)',
                    backfaceVisibility: 'hidden',
                    transition: 'transform 860ms cubic-bezier(0.22, 1, 0.36, 1)',
                    transform: isSignUp
                      ? 'perspective(1500px) translate3d(-100%, 0, 0) rotateY(-4deg)'
                      : 'perspective(1500px) translate3d(0%, 0, 0) rotateY(0deg)',
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(135deg, #1a1409 0%, #2b1f09 50%, #0c1912 100%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      pointerEvents: 'none',
                      position: 'absolute',
                      inset: 0,
                      opacity: 0.2,
                      backgroundImage:
                        'linear-gradient(rgba(253,230,138,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(253,230,138,0.14) 1px, transparent 1px)',
                      backgroundSize: '32px 32px',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      pointerEvents: 'none',
                      position: 'absolute',
                      inset: 0,
                      background:
                        'radial-gradient(circle at 50% 40%, rgba(245,158,11,0.24) 0%, rgba(16,185,129,0.10) 48%, transparent 75%)',
                    }}
                  />

                  {/* Overlay Copy A: Sign In Active */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      padding: 'clamp(20px, 3.5vw, 40px)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      transition:
                        'transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease',
                      transitionDelay: isSignUp ? '0ms' : '140ms',
                      opacity: isSignUp ? 0 : 1,
                      transform: isSignUp ? 'translate3d(24px, 0, 0)' : 'translate3d(0, 0, 0)',
                      pointerEvents: isSignUp ? 'none' : 'auto',
                    }}
                  >
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '3px',
                        borderRadius: '12px',
                        backgroundColor: '#0A0A0A',
                        border: '1px solid rgba(251, 191, 36, 0.35)',
                        boxShadow: '0 0 28px rgba(245, 158, 11, 0.32), 0 0 18px rgba(16, 185, 129, 0.14)',
                        marginBottom: '20px',
                      }}
                    >
                      <img
                        src="/assets/aistudio/MIPZORA_Logo_57660708.png"
                        alt="MIPZORA Intelligence Logo"
                        style={{
                          height: '62px',
                          width: 'auto',
                          objectFit: 'contain',
                          borderRadius: '12px',
                          display: 'block',
                        }}
                      />
                    </div>

                    <h2
                      className="font-heading"
                      style={{
                        fontSize: 'clamp(22px, 2.8vw, 28px)',
                        fontWeight: 700,
                        color: '#FFFFFF',
                        letterSpacing: '-0.02em',
                        margin: 0,
                      }}
                    >
                      New here?
                    </h2>
                    <p
                      style={{
                        margin: '12px 0 0 0',
                        fontSize: '13.5px',
                        color: 'rgba(228, 228, 231, 0.9)',
                        lineHeight: 1.55,
                        maxWidth: '300px',
                      }}
                    >
                      Create an account to explore bespoke web platforms, sub-400ms AI voice agents, and Founding Client launch allocations.
                    </p>

                    <button
                      type="button"
                      onClick={() => switchMode(true)}
                      className="font-heading"
                      style={{
                        marginTop: '24px',
                        padding: '10px 24px',
                        borderRadius: '9999px',
                        border: '1px solid rgba(251, 191, 36, 0.6)',
                        backgroundColor: 'rgba(0, 0, 0, 0.35)',
                        color: '#FDE68A',
                        fontSize: '12px',
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: 'pointer',
                      }}
                    >
                      <span>Create account</span>
                      <span aria-hidden="true">&rarr;</span>
                    </button>
                  </div>

                  {/* Overlay Copy B: Create Account Active */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      padding: 'clamp(20px, 3.5vw, 40px)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      transition:
                        'transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease',
                      transitionDelay: isSignUp ? '140ms' : '0ms',
                      opacity: isSignUp ? 1 : 0,
                      transform: isSignUp ? 'translate3d(0, 0, 0)' : 'translate3d(-24px, 0, 0)',
                      pointerEvents: isSignUp ? 'auto' : 'none',
                    }}
                  >
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '3px',
                        borderRadius: '12px',
                        backgroundColor: '#0A0A0A',
                        border: '1px solid rgba(52, 211, 153, 0.38)',
                        boxShadow: '0 0 28px rgba(16, 185, 129, 0.28), 0 0 18px rgba(245, 158, 11, 0.18)',
                        marginBottom: '20px',
                      }}
                    >
                      <img
                        src="/assets/aistudio/MIPZORA_Logo_57660708.png"
                        alt="MIPZORA Intelligence Logo"
                        style={{
                          height: '62px',
                          width: 'auto',
                          objectFit: 'contain',
                          borderRadius: '12px',
                          display: 'block',
                        }}
                      />
                    </div>

                    <h2
                      className="font-heading"
                      style={{
                        fontSize: 'clamp(22px, 2.8vw, 28px)',
                        fontWeight: 700,
                        color: '#FFFFFF',
                        letterSpacing: '-0.02em',
                        margin: 0,
                      }}
                    >
                      Already have an account?
                    </h2>
                    <p
                      style={{
                        margin: '12px 0 0 0',
                        fontSize: '13.5px',
                        color: 'rgba(228, 228, 231, 0.9)',
                        lineHeight: 1.55,
                        maxWidth: '300px',
                      }}
                    >
                      Sign in to continue directly into the MIPZORA Intelligence platform.
                    </p>

                    <button
                      type="button"
                      onClick={() => switchMode(false)}
                      className="font-heading"
                      style={{
                        marginTop: '24px',
                        padding: '10px 24px',
                        borderRadius: '9999px',
                        border: '1px solid rgba(52, 211, 153, 0.55)',
                        backgroundColor: 'rgba(0, 0, 0, 0.35)',
                        color: '#A7F3D0',
                        fontSize: '12px',
                        fontWeight: 700,
                        letterSpacing: '0.05em',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: 'pointer',
                      }}
                    >
                      <span aria-hidden="true">&larr;</span>
                      <span>Back to Sign in</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* GOOGLE ACCOUNT CHOOSER MODAL */}
          {isGoogleModalOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="google-chooser-title"
              className="z-50"
              onClick={(e) => {
                if (e.target === e.currentTarget) setIsGoogleModalOpen(false);
              }}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 50,
                backgroundColor: isMobile ? 'rgba(0, 0, 0, 0.88)' : 'rgba(0, 0, 0, 0.78)',
                backdropFilter: isMobile ? 'none' : 'blur(8px)',
                WebkitBackdropFilter: isMobile ? 'none' : 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '420px',
                  borderRadius: '16px',
                  backgroundColor: '#121212',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9)',
                  padding: '22px',
                  color: '#FFFFFF',
                }}
              >
                <button
                  type="button"
                  aria-label="Close Google account chooser"
                  onClick={() => setIsGoogleModalOpen(false)}
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    width: '30px',
                    height: '30px',
                    borderRadius: '9999px',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    backgroundColor: '#1A1A1A',
                    color: '#A1A1AA',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  &times;
                </button>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '18px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '9999px',
                      backgroundColor: '#1A1A1A',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '10px',
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#EA4335"
                        d="M12 10.2v3.9h5.4c-.2 1.2-1.4 3.6-5.4 3.6-3.2 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.2 14.6 2.3 12 2.3 6.7 2.3 2.3 6.6 2.3 12s4.4 9.7 9.7 9.7c5.6 0 9.3-3.9 9.3-9.5 0-.6-.1-1.1-.2-1.6H12Z"
                      />
                      <path
                        fill="#34A853"
                        d="M3.4 7.3l3.2 2.4C7.5 7.6 9.6 6.1 12 6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.2 14.6 2.3 12 2.3 8.2 2.3 4.9 4.5 3.4 7.3Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M12 21.7c2.5 0 4.7-.8 6.3-2.3l-2.9-2.4c-.8.6-1.9 1-3.4 1-3.9 0-5.1-2.4-5.4-3.7l-3.2 2.5c1.5 2.9 4.6 4.9 8.6 4.9Z"
                      />
                      <path
                        fill="#4285F4"
                        d="M21.3 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.4c-.3 1.3-1.1 2.4-2.1 3.1l2.9 2.4c1.7-1.6 3.1-4 3.1-7.8Z"
                      />
                    </svg>
                  </div>

                  <h2
                    id="google-chooser-title"
                    className="font-heading"
                    style={{
                      margin: 0,
                      fontSize: '19px',
                      fontWeight: 700,
                      color: '#FFFFFF',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    Choose an account
                  </h2>
                  <p style={{ margin: '4px 0 0 0', fontSize: '12.5px', color: '#A1A1AA' }}>
                    to continue to <span style={{ color: '#FBBF24', fontWeight: 600 }}>MIPZORA Intelligence</span>
                  </p>
                </div>

                {savedGoogleAccounts.length > 0 && (
                  <div style={{ marginBottom: '16px' }}>
                    <div
                      style={{
                        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                        fontSize: '10px',
                        letterSpacing: '0.14em',
                        color: '#71717A',
                        textTransform: 'uppercase',
                        marginBottom: '8px',
                      }}
                    >
                      Saved Google Accounts
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {savedGoogleAccounts.map((acc) => (
                        <button
                          key={acc.email}
                          type="button"
                          onClick={() => completeGoogleSignIn(acc.email, acc.name)}
                          style={{
                            width: '100%',
                            padding: '10px 12px',
                            borderRadius: '12px',
                            backgroundColor: '#181818',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '10px',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                            <div
                              style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '9999px',
                                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.25), rgba(16, 185, 129, 0.25))',
                                border: '1px solid rgba(251, 191, 36, 0.45)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 700,
                                fontSize: '13px',
                                color: '#FDE68A',
                                flexShrink: 0,
                              }}
                            >
                              {acc.name.charAt(0).toUpperCase()}
                            </div>
                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {acc.name}
                              </div>
                              <div style={{ fontSize: '11.5px', color: '#A1A1AA', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {acc.email}
                              </div>
                            </div>
                          </div>
                          <span style={{ color: '#FBBF24', fontSize: '13px', flexShrink: 0 }}>&rarr;</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div
                  style={{
                    borderTop: savedGoogleAccounts.length > 0 ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
                    paddingTop: savedGoogleAccounts.length > 0 ? '14px' : '0px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: '#E4E4E7',
                      marginBottom: '10px',
                    }}
                  >
                    Use another Google account
                  </div>

                  <form noValidate onSubmit={handleGoogleAccountSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div>
                      <label
                        htmlFor="google-chooser-email"
                        style={{ display: 'block', fontSize: '11.5px', color: '#A1A1AA', marginBottom: '4px' }}
                      >
                        Google Email (@gmail.com)
                      </label>
                      <input
                        id="google-chooser-email"
                        type="email"
                        value={googleEmailInput}
                        onChange={(e) => {
                          setGoogleEmailInput(e.target.value);
                          if (googleEmailError) setGoogleEmailError('');
                        }}
                        placeholder="zain.ali@gmail.com"
                        className="mipzora-auth-input"
                        style={{
                          paddingLeft: '14px',
                          paddingRight: '14px',
                          borderColor: googleEmailError ? 'rgba(248, 113, 113, 0.8)' : undefined,
                        }}
                      />
                      {googleEmailError && (
                        <p
                          role="alert"
                          style={{
                            margin: '5px 0 0 0',
                            fontSize: '11.5px',
                            fontWeight: 500,
                            color: '#FCA5A5',
                          }}
                        >
                          {googleEmailError}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="google-chooser-name"
                        style={{ display: 'block', fontSize: '11.5px', color: '#A1A1AA', marginBottom: '4px' }}
                      >
                        Display Name <span style={{ color: '#71717A' }}>(optional — auto-detected from email)</span>
                      </label>
                      <input
                        id="google-chooser-name"
                        type="text"
                        value={googleNameInput}
                        onChange={(e) => setGoogleNameInput(e.target.value)}
                        placeholder="Zain Ali"
                        className="mipzora-auth-input"
                        style={{ paddingLeft: '14px', paddingRight: '14px' }}
                      />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
                      <button
                        type="button"
                        onClick={() => setIsGoogleModalOpen(false)}
                        style={{
                          flex: '0 0 auto',
                          padding: '10px 16px',
                          borderRadius: '12px',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                          backgroundColor: '#181818',
                          color: '#D4D4D8',
                          fontSize: '12.5px',
                          fontWeight: 500,
                          cursor: 'pointer',
                        }}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="font-heading"
                        style={{
                          flex: 1,
                          padding: '11px 16px',
                          borderRadius: '12px',
                          border: 'none',
                          background: 'linear-gradient(90deg, #FDE68A 0%, #F59E0B 52%, #D97706 100%)',
                          color: '#0A0A0A',
                          fontWeight: 700,
                          fontSize: '13px',
                          cursor: 'pointer',
                          boxShadow: '0 8px 24px rgba(245, 158, 11, 0.22)',
                        }}
                      >
                        Continue &rarr;
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'welcome' && <WelcomeOverlay enteredName={enteredName} isMobile={isMobile} />}
    </>
  );
};