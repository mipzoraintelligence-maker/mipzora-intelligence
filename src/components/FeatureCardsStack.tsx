import React from 'react';
import { Bot, PhoneCall, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export interface FeatureCardProps {
  theme: 'gold' | 'white' | 'gold-white';
  badge: {
    icon: React.ReactNode;
    label: string;
  };
  title: string;
  description: string;
  gradientAngleDuration?: number;
  delay?: number;
}

const themeStyles = {
  gold: {
    primaryAccent: '#B8860B',
    accentHighlight: '#FFD700',
    ambientGlow: 'bg-[#B8860B]',
    ambientGlowStyle: 'rgba(184, 134, 11, 0.35)',
    badgeBg: 'bg-[#B8860B]/15',
    badgeBorder: 'border-[#B8860B]/40',
    badgeText: 'text-[#FFD700]',
    titleColor: 'text-[#FFD700]',
    conicGradient: 'conic-gradient(from var(--border-angle, 0deg), #B8860B 0%, #FFD700 45%, #D4AF37 70%, #B8860B 100%)',
    tag: 'AGENCY GOLD',
  },
  white: {
    primaryAccent: '#FFFFFF',
    accentHighlight: '#FFFFFF',
    ambientGlow: 'bg-white',
    ambientGlowStyle: 'rgba(255, 255, 255, 0.25)',
    badgeBg: 'bg-white/10',
    badgeBorder: 'border-white/30',
    badgeText: 'text-white',
    titleColor: 'text-white',
    conicGradient: 'conic-gradient(from var(--border-angle, 0deg), #FFFFFF 0%, #E2E8F0 45%, #94A3B8 75%, #FFFFFF 100%)',
    tag: 'AGENCY WHITE',
  },
  'gold-white': {
    primaryAccent: '#F59E0B',
    accentHighlight: '#FFD700',
    ambientGlow: 'bg-[#F59E0B]',
    ambientGlowStyle: 'rgba(245, 158, 11, 0.32)',
    badgeBg: 'bg-gradient-to-r from-[#B8860B]/20 to-white/15',
    badgeBorder: 'border-[#FFD700]/40',
    badgeText: 'text-[#FDE047]',
    titleColor: 'text-white',
    conicGradient: 'conic-gradient(from var(--border-angle, 0deg), #B8860B 0%, #FFFFFF 50%, #FFD700 80%, #B8860B 100%)',
    tag: 'HYBRID NEURAL',
  },
};

export const FeatureCard = ({
  theme,
  badge,
  title,
  description,
  gradientAngleDuration = 6,
  delay = 0,
}: FeatureCardProps) => {
  const currentTheme = themeStyles[theme];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: Math.abs(delay) * 0.2 }}
      className="group relative w-full rounded-2xl p-[1.5px] transition-all duration-300 ease-out hover:-translate-y-1 overflow-hidden"
    >
      {/* 1. Continuous Looping Animated Gradient Border */}
      <div
        className="absolute inset-[-150%] pointer-events-none will-change-transform"
        style={{
          background: currentTheme.conicGradient,
          animation: `spinAngle ${gradientAngleDuration}s linear infinite`,
          animationDelay: `${delay}s`,
        }}
      />

      {/* 2. Animated Ambient Radial Glow Backdrop */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.65, 0.35],
        }}
        transition={{
          duration: gradientAngleDuration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: Math.abs(delay) * 0.5,
        }}
        className={`absolute -inset-2 rounded-2xl blur-xl pointer-events-none ${currentTheme.ambientGlow}`}
        style={{
          filter: `drop-shadow(0 0 25px ${currentTheme.ambientGlowStyle})`,
        }}
      />

      {/* 3. Deep Dark Card Surface (#121212 / #181818) */}
      <div className="relative h-full w-full rounded-[15px] bg-[#121212] p-5 sm:p-6 flex flex-col justify-between z-10 border border-white/5 transition-all duration-300 group-hover:bg-[#161616]">
        {/* Subtle top ambient highlight hairline */}
        <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

        {/* Content Section */}
        <div>
          {/* Header Row: Badge & Status Signal */}
          <div className="flex items-center justify-between mb-3.5">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-semibold tracking-wider uppercase backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 ${currentTheme.badgeBg} ${currentTheme.badgeBorder} ${currentTheme.badgeText}`}
            >
              <span className="shrink-0 flex items-center justify-center">
                {badge.icon}
              </span>
              <span>{badge.label}</span>
            </div>

            {/* Micro Live Signal Dot */}
            <div className="flex items-center gap-1.5">
              <span
                className="w-1.5 h-1.5 rounded-full animate-ping"
                style={{ backgroundColor: currentTheme.accentHighlight }}
              />
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: currentTheme.accentHighlight }}
              />
            </div>
          </div>

          {/* Title */}
          <h4
            className={`text-base sm:text-lg font-bold tracking-tight mb-2 font-heading transition-colors duration-300 ${currentTheme.titleColor}`}
          >
            {title}
          </h4>

          {/* Description */}
          <p className="text-xs sm:text-[13px] text-[#A1A1AA] leading-relaxed line-clamp-3 group-hover:text-neutral-200 transition-colors">
            {description}
          </p>
        </div>

        {/* Micro Footer Telemetry */}
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10.5px] text-neutral-400">
          <span className="font-mono tracking-widest uppercase text-[9.5px] text-neutral-500 group-hover:text-neutral-300 transition-colors">
            {currentTheme.tag} // ACTIVE
          </span>
          <div className="flex items-center gap-1 font-semibold text-neutral-300 transition-colors duration-300 group-hover:text-white">
            <span>Explore Architecture</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const FeatureCardsStack = () => {
  const cards = [
    {
      theme: 'gold' as const,
      badge: {
        icon: <Bot className="w-3.5 h-3.5 text-[#FFD700]" />,
        label: 'Autonomous Voice Intelligence',
      },
      title: 'Neural Voice Telephony Agents',
      description:
        'Zero-latency human-grade voice callers trained on Pakistani enterprise vernacular. Resolves complex inquiries, handles multi-tier objections, and books calendar meetings autonomously.',
      gradientAngleDuration: 5,
      delay: 0,
    },
    {
      theme: 'white' as const,
      badge: {
        icon: <PhoneCall className="w-3.5 h-3.5 text-white" />,
        label: 'Sub-400ms Turnaround',
      },
      title: 'Hyper-Fast Inbound Ingestion',
      description:
        'Instant multi-channel response across WhatsApp, phone trunks, and web live-chat. Eliminates lead decay with instantaneous customer qualification within 2 rings.',
      gradientAngleDuration: 6.5,
      delay: -2,
    },
    {
      theme: 'gold-white' as const,
      badge: {
        icon: <Sparkles className="w-3.5 h-3.5 text-[#FDE047]" />,
        label: 'End-to-End Orchestration',
      },
      title: '24/7/365 Autonomous Coverage',
      description:
        'Seamless two-way synchronization with WhatsApp Business, Google Calendar, and enterprise CRM pipelines. Continuous qualification ensuring zero lost revenue overnight.',
      gradientAngleDuration: 5.5,
      delay: -4,
    },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between gap-4 p-1">
      {cards.map((card, idx) => (
        <FeatureCard
          key={idx}
          theme={card.theme}
          badge={card.badge}
          title={card.title}
          description={card.description}
          gradientAngleDuration={card.gradientAngleDuration}
          delay={card.delay}
        />
      ))}
    </div>
  );
};

export default FeatureCardsStack;
