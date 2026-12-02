import React, { useState, useEffect, useCallback } from 'react';

interface ModalsProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  initialPlan?: string;
}

const normalizeServiceValue = (service?: string): string => {
  if (!service) return 'Both Solutions';
  if (service.includes('Voice')) return 'AI Voice Agent';
  if (service.includes('Web')) return 'Web Development';
  return 'Both Solutions';
};

const normalizePlanValue = (plan?: string): string => {
  if (!plan) return 'Professional Tier';
  if (plan.includes('Starter') || plan.includes('Basic')) return 'Starter Tier';
  if (plan.includes('Enterprise')) return 'Enterprise Tier';
  return 'Professional Tier';
};

export const BookingModal: React.FC<ModalsProps> = ({
  isOpen,
  onClose,
  initialService = 'Both Solutions',
  initialPlan = 'Professional Tier',
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    solution: normalizeServiceValue(initialService),
    tier: normalizePlanValue(initialPlan),
    goals: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  const resetModal = useCallback(() => {
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      solution: normalizeServiceValue(initialService),
      tier: normalizePlanValue(initialPlan),
      goals: '',
    });
    setIsSubmitting(false);
    setIsSubmitted(false);
    setErrorMsg('');
    setBotcheck(false);
  }, [initialService, initialPlan]);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      solution: normalizeServiceValue(initialService),
      tier: normalizePlanValue(initialPlan),
    }));
  }, [initialService, initialPlan]);

  const handleDismiss = useCallback(() => {
    resetModal();
    onClose();
  }, [onClose, resetModal]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleDismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleDismiss]);

  if (!isOpen) return null;

  const generateWhatsAppUrl = () => {
    const summaryText =
      `Hello Zain Ali (MIPZORA Intelligence),\n\n` +
      `I would like to book a Strategy Session Brief:\n\n` +
      `• Full Name: ${formData.fullName.trim() || 'Not provided'}\n` +
      `• WhatsApp / Phone: ${formData.phone.trim() || 'Not provided'}\n` +
      `• Corporate Email: ${formData.email.trim() || 'Not provided'}\n` +
      `• Selected Solution: ${formData.solution}\n` +
      `• Selected Tier: ${formData.tier}\n` +
      `• Project Goals: ${formData.goals.trim() || 'Not provided'}\n\n` +
      `Requesting priority strategy call scheduling.`;
    return `https://wa.me/923444283041?text=${encodeURIComponent(summaryText)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botcheck) return;

    const fullName = formData.fullName.trim().slice(0, 80);
    const phone = formData.phone.trim().slice(0, 24);
    const email = formData.email.trim().slice(0, 120);
    const goals = formData.goals.trim().slice(0, 1000);

    if (!fullName || !phone) {
      setErrorMsg(
        'Please complete your Full Name and WhatsApp / Phone Number to dispatch your strategy request.'
      );
      return;
    }

    const phoneDigitCount = (phone.match(/\d/g) || []).length;
    if (!/^\+?[\d\s().-]{7,24}$/.test(phone) || phoneDigitCount < 7 || phoneDigitCount > 16) {
      setErrorMsg(
        'Please enter a valid WhatsApp / Phone Number (7–16 digits, optional + country code).'
      );
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid Corporate Email Address or leave it blank.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'cf97ea8f-1de3-49fa-80ab-ae4775b94435',
          botcheck: false,
          subject: 'New MIPZORA Strategy Call Request — ' + fullName,
          from_name: 'MIPZORA Intelligence Intake',
          'Full Name': fullName,
          'WhatsApp / Phone Number': phone,
          'Corporate Email Address': email || 'Not provided',
          'Selected Solution': formData.solution,
          'Selected Tier': formData.tier,
          'Project Goals': goals || 'Not provided',
        }),
      });

      const result = await response.json();

      if (result && result.success === true) {
        setIsSubmitted(true);
      } else {
        console.error(
          'Web3Forms dispatch error:',
          (result && result.message) || 'Unknown error',
          result
        );
        setErrorMsg(
          'Automatic email dispatch could not be completed right now. Please try again or use WhatsApp fast-track below so your brief reaches Zain Ali immediately.'
        );
      }
    } catch (err) {
      console.error('Web3Forms request error:', err);
      setErrorMsg(
        'Automatic email dispatch could not be completed right now. Please try again or use WhatsApp fast-track below so your brief reaches Zain Ali immediately.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) handleDismiss();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/85 backdrop-blur-md overflow-y-auto"
    >
      <div className="booking-modal-card relative w-full max-w-[520px] rounded-[20px] bg-gradient-to-br from-[#111111] to-[#0A0A0A] border border-amber-500/40 shadow-[0_24px_70px_rgba(0,0,0,0.92),0_0_42px_rgba(245,158,11,0.14)] p-7 sm:p-8 text-white max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/[0.04] border border-white/15 text-zinc-400 hover:text-white flex items-center justify-center text-lg transition-[transform,opacity,color] duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          &times;
        </button>

        {!isSubmitted ? (
          <div key="form-view" className="booking-panel-enter">
            <div className="mb-5">
              <span className="font-heading text-[11px] uppercase tracking-[0.14em] text-amber-500 font-bold">
                DIRECT CLIENT INTAKE
              </span>
              <h3 className="text-[22px] font-bold font-heading text-white mt-1.5 mb-2">
                Book a Private Strategy Call
              </h3>
              <p className="text-[12.5px] text-zinc-400 leading-relaxed">
                Speak directly with Founder Zain Ali to architect your high-converting web platform or autonomous voice agent pipeline.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3.5 mb-4 rounded-xl bg-red-950/40 border border-red-400/45 text-xs text-red-200 leading-relaxed space-y-2">
                <p>{errorMsg}</p>
                <a
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 font-bold hover:text-emerald-300 transition-colors"
                >
                  <i className="fa-brands fa-whatsapp"></i>
                  <span>Send Brief Directly on WhatsApp Instead</span>
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                className="hidden"
              />
              <input
                type="text"
                required
                maxLength={80}
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Full Name *"
                className="w-full px-3.5 py-3 rounded-[10px] bg-[#0A0A0A] border border-white/15 focus:border-amber-500/75 focus:outline-none text-[13px] text-white placeholder-zinc-500 transition-colors"
              />

              <input
                type="tel"
                required
                maxLength={24}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="WhatsApp / Phone Number *"
                className="w-full px-3.5 py-3 rounded-[10px] bg-[#0A0A0A] border border-white/15 focus:border-amber-500/75 focus:outline-none text-[13px] text-white placeholder-zinc-500 transition-colors"
              />

              <input
                type="email"
                maxLength={120}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Corporate Email Address"
                className="w-full px-3.5 py-3 rounded-[10px] bg-[#0A0A0A] border border-white/15 focus:border-amber-500/75 focus:outline-none text-[13px] text-white placeholder-zinc-500 transition-colors"
              />

              <select
                value={formData.solution}
                onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                className="w-full px-3.5 py-3 rounded-[10px] bg-[#0A0A0A] border border-white/15 focus:border-amber-500/75 focus:outline-none text-[13px] text-white transition-colors"
              >
                <option value="Both Solutions">Both Solutions (Web Platform + AI Voice Agent)</option>
                <option value="AI Voice Agent">Autonomous AI Voice Calling Agent</option>
                <option value="Web Development">Bespoke High-Converting Web Platform</option>
              </select>

              <select
                value={formData.tier}
                onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                className="w-full px-3.5 py-3 rounded-[10px] bg-[#0A0A0A] border border-white/15 focus:border-amber-500/75 focus:outline-none text-[13px] text-white transition-colors"
              >
                <option value="Professional Tier">Professional Tier (Recommended)</option>
                <option value="Starter Tier">Starter Tier</option>
                <option value="Enterprise Tier">Enterprise Tier</option>
              </select>

              <textarea
                rows={2}
                maxLength={1000}
                value={formData.goals}
                onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                placeholder="Brief project goals or challenges..."
                className="w-full px-3.5 py-2.5 rounded-[10px] bg-[#0A0A0A] border border-white/15 focus:border-amber-500/75 focus:outline-none text-[13px] text-white placeholder-zinc-500 resize-none transition-colors"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-1 w-full py-3.5 px-4 rounded-[10px] bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#D97706] text-[#0A0A0A] font-heading font-extrabold text-[12.5px] uppercase tracking-[0.08em] cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed transition-[transform,opacity] duration-200 hover:-translate-y-0.5 hover:opacity-95"
              >
                {isSubmitting ? 'DISPATCHING BRIEF...' : 'DISPATCH STRATEGY SESSION REQUEST'}
              </button>
            </form>
          </div>
        ) : (
          <div key="confirm-view" className="booking-panel-enter pt-2 text-center">
            <div className="w-14 h-14 mx-auto mb-3.5 rounded-full bg-emerald-500/15 border border-emerald-500/55 flex items-center justify-center text-emerald-500 text-xl">
              <i className="fa-solid fa-check"></i>
            </div>

            <span className="font-heading text-[10.5px] uppercase tracking-[0.16em] text-amber-500 font-bold">
              CONFIRMATION LOGGED
            </span>
            <h3 className="font-heading text-[21px] font-bold text-white mt-1.5 mb-2.5 tracking-[0.04em]">
              STRATEGY BRIEF DISPATCHED
            </h3>
            <p className="text-[13px] text-zinc-400 leading-relaxed max-w-[420px] mx-auto mb-4">
              Founder <strong className="text-[#FDE68A]">Zain Ali</strong> has received your inquiry and will respond within 24 hours. Want immediate priority scheduling?
            </p>

            <div className="text-left bg-[#0A0A0A] border border-amber-500/25 rounded-xl p-4 mb-4 space-y-1.5 text-xs text-zinc-300">
              <div>
                <span className="text-zinc-500">Client:</span>{' '}
                <strong className="text-white">{formData.fullName}</strong>
              </div>
              <div>
                <span className="text-zinc-500">WhatsApp / Phone:</span>{' '}
                <strong className="text-white">{formData.phone}</strong>
              </div>
              <div>
                <span className="text-zinc-500">Solution:</span>{' '}
                <strong className="text-[#FDE68A]">{formData.solution}</strong>
              </div>
              <div>
                <span className="text-zinc-500">Package Tier:</span>{' '}
                <strong className="text-emerald-400">{formData.tier}</strong>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-[10px] bg-gradient-to-br from-[#10B981] to-[#059669] text-[#051610] font-heading font-extrabold text-xs uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2.5 transition-[transform,opacity] duration-200 hover:-translate-y-0.5 hover:opacity-95"
              >
                <i className="fa-brands fa-whatsapp text-base"></i>
                <span>FAST-TRACK ON WHATSAPP NOW</span>
              </a>

              <button
                type="button"
                onClick={handleDismiss}
                className="w-full py-2.5 px-4 rounded-[10px] bg-white/[0.03] border border-white/15 text-zinc-400 hover:text-white hover:border-amber-500/35 text-xs font-semibold cursor-pointer transition-[transform,opacity,color,border-color] duration-200 hover:-translate-y-0.5"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
