import React, { useState } from 'react';

interface ResilientImageProps {
  sources: string[];
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  fallbackType?: 'logo' | 'founder' | 'generic';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  sources,
  alt,
  className = '',
  style,
  fallbackType = 'generic',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasExhausted, setHasExhausted] = useState(false);

  const handleError = () => {
    if (currentIndex < sources.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setHasExhausted(true);
    }
  };

  if (hasExhausted || sources.length === 0 || !sources[currentIndex]) {
    if (fallbackType === 'logo') {
      return (
        <div className={`flex items-center gap-3 select-none ${className}`} style={style}>
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E8B923]/20 via-[#B8860B]/30 to-[#141414] border border-[#B8860B]/60 flex items-center justify-center shadow-[0_0_15px_rgba(184,134,11,0.25)]">
            <span className="font-heading font-black text-lg tracking-wider text-[#E8B923]">M</span>
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-base tracking-wider text-white">MIPZORA</span>
            <span className="text-[10px] tracking-[0.2em] font-medium text-[#B8860B] uppercase">Intelligence</span>
          </div>
        </div>
      );
    }

    if (fallbackType === 'founder') {
      return (
        <div
          className={`flex flex-col items-center justify-center bg-gradient-to-b from-[#1C1917] via-[#141414] to-[#0B0B0B] border border-[#B8860B]/40 p-8 text-center ${className}`}
          style={style}
        >
          <div className="w-24 h-24 rounded-full bg-[#B8860B]/10 border-2 border-[#B8860B] flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(184,134,11,0.25)]">
            <i className="fa-solid fa-user-tie text-3xl text-[#E8B923]"></i>
          </div>
          <p className="font-heading text-lg font-bold text-white">Zain Ali</p>
          <p className="text-xs text-[#B8860B] mt-1">Founder & AI Specialist</p>
        </div>
      );
    }

    return (
      <div className={`bg-[#141414] border border-[#B8860B]/20 flex items-center justify-center p-4 ${className}`} style={style}>
        <span className="text-xs text-[#A1A1AA]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={sources[currentIndex]}
      alt={alt}
      className={className}
      style={style}
      referrerPolicy="no-referrer"
      onError={handleError}
    />
  );
};
