import React from 'react';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="bg-[#080808] text-white pt-16 pb-12 border-t border-[#B8860B]/20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Brand Column (Col 5) */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div className="space-y-4">
              <a href="#" className="inline-block">
                <ResilientImage
                  sources={[
                    'D:/Agency/Agency Things/MIPZORA Logo.png',
                    'MIPZORA Logo.png',
                    '/MIPZORA Logo.png',
                  ]}
                  alt="MIPZORA Intelligence Logo"
                  className="max-h-[44px] w-auto object-contain"
                  fallbackType="logo"
                />
              </a>

              <p className="text-xs text-[#A1A1AA] max-w-sm leading-relaxed">
                MIPZORA Intelligence is Pakistan&rsquo;s premier enterprise engineering firm specializing in bespoke high-converting web architecture and autonomous sub-400ms AI voice calling agents.
              </p>

              <div className="pt-2 flex items-center gap-3 text-xs text-[#E8B923]">
                <i className="fa-solid fa-location-dot"></i>
                <span>Islamabad &amp; University of Wah Cantt, Pakistan</span>
              </div>
            </div>

            <div className="pt-5">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mipzoraintelligence@gmail.com&su=MIPZORA%20Intelligence%20Inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-row rounded-xl border border-amber-500/25 bg-white/[0.02] px-3.5 py-2.5 inline-flex items-center gap-3"
                aria-label="Compose email to MIPZORA Intelligence at mipzoraintelligence@gmail.com in Gmail"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="w-7 h-7 shrink-0">
                  <path d="M2 6.5V18a1.5 1.5 0 0 0 1.5 1.5H6V11.2l6 4.5 6-4.5v8.3h2.5A1.5 1.5 0 0 0 22 18V6.5a2 2 0 0 0-3.2-1.6L12 10 5.2 4.9A2 2 0 0 0 2 6.5Z" fill="#EA4335" />
                  <path d="M2 6.5V18a1.5 1.5 0 0 0 1.5 1.5H6v-8.3L2 8.2V6.5Z" fill="#4285F4" />
                  <path d="M22 6.5V18a1.5 1.5 0 0 1-1.5 1.5H18v-8.3l4-3V6.5Z" fill="#34A853" />
                  <path d="M18 11.2V6.5l.8-.6A2 2 0 0 1 22 7.5v.7l-4 3Z" fill="#FBBC05" />
                  <path d="M6 11.2V6.5l-.8-.6A2 2 0 0 0 2 7.5v.7l4 3Z" fill="#C5221F" />
                </svg>
                <span>mipzoraintelligence@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Navigation Column (Col 3) */}
          <div className="md:col-span-3 flex flex-col justify-between">
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400 font-mono">
                Navigation
              </h4>
              <ul className="space-y-2 text-xs text-[#A1A1AA]">
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Core Solutions
                  </a>
                </li>
                <li>
                  <a href="#transformation" className="hover:text-white transition-colors">
                    Before vs. After Benchmark
                  </a>
                </li>
                <li>
                  <a href="#voice-demo" className="hover:text-white transition-colors">
                    AI Voice Agent Visualizer
                  </a>
                </li>
                <li>
                  <a href="#founder" className="hover:text-white transition-colors">
                    Founder (Zain Ali)
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    PKR Pricing Packages
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-5">
              <a
                href="https://wa.me/923444283041?text=Hi%20Zain%2C%20I%27m%20interested%20in%20MIPZORA%20Intelligence%27s%20Founding%20Client%20Launch%20Offer%21"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-row footer-contact-row--emerald rounded-xl border border-amber-500/25 bg-white/[0.02] px-3.5 py-2.5 inline-flex items-center gap-3"
                aria-label="Chat with MIPZORA Intelligence on WhatsApp at +92 344 4283041"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true" className="w-7 h-7 shrink-0">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.12c-.24.68-1.42 1.3-1.96 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.2-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.51-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.3.3-.13.59.17.29.75 1.24 1.61 2.01 1.11.99 2.05 1.3 2.34 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
                </svg>
                <span>+92 344 4283041</span>
              </a>
            </div>
          </div>

          {/* Direct Procurement Column (Col 4) */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div className="space-y-3.5">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#E8B923] font-mono">
                Direct Procurement
              </h4>

              <p className="flex items-center gap-2 text-xs text-neutral-400">
                <i className="fa-solid fa-user-shield text-[#B8860B]"></i>
                <span>Zain Ali — Founder &amp; Lead AI Specialist</span>
              </p>

              <div className="pt-1">
                <button
                  onClick={onOpenBooking}
                  className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-black bg-gradient-to-r from-[#D4AF37] to-[#B8860B] hover:-translate-y-0.5 transition-transform cursor-pointer"
                >
                  Schedule Private Session
                </button>
              </div>
            </div>

            <div className="pt-5">
              <a
                href="https://www.linkedin.com/in/zain-ali-engr/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-row rounded-xl border border-amber-500/25 bg-white/[0.02] px-3.5 py-2.5 inline-flex items-center gap-3"
                aria-label="Visit Zain Ali LinkedIn profile"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" className="w-7 h-7 shrink-0">
                  <rect width="24" height="24" rx="4" fill="#0A66C2" />
                  <path d="M7.5 9.5H5V19H7.5V9.5ZM6.25 5C5.42 5 4.75 5.67 4.75 6.5C4.75 7.33 5.42 8 6.25 8C7.08 8 7.75 7.33 7.75 6.5C7.75 5.67 7.08 5 6.25 5ZM19 13.7C19 11 17.55 9.3 15.1 9.3C13.6 9.3 12.8 10.1 12.4 10.75V9.5H10C10.03 10.35 10 19 10 19H12.5V13.7C12.5 13.4 12.53 13.1 12.62 12.9C12.86 12.3 13.4 11.7 14.3 11.7C15.5 11.7 16.5 12.6 16.5 14V19H19V13.7Z" fill="#FFFFFF" />
                </svg>
                <span>linkedin.com/in/zain-ali-engr</span>
              </a>
            </div>
          </div>
        </div>

        {/* Dark Golden Accent Divider Line */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#B8860B]/40 to-transparent my-6"></div>

        {/* Copyright notice */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>© {new Date().getFullYear()} MIPZORA Intelligence. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Enterprise SLA</span>
            <span>·</span>
            <span>Neural Security Compliance</span>
            <span>·</span>
            <span>Made with Precision in Pakistan</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
