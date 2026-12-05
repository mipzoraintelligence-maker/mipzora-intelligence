import React, { useState, useEffect, useRef } from 'react';

interface DialogueLine {
  speaker: 'AI Agent' | 'Caller';
  text: string;
  delayMs: number; // when this line starts in ms
  durationMs: number; // how long it speaks
}

interface VoiceAgent {
  id: string;
  name: string;
  shortName: string;
  role: string;
  latency: string;
  img: string;
  video: string;
}

const VOICE_AGENTS: VoiceAgent[] = [
  {
    id: 'aura-7',
    name: 'AURA-7 // NEURAL CONCIERGE',
    shortName: 'AURA-7',
    role: 'Luxury Real Estate & High-Ticket Lead Qualifier',
    latency: '<340MS',
    img: 'https://media.istockphoto.com/id/2055022877/photo/woman-with-laptop-and-ai-robot.jpg?s=1024x1024&w=is&k=20&c=xng9-NsBBfb8wrgRUm88D8AuY1SQRsnI3hnGVknbMrQ=',
    video: 'https://res.cloudinary.com/beevlzdr/video/upload/v1791659104/Woman_talking_to_AI_agent_20261011111203_1.mp4',
  },
  {
    id: 'nexus-x',
    name: 'NEXUS-X // ENTERPRISE DISPATCH',
    shortName: 'NEXUS-X',
    role: 'Inbound Support & Technical Triage',
    latency: '<365MS',
    img: 'https://media.istockphoto.com/id/2217970715/photo/ai-humanoid-robot-with-facial-mapping-and-neural-interface.jpg?s=1024x1024&w=is&k=20&c=vqF9Hsv1pp5Ss3ZdUgZzoQ9akThaU8twp2XwD7YWDQU=',
    video: 'https://res.cloudinary.com/beevlzdr/video/upload/v1791662415/NEXUS-X_robot_introduction_video_20261011125520_1.mp4',
  },
  {
    id: 'valkyrie-9',
    name: 'VALKYRIE-9 // VIP APPOINTMENT SETTER',
    shortName: 'VALKYRIE-9',
    role: 'High-Volume Outbound Conversationalist',
    latency: '<320MS',
    img: 'https://media.istockphoto.com/id/1178517796/vector/ai-in-phone-mobile-online-assistance-in-phone-with-artificial-intelligence-chatbot-and.jpg?s=1024x1024&w=is&k=20&c=rLoMdZXFa-xX5QDtohPc6xs2VPp6fIx7ZDTLqdCB3jw=',
    video: 'https://res.cloudinary.com/beevlzdr/video/upload/v1791663479/Medical_AI_assistant_video_creation_20261011131558_1.mp4',
  },
  {
    id: 'chronos-4',
    name: 'CHRONOS-4 // FINANCIAL ARCHITECT',
    shortName: 'CHRONOS-4',
    role: 'Fintech & KYC Verification Voice Agent',
    latency: '<290MS',
    img: 'https://media.istockphoto.com/id/1407449803/photo/beauty-face-of-artificial-intelligence-on-mobile-phone-screen.jpg?s=1024x1024&w=is&k=20&c=XhF1YqXVWkn2dCd5nbAFVnbo7sMOeKnX9AP1GYcEhfg=',
    video: 'https://res.cloudinary.com/beevlzdr/video/upload/v1791732953/Creating_AI_hotel_assistant_video_20261012082900.mp4',
  },
  {
    id: 'sentinel',
    name: 'SENTINEL // 24/7 OMNI TRIAGE',
    shortName: 'SENTINEL',
    role: 'Autonomous Emergency & Front-Desk Dispatch',
    latency: '<350MS',
    img: 'https://media.istockphoto.com/id/1495008029/photo/robot-with-bright-yellow-headphones-and-laptop-on-blue-background.jpg?s=1024x1024&w=is&k=20&c=o5r5Ll3Aa854i3nJlHoPKpETGPPCiKbY7xC_H3CkonA=',
    video: 'https://res.cloudinary.com/beevlzdr/video/upload/v1791664151/Creating_AI_brand_assistant_video_20261011132702_1.mp4',
  },
];

