import React, { useEffect, useRef } from 'react';

export const HeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let isRunning = true;
    let isVisible = true;
    let isPageHidden = document.hidden;

    let width = 0;
    let height = 0;
    let isMobile = window.innerWidth < 768;

    const mouse = {
      x: -1000,
      y: -1000,
      radius: 130,
    };

    const goldColors = [
      'rgba(232, 185, 35, ',
      'rgba(184, 134, 11, ',
      'rgba(212, 175, 55, ',
      'rgba(212, 212, 216, ',
    ];

    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      baseAlpha: number;
    }> = [];

    const createParticles = (w: number, h: number, mobile: boolean) => {
      const maxParticles = mobile ? 22 : 65;
      const count = Math.min(Math.max(Math.floor((w * h) / 26000), 14), maxParticles);
      const list = [];
      for (let i = 0; i < count; i++) {
        const baseAlpha = Math.random() * 0.4 + 0.15;
        list.push({
          x: Math.random() * Math.max(w, 1),
          y: Math.random() * Math.max(h, 1),
          vx: (Math.random() - 0.5) * (mobile ? 0.3 : 0.45),
          vy: (Math.random() - 0.5) * (mobile ? 0.3 : 0.45),
          size: Math.random() * (mobile ? 1.6 : 2.1) + 1,
          color: goldColors[Math.floor(Math.random() * goldColors.length)],
          alpha: baseAlpha,
          baseAlpha,
        });
      }
      return list;
    };

    const syncSize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const nextW = Math.max(1, Math.floor(rect.width || window.innerWidth));
      const nextH = Math.max(1, Math.floor(rect.height || window.innerHeight));
      const nextMobile = window.innerWidth < 768;

      if (nextW !== width || nextH !== height || nextMobile !== isMobile) {
        width = nextW;
        height = nextH;
        isMobile = nextMobile;
        // Cap DPR on mobile to 1.5 to prevent heavy pixel fill rates
        const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        particles = createParticles(width, height, isMobile);
      }
    };

    syncSize();

    let lastFrameTime = 0;
    const targetFrameInterval = isMobile ? 1000 / 30 : 1000 / 60;

    const render = (now: number) => {
      if (!isRunning || !isVisible || isPageHidden) {
        animationFrameId = 0;
        return;
      }

      const interval = isMobile ? 1000 / 30 : 1000 / 60;
      if (now - lastFrameTime < interval) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }
      lastFrameTime = now - ((now - lastFrameTime) % targetFrameInterval);

      ctx.clearRect(0, 0, width, height);

      const maxDist = isMobile ? 75 : 115;
      const maxDistSq = maxDist * maxDist;

      // Connect nearby particles without calling Math.sqrt unless within squared distance
      if (!isMobile || particles.length <= 24) {
        for (let i = 0; i < particles.length; i++) {
          const p1 = particles[i];
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < maxDistSq) {
              const dist = Math.sqrt(distSq);
              const lineAlpha = (1 - dist / maxDist) * (isMobile ? 0.11 : 0.15);
              ctx.beginPath();
              ctx.strokeStyle = `rgba(184, 134, 11, ${lineAlpha})`;
              ctx.lineWidth = 0.7;
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      }

      const mouseRadiusSq = mouse.radius * mouse.radius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!isMobile) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < mouseRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (mouse.radius - dist) / mouse.radius;
            p.x -= (dx / dist) * force * 1.4;
            p.y -= (dy / dist) * force * 1.4;
            p.alpha = Math.min(p.baseAlpha + 0.35, 0.88);
          } else {
            p.alpha = p.baseAlpha;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        else if (p.x > width) p.x = 0;

        if (p.y < 0) p.y = height;
        else if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (!animationFrameId && isRunning && isVisible && !isPageHidden) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const stopLoop = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const handleResize = () => {
      syncSize();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isMobile) return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleVisibilityChange = () => {
      isPageHidden = document.hidden;
      if (isPageHidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry && entry.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);
    }

    startLoop();

    return () => {
      isRunning = false;
      stopLoop();
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hero-particles-canvas absolute inset-0 w-full h-full pointer-events-none z-[2]"
    />
  );
};