const INBOUND_DIALOGUE: DialogueLine[] = [
  {
    speaker: 'Caller',
    text: 'Assalam-o-Alaikum, I saw your luxury commercial project in Islamabad and wanted to inquire about the payment schedule.',
    delayMs: 600,
    durationMs: 3800,
  },
  {
    speaker: 'AI Agent',
    text: 'Walaikum Assalam! Welcome to MIPZORA Premier Estates. Our Executive Suites in Sector F-7 feature a flexible 25% down payment and 24-month zero-markup installments. Would you like me to book an on-site walkthrough for this Thursday at 3:00 PM?',
    delayMs: 4800,
    durationMs: 6500,
  },
  {
    speaker: 'Caller',
    text: 'Thursday at 3:00 PM works nicely. Can you also send the complete brochure and floor plans to my WhatsApp?',
    delayMs: 11800,
    durationMs: 4200,
  },
  {
    speaker: 'AI Agent',
    text: 'Consider it done! Your VIP walkthrough is reserved with our senior advisor, and the high-resolution prospectus has been dispatched to your WhatsApp number right now. Have an exceptional day!',
    delayMs: 16500,
    durationMs: 6200,
  },
];

const OUTBOUND_DIALOGUE: DialogueLine[] = [
  {
    speaker: 'AI Agent',
    text: 'Hello Mr. Kamran, this is Zara calling from MIPZORA Intelligence. I noticed your company requested an architectural audit to automate your customer qualification and stop leaking after-hours leads.',
    delayMs: 600,
    durationMs: 6200,
  },
  {
    speaker: 'Caller',
    text: 'Yes Zara. We are losing too many inquiries between 7 PM and 9 AM and need an autonomous system that actually sounds natural.',
    delayMs: 7200,
    durationMs: 4500,
  },
  {
    speaker: 'AI Agent',
    text: 'That is exactly what we solve. Our autonomous voice pipelines resolve 98% of inquiries in sub-400ms without robotic stutter. Our founder, Zain Ali, has an opening tomorrow at 4:00 PM PKT for a 20-minute strategy session. May I lock that in for you?',
    delayMs: 12200,
    durationMs: 7000,
  },
  {
    speaker: 'Caller',
    text: 'Tomorrow at 4:00 PM works great. Lock it in.',
    delayMs: 19600,
    durationMs: 2500,
  },
  {
    speaker: 'AI Agent',
    text: 'Confirmed! Calendar invite and briefing notes have been delivered to your executive inbox. We look forward to engineering your voice pipeline tomorrow.',
    delayMs: 22600,
    durationMs: 5500,
  },
];

export const VoiceAgentVisualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'inbound' | 'outbound'>('inbound');
  const [selectedAgentIdx, setSelectedAgentIdx] = useState(1); // default NEXUS-X (02 / 05)
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0); // in ms
  const [visibleDialogue, setVisibleDialogue] = useState<
    Array<{ speaker: 'AI Agent' | 'Caller'; text: string; fullText: string; isStreaming: boolean }>
  >([]);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);

  const dialogue = activeTab === 'inbound' ? INBOUND_DIALOGUE : OUTBOUND_DIALOGUE;
  const totalDuration = dialogue[dialogue.length - 1].delayMs + dialogue[dialogue.length - 1].durationMs + 1000;
  const currentAgent = VOICE_AGENTS[selectedAgentIdx] || VOICE_AGENTS[0];

  // Full-screen exit buffer recovery & local rendering context re-engagement
  useEffect(() => {
    const handleFullscreenExit = () => {
      const isFs = !!(
        document.fullscreenElement ||
        (document as unknown as { webkitFullscreenElement?: Element }).webkitFullscreenElement ||
        (document as unknown as { mozFullScreenElement?: Element }).mozFullScreenElement ||
        (document as unknown as { msFullscreenElement?: Element }).msFullscreenElement
      );

      if (!isFs && videoRef.current) {
        const v = videoRef.current;
        const currentTimestamp = v.currentTime;
        const wasPlaying = !v.paused && !v.ended;

        // Smoothly resume playback from exact current timestamp without stuttering, restarting, or desyncing
        requestAnimationFrame(() => {
          if (v) {
            try {
              v.currentTime = currentTimestamp;
              if (wasPlaying) {
                const playPromise = v.play();
                if (playPromise !== undefined) {
                  playPromise.catch(() => {});
                }
              }
            } catch (err) {
              console.warn('Fullscreen exit re-engagement caught:', err);
            }
          }
        });
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenExit);
    document.addEventListener('webkitfullscreenchange', handleFullscreenExit);
    document.addEventListener('mozfullscreenchange', handleFullscreenExit);
    document.addEventListener('MSFullscreenChange', handleFullscreenExit);

    const v = videoRef.current;
    if (v) {
      v.addEventListener('webkitendfullscreen', handleFullscreenExit);
    }

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenExit);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenExit);
      document.removeEventListener('mozfullscreenchange', handleFullscreenExit);
      document.removeEventListener('MSFullscreenChange', handleFullscreenExit);
      if (v) {
        v.removeEventListener('webkitendfullscreen', handleFullscreenExit);
      }
    };
  }, []);

  // Stop playback when tab switches
  const handleTabChange = (tab: 'inbound' | 'outbound') => {
    stopCall();
    setActiveTab(tab);
  };

  // selectAgent(index) handler with clean source unload and canplay synchronization
  const selectAgent = (idx: number) => {
    if (idx < 0 || idx >= VOICE_AGENTS.length) return;
    setSelectedAgentIdx(idx);
    const video = videoRef.current;
    if (video) {
      const wasPlaying = isPlaying || (!video.paused && !video.ended);
      video.pause();
      video.removeAttribute('src'); // clean buffer release
      video.load();

      video.poster = VOICE_AGENTS[idx].img;
      video.src = VOICE_AGENTS[idx].video;
      video.load();

      // Wait for buffer readiness to eliminate audio-ahead video-freeze race conditions
      const onCanPlay = () => {
        video.removeEventListener('canplay', onCanPlay);
        if (wasPlaying) {
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise.catch(err => console.log('Autoplay prevented:', err));
          }
        }
      };
      video.addEventListener('canplay', onCanPlay, { once: true });
    }
  };

  const startCall = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
    } catch {
      // Audio context fallback
    }

    setIsPlaying(true);
    setElapsedTime(0);
    setVisibleDialogue([]);
    startTimeRef.current = Date.now();

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    if (videoRef.current) {
      if (videoRef.current.paused || videoRef.current.ended) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const stopCall = () => {
    setIsPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
        oscillatorRef.current.disconnect();
      } catch {
        // Ignored
      }
      oscillatorRef.current = null;
    }
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  };

  // Main playback timer loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const current = Date.now() - startTimeRef.current;
      setElapsedTime(current);

      if (current >= totalDuration) {
        stopCall();
        return;
      }

      const updatedLines: Array<{ speaker: 'AI Agent' | 'Caller'; text: string; fullText: string; isStreaming: boolean }> = [];

      dialogue.forEach((line) => {
        if (current >= line.delayMs) {
          const progress = Math.min(1, (current - line.delayMs) / line.durationMs);
          const charsCount = Math.floor(progress * line.text.length);
          const isStreaming = progress < 1;
          updatedLines.push({
            speaker: line.speaker,
            text: line.text.substring(0, charsCount),
            fullText: line.text,
            isStreaming,
          });
        }
      });

      setVisibleDialogue(updatedLines);
    }, 40);

    timerRef.current = interval as unknown as NodeJS.Timeout;

    return () => clearInterval(interval);
  }, [isPlaying, dialogue, totalDuration]);

  // Canvas visualizer animation with viewport-based pausing and mobile adaptation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let waveOffset = 0;
    let isVisible = false;

    const draw = () => {
      const isMobile = window.innerWidth < 768;
      if (!isVisible || (isMobile && !isPlaying)) return;

      const width = canvas.parentElement?.clientWidth || (isMobile ? 320 : 600);
      const height = 140;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;

      ctx.clearRect(0, 0, width, height);

      // Background subtle gradient
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#101010');
      bgGrad.addColorStop(1, '#0C0C0C');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Center baseline
      ctx.strokeStyle = 'rgba(184, 134, 11, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      const numBars = isMobile ? 28 : 48;
      const barWidth = Math.max(3, width / numBars - 4);

      if (isPlaying) {
        waveOffset += 0.08;

        // Draw dynamic frequency bars
        for (let i = 0; i < numBars; i++) {
          const x = i * (barWidth + 4) + 2;
          const distFromCenter = Math.abs(i - numBars / 2) / (numBars / 2);
          const bellCurve = Math.cos(distFromCenter * (Math.PI / 2));

          const noise = Math.sin(i * 0.4 + waveOffset * 2) * Math.cos(i * 0.2 * waveOffset);
          const amplitude = Math.max(8, (noise * 0.5 + 0.5) * 50 * bellCurve + Math.sin(waveOffset * 3) * 8);

          const barGrad = ctx.createLinearGradient(0, height / 2 - amplitude, 0, height / 2 + amplitude);
          barGrad.addColorStop(0, '#FFF7D6');
          barGrad.addColorStop(0.3, '#E8B923');
          barGrad.addColorStop(0.7, '#B8860B');
          barGrad.addColorStop(1, '#785203');

          ctx.fillStyle = barGrad;
          ctx.beginPath();
          ctx.roundRect(x, height / 2 - amplitude, barWidth, amplitude * 2, 3);
          ctx.fill();
        }

        // Draw glowing oscilloscope ribbon line across
        ctx.beginPath();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = 'rgba(255, 247, 214, 0.85)';
        ctx.shadowColor = '#B8860B';
        ctx.shadowBlur = 12;

        const step = isMobile ? 5 : 3;
        for (let x = 0; x < width; x += step) {
          const y = height / 2 + Math.sin((x * 0.02) + waveOffset * 3) * 20 * Math.sin(waveOffset);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.shadowBlur = 0; // reset
      } else {
        // Idle gentle waveform
        for (let i = 0; i < numBars; i++) {
          const x = i * (barWidth + 4) + 2;
          const barGrad = ctx.createLinearGradient(0, height / 2 - 4, 0, height / 2 + 4);
          barGrad.addColorStop(0, 'rgba(184, 134, 11, 0.4)');
          barGrad.addColorStop(1, 'rgba(184, 134, 11, 0.15)');
          ctx.fillStyle = barGrad;
          ctx.beginPath();
          ctx.roundRect(x, height / 2 - 3, barWidth, 6, 2);
          ctx.fill();
        }
      }

      animationFrameRef.current = requestAnimationFrame(draw);
    };

    // Viewport-based pausing via IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!isVisible) {
              isVisible = true;
              animationFrameRef.current = requestAnimationFrame(draw);
            }
          } else {
            if (isVisible) {
              isVisible = false;
              if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
            }
          }
        });
      },
      { threshold: 0.05 }
    );

    const sectionEl = document.getElementById('voice-demo') || canvas;
    observer.observe(sectionEl);

    return () => {
      isVisible = false;
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      observer.disconnect();
    };
  }, [isPlaying]);

  const formatSeconds = (ms: number) => {
    const totalSec = Math.floor(ms / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <section id="voice-demo" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0B0B0B] relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141414] border border-[#B8860B]/30 text-xs text-[#E8B923] font-semibold tracking-wide mb-3">
            <i className="fa-solid fa-headset text-[11px]"></i>
            <span>Interactive Neural Voice Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 font-heading">
            Live AI Voice Calling <span className="gold-gradient-text">Agent Visualizer</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Listen to our autonomous voice agents qualify inbound callers and set high-ticket sales appointments in real time with human-grade prosody.
          </p>
        </div>

        {/* Outer Visualizer Card */}
        <div className="rounded-2xl bg-[#141414]/80 border-2 border-[#B8860B]/40 shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden">
          {/* Top Control Bar with Tabs */}
          <div className="p-4 sm:p-6 border-b border-[#B8860B]/20 bg-[#111111] flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Scenario Segmented Tabs */}
            <div className="flex items-center p-1.5 bg-[#1B1B1B] rounded-xl border border-neutral-800 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => handleTabChange('inbound')}
                className={`flex-1 sm:flex-none px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 ${
                  activeTab === 'inbound'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black shadow-md font-bold'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                <i className="fa-solid fa-phone-arrow-down-left text-[11px]"></i>
                <span>Inbound Support & Booking</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange('outbound')}
                className={`flex-1 sm:flex-none px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap flex items-center justify-center gap-2 ${
                  activeTab === 'outbound'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black shadow-md font-bold'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                <i className="fa-solid fa-phone-arrow-up-right text-[11px]"></i>
                <span>Outbound Appointment Sales</span>
              </button>
            </div>

            {/* Play / Pause Action Button */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={isPlaying ? stopCall : startCall}
                className={`w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg cursor-pointer ${
                  isPlaying
                    ? 'bg-red-950/80 border border-red-600 text-red-300 hover:bg-red-900'
                    : 'bg-gradient-to-r from-[#D4AF37] via-[#B8860B] to-[#996515] text-black hover:shadow-[0_0_25px_rgba(184,134,11,0.4)]'
                }`}
              >
                <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'} text-xs`}></i>
                <span>{isPlaying ? 'Pause Sample Call' : 'Play Sample Call'}</span>
              </button>
            </div>
          </div>

          {/* Telemetry Status Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 px-6 py-3 bg-[#0D0D0D] border-b border-[#B8860B]/15 text-xs">
            <div className="flex items-center gap-2 text-[#A1A1AA]">
              <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-emerald-400 animate-ping' : 'bg-neutral-600'}`}></span>
              <span>Status: <strong className="text-white">{isPlaying ? 'Live Streaming' : 'Standby'}</strong></span>
            </div>
            <div className="flex items-center gap-2 text-[#A1A1AA]">
              <i className="fa-solid fa-bolt text-[#E8B923]"></i>
              <span>Speech Latency: <strong className="text-white">{currentAgent.latency}</strong></span>
            </div>
            <div className="flex items-center gap-2 text-[#A1A1AA]">
              <i className="fa-solid fa-clock text-[#E8B923]"></i>
              <span>Duration: <strong className="text-white font-mono">{formatSeconds(elapsedTime)}</strong></span>
            </div>
            <div className="flex items-center gap-2 text-[#A1A1AA]">
              <i className="fa-solid fa-brain text-[#E8B923]"></i>
              <span>Intent: <strong className="text-[#E8B923]">Appointment Set</strong></span>
            </div>
          </div>

          {/* Interactive Player Grid: Left Telephony Video + Waveform, Right Live Transcription */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6 bg-[#0E0E0E]">
            {/* Left 5 Cols: Autonomous Telephony Video Viewport & Waveform */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* Telephony Video Player Container */}
              <div className="relative rounded-xl overflow-hidden border border-[#B8860B]/30 bg-[#000000] shadow-lg aspect-video flex items-center justify-center">
                <video
                  ref={videoRef}
                  id="agentVideo"
                  controls
                  playsInline
                  preload="metadata"
                  crossOrigin="anonymous"
                  style={{
                    transform: 'translateZ(0)',
                    backfaceVisibility: 'hidden',
                    perspective: '1000px',
                    willChange: 'transform',
                  }}
                  poster={currentAgent.img}
                  src={currentAgent.video}
                  className="w-full h-full object-cover"
                >
                  Your browser does not support the video tag.
                </video>

                {/* Overlaid Badge */}
                <div className="absolute top-2.5 left-2.5 flex items-center gap-2 text-[10px] text-white bg-black/80 px-2 py-0.5 rounded border border-white/10 pointer-events-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="font-mono tracking-wider">{currentAgent.shortName} // LIVE STREAM</span>
                </div>
              </div>

              {/* Canvas Waveform Container */}
              <div className="relative w-full h-28 rounded-xl overflow-hidden border border-[#B8860B]/20 shadow-inner">
                <canvas ref={canvasRef} className="w-full h-full block" />
                <div className="absolute top-2 left-3 flex items-center gap-1.5 text-[10px] text-[#A1A1AA] bg-[#0B0B0B]/80 px-2 py-0.5 rounded border border-white/5">
                  <i className="fa-solid fa-wave-square text-[#E8B923]"></i>
                  <span>MIPZORA Acoustic Neural Waveform (48kHz)</span>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Live Streaming Dialogue Transcription Box */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-xl bg-[#121212] border border-[#B8860B]/20 p-4 sm:p-5">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#E8B923] flex items-center gap-2">
                    <i className="fa-solid fa-comment-dots"></i>
                    <span>Real-Time Streaming Dialogue Transcription</span>
                  </h3>
                  <span className="text-[11px] text-[#71717A]">Bi-directional Bilingual Synthesis</span>
                </div>

                <div className="space-y-3.5 min-h-[200px] max-h-[280px] overflow-y-auto p-3.5 rounded-xl bg-[#0A0A0A] border border-neutral-800/80">
                  {visibleDialogue.length === 0 ? (
                    <div className="h-44 flex flex-col items-center justify-center text-center text-[#71717A]">
                      <div className="w-12 h-12 rounded-full bg-[#181818] border border-[#B8860B]/20 flex items-center justify-center text-[#B8860B] mb-2">
                        <i className="fa-solid fa-phone text-lg"></i>
                      </div>
                      <p className="text-sm font-medium text-neutral-400">Click &ldquo;Play Sample Call&rdquo; to launch interactive simulation</p>
                      <p className="text-xs text-neutral-600 mt-1">Live voice dialogue and transcription will stream here character-by-character</p>
                    </div>
                  ) : (
                    visibleDialogue.map((line, idx) => {
                      const isAgent = line.speaker === 'AI Agent';
                      return (
                        <div
                          key={idx}
                          className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                            isAgent
                              ? 'bg-[#18150D]/90 border-[#B8860B]/40 text-left'
                              : 'bg-[#181818]/80 border-neutral-800 text-left'
                          }`}
                        >
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                              isAgent
                                ? 'bg-gradient-to-br from-[#D4AF37] to-[#B8860B] text-black shadow-md'
                                : 'bg-neutral-800 text-neutral-300 border border-neutral-700'
                            }`}
                          >
                            {isAgent ? <i className="fa-solid fa-robot"></i> : <i className="fa-solid fa-user"></i>}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-xs font-bold ${isAgent ? 'text-[#E8B923]' : 'text-neutral-300'}`}>
                                {line.speaker}
                              </span>
                              {line.isStreaming && (
                                <span className="inline-block w-2 h-2 rounded-full bg-[#E8B923] animate-pulse"></span>
                              )}
                            </div>
                            <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-sans">
                              {line.text}
                              {line.isStreaming && <span className="inline-block w-1.5 h-3.5 ml-1 bg-[#E8B923] animate-pulse"></span>}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Bottom Summary Callout */}
              <div className="mt-4 p-3 rounded-lg bg-[#181818] border border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A1A1AA]">
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-circle-check text-emerald-400"></i>
                  <span>Automated CRM Sync: <strong>HubSpot / GoHighLevel / WhatsApp API</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-language text-[#E8B923]"></i>
                  <span>Supported: <strong>English, Urdu, &amp; Roman Urdu</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Robot Personas Selection Row at Bottom */}
          <div className="p-4 sm:p-5 bg-[#111111] border-t border-[#B8860B]/20">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#E8B923] flex items-center gap-1.5">
                <i className="fa-solid fa-microchip text-[10px]"></i>
                <span>Select Active Robot Persona</span>
              </span>
              <span className="text-[11px] text-[#71717A] font-mono">0{selectedAgentIdx + 1} / 05</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {VOICE_AGENTS.map((agent, idx) => (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => selectAgent(idx)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                    idx === selectedAgentIdx
                      ? 'bg-[#1D180E] border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.25)]'
                      : 'bg-[#151515] border-white/5 hover:border-[#B8860B]/40 hover:bg-[#1A1A1A]'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <img
                      src={agent.img}
                      alt={agent.shortName}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-8 h-8 rounded-lg object-cover border ${
                        idx === selectedAgentIdx ? 'border-[#FFD700]' : 'border-neutral-700'
                      }`}
                    />
                    <div className="overflow-hidden">
                      <div className={`text-xs font-bold truncate ${idx === selectedAgentIdx ? 'text-[#FFD700]' : 'text-white'}`}>
                        {agent.shortName}
                      </div>
                      <div className="text-[9px] text-[#A1A1AA] font-mono">{agent.latency}</div>
                    </div>
                  </div>
                  <div className="text-[10px] text-[#71717A] line-clamp-1">{agent.role}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};