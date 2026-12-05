import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { VerticalCarousel } from './VerticalCarousel';

interface ServicesSectionProps {
  onOpenBooking?: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = () => {
  const fullText = "Built on battle-tested engineering designed for total client trust and unquestionable belief. We deliver 100% transparent execution with zero hidden complexityâ€”clear, honest, and understandableâ€”instilling unshakable confidence through guaranteed performance and measurable results.";
  const [typedText, setTypedText] = useState("");

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia('(max-width: 768px)').matches) { setTypedText(fullText); return; }
    let charIndex = 0;
    const interval = setInterval(() => {
      if (charIndex < fullText.length) {
        setTypedText(fullText.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(interval);
      }
    }, 22);

    return () => clearInterval(interval);
  }, []);

  // Three.js GPU Particle Cloud & Fluid Simulation
  useEffect(() => {
    if (window.matchMedia('(max-width: 768px)').matches) return;
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const getDims = () => {
      const rect = section.getBoundingClientRect();
      const w = Math.max(rect.width, section.clientWidth, window.innerWidth);
      const h = Math.max(rect.height, section.clientHeight, 900);
      return { w, h };
    };
    let { w: width, h: height } = getDims();

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    const camera = new THREE.OrthographicCamera(
      -width / 2,
      width / 2,
      height / 2,
      -height / 2,
      0.1,
      1000
    );
    camera.position.z = 500;

    const isMobile = window.innerWidth < 768;
    const maxDpr = isMobile ? 1.5 : 2.0;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: false,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    } catch {
      return;
    }

    // 2. High-Resolution Radial Glow Sprite (512x512 on Desktop/PC for dense, ultra-crisp optics)
    const texRes = isMobile ? 128 : 512;
    const pCanvas = document.createElement('canvas');
    pCanvas.width = texRes;
    pCanvas.height = texRes;
    const pCtx = pCanvas.getContext('2d');
    if (pCtx) {
      const center = texRes / 2;
      const grad = pCtx.createRadialGradient(center, center, 0, center, center, center);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.15, 'rgba(255, 247, 214, 0.98)');
      grad.addColorStop(0.38, 'rgba(255, 223, 64, 0.88)');
      grad.addColorStop(0.62, 'rgba(255, 234, 128, 0.45)');
      grad.addColorStop(0.82, 'rgba(255, 215, 0, 0.12)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      pCtx.fillStyle = grad;
      pCtx.beginPath();
      pCtx.arc(center, center, center, 0, Math.PI * 2);
      pCtx.fill();
    }
    const particleTexture = new THREE.CanvasTexture(pCanvas);
    particleTexture.generateMipmaps = true;

    // 3. High-Luminance Radiant Gold & Warm White Palette (Light, Vivid & Crisp)
    const luminousPalette = [
      new THREE.Color('#FFFFFF'), // Pure radiant diamond core
      new THREE.Color('#FFF7D6'), // Luminous warm white / champagne
      new THREE.Color('#FFEA80'), // Soft glowing amber highlight
      new THREE.Color('#FFDF40'), // Bright radiant gold
      new THREE.Color('#FFE566'), // Vivid electric sun gold
    ];

    // 4. Sample Raster Coordinates Separated Per Letter for the Clean Legible Word "MIPZORA"
    const sampleMipzoraPoints = (w: number) => {
      const chars = ['M', 'I', 'P', 'Z', 'O', 'R', 'A'];
      // Scaled up font size: large, prominent, and impactful
      const fontSize = isMobile
        ? Math.min(Math.max(w * 0.082, 38), 50)
        : Math.min(Math.max(w * 0.055, 60), 78);
      const charSpacing = isMobile ? Math.max(fontSize * 0.28, 12) : Math.max(fontSize * 0.34, 24);

      const canvasW = Math.max(Math.floor(w * 1.2), 1400);
      const canvasH = 220;
      const offCanvas = document.createElement('canvas');
      offCanvas.width = canvasW;
      offCanvas.height = canvasH;
      const tCtx = offCanvas.getContext('2d');
      if (!tCtx) return chars.map(() => []);

      tCtx.fillStyle = '#000000';
      tCtx.fillRect(0, 0, canvasW, canvasH);
      tCtx.fillStyle = '#FFFFFF';
      tCtx.font = `900 ${fontSize}px "Space Grotesk", "Plus Jakarta Sans", "Kanit", "Arial Black", -apple-system, sans-serif`;
      tCtx.textAlign = 'center';
      tCtx.textBaseline = 'middle';

      const charWidths = chars.map((c) => tCtx.measureText(c).width);
      const totalW = charWidths.reduce((a, b) => a + b, 0) + (chars.length - 1) * charSpacing;
      let startX = (canvasW - totalW) / 2;
      const centerY = canvasH / 2;

      // Draw each letter and compute its exact bounding box
      const letterBounds: { char: string; left: number; right: number; centerX: number }[] = [];
      let curX = startX;
      for (let i = 0; i < chars.length; i++) {
        const cW = charWidths[i];
        const cCenter = curX + cW / 2;
        tCtx.fillText(chars[i], cCenter, centerY);
        letterBounds.push({
          char: chars[i],
          left: curX - 2,
          right: curX + cW + 2,
          centerX: cCenter,
        });
        curX += cW + charSpacing;
      }

      const imgData = tCtx.getImageData(0, 0, canvasW, canvasH).data;
      const step = isMobile ? 3 : 2;

      // Collect points separately per letter to guarantee 100% correct spelling, zero missing letters
      const pointsByLetter: { x: number; y: number }[][] = chars.map(() => []);

      for (let k = 0; k < letterBounds.length; k++) {
        const b = letterBounds[k];
        const minX = Math.max(0, Math.floor(b.left));
        const maxX = Math.min(canvasW - 1, Math.ceil(b.right));
        const minY = Math.max(0, Math.floor(centerY - fontSize * 0.75));
        const maxY = Math.min(canvasH - 1, Math.ceil(centerY + fontSize * 0.75));

        for (let y = minY; y <= maxY; y += step) {
          for (let x = minX; x <= maxX; x += step) {
            const idx = (y * canvasW + x) * 4;
            const alpha = imgData[idx];
            if (alpha > 60) {
              // Edge outline detection: check if neighbor is background
              const upIdx = (Math.max(0, y - step) * canvasW + x) * 4;
              const downIdx = (Math.min(canvasH - 1, y + step) * canvasW + x) * 4;
              const leftIdx = (y * canvasW + Math.max(0, x - step)) * 4;
              const rightIdx = (y * canvasW + Math.min(canvasW - 1, x + step)) * 4;

              const isOutline =
                imgData[upIdx] < 50 ||
                imgData[downIdx] < 50 ||
                imgData[leftIdx] < 50 ||
                imgData[rightIdx] < 50;

              // Keep all clean outline points; thin out interior fill into an airy, sparse grid
              if (isOutline || (x % (step * 2) === 0 && y % (step * 2) === 0)) {
                pointsByLetter[k].push({
                  x: x - canvasW / 2,
                  y: -(y - centerY),
                });
              }
            }
          }
        }
      }

      return pointsByLetter;
    };

    // 5. Initialize Particle Cloud (Sparse Airy Wordmark + Sparse Orbiting Ambient Stardust)
    const wordParticleCount = isMobile ? 350 : 770;
    const backgroundCount = isMobile ? 120 : 280;
    const particleCount = wordParticleCount + backgroundCount;

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const basePositions = new Float32Array(particleCount * 2);
    const velocities = new Float32Array(particleCount * 2);
    const velocitiesZ = new Float32Array(particleCount);
    const baseDepths = new Float32Array(particleCount);

    // Independent circular orbital motion parameters for background stardust
    const orbitRadii = new Float32Array(particleCount);
    const orbitSpeeds = new Float32Array(particleCount);
    const orbitPhases = new Float32Array(particleCount);

    const pointsByLetter = sampleMipzoraPoints(width);
    // Positioned safely near top edge with clear padding so it never touches top or intersects heading
    const wordCenterY = height / 2 - (isMobile ? 68 : 84);
    const perLetter = wordParticleCount / 7;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const i2 = i * 2;

      let targetX: number = 0;
      let targetY: number = 0;
      let targetZ: number = 0;
      const isText = i < wordParticleCount;

      if (isText) {
        const letterIdx = Math.min(6, Math.floor(i / perLetter));
        const letterPts = pointsByLetter[letterIdx];
        if (letterPts && letterPts.length > 0) {
          const idxInLetter = i % perLetter;
          const sampleIdx = Math.floor((idxInLetter * letterPts.length) / perLetter);
          const pt = letterPts[sampleIdx % letterPts.length];
          targetX = pt.x + (Math.random() - 0.5) * 0.6;
          targetY = wordCenterY + pt.y + (Math.random() - 0.5) * 0.6;
          targetZ = (Math.random() - 0.5) * 8;
        }

        orbitRadii[i] = 0;
        orbitSpeeds[i] = 0;
        orbitPhases[i] = 0;
      } else {
        // Sparse, subtle scatter of floating golden stardust points across the section
        targetX = (Math.random() - 0.5) * width * 1.15;
        targetY = (Math.random() - 0.5) * height * 1.05;
        targetZ = (Math.random() - 0.5) * 50;

        // Individual circular orbital motion: varying radius, speed, direction, and phase offset
        orbitRadii[i] = isMobile ? (8 + Math.random() * 16) : (14 + Math.random() * 26);
        orbitSpeeds[i] = (0.45 + Math.random() * 0.75) * (Math.random() > 0.5 ? 1 : -1);
        orbitPhases[i] = Math.random() * Math.PI * 2;
      }

      positions[i3] = targetX;
      positions[i3 + 1] = targetY;
      positions[i3 + 2] = targetZ;

      basePositions[i2] = targetX;
      basePositions[i2 + 1] = targetY;
      baseDepths[i] = targetZ;

      const r = Math.random();
      let col: THREE.Color;
      if (isText) {
        if (r < 0.35) col = luminousPalette[0];      // #FFFFFF (Pure diamond core)
        else if (r < 0.65) col = luminousPalette[1]; // #FFF7D6 (Luminous warm white)
        else if (r < 0.85) col = luminousPalette[2]; // #FFEA80 (Soft amber highlight)
        else col = luminousPalette[3];               // #FFDF40 (Bright radiant gold)
      } else {
        if (r < 0.40) col = luminousPalette[1];      // #FFF7D6 (Warm white stardust)
        else if (r < 0.75) col = luminousPalette[2]; // #FFEA80 (Soft amber stardust)
        else col = luminousPalette[3];               // #FFDF40 (Radiant gold stardust)
      }

      colors[i3] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: isMobile ? 5.8 : 5.0,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    // 5. Interactive Cursor Blast & Fluid Dispersion Force-Field
    let pointerX = 0;
    let pointerY = 0;
    let pointerActive = false;
    let prevPointerX: number | null = null;
    let prevPointerY: number | null = null;

    const handlePointerAction = (clientX: number, clientY: number) => {
      const rect = section.getBoundingClientRect();
      const localX = clientX - rect.left;
      const localY = clientY - rect.top;

      const targetX = localX - width / 2;
      const targetY = -(localY - height / 2);

      pointerX = targetX;
      pointerY = targetY;
      pointerActive = true;

      let pVx = 0;
      let pVy = 0;
      if (prevPointerX !== null && prevPointerY !== null) {
        pVx = targetX - prevPointerX;
        pVy = targetY - prevPointerY;
      }
      prevPointerX = targetX;
      prevPointerY = targetY;

      // Pointer velocity scaling for dynamic shockwave
      const pSpeed = Math.hypot(pVx, pVy);
      const maxSpeed = 60;
      const clampedVx = pSpeed > maxSpeed ? (pVx / pSpeed) * maxSpeed : pVx;
      const clampedVy = pSpeed > maxSpeed ? (pVy / pSpeed) * maxSpeed : pVy;

      // Blast wave radius
      const blastRadius = isMobile ? 180 : 260;
      const blastRadiusSq = blastRadius * blastRadius;

      const pos = geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const i2 = i * 2;
        const px = pos[i3];
        const py = pos[i3 + 1];

        const dx = px - targetX;
        const dy = py - targetY;
        const dSq = dx * dx + dy * dy;

        if (dSq < blastRadiusSq && dSq > 0.01) {
          const d = Math.sqrt(dSq);
          const factor = 1 - d / blastRadius;
          const blastPower = factor * factor;

          const nx = dx / d;
          const ny = dy / d;

          // Outward explosion blast + dynamic velocity impulse
          const blastImpulse = blastPower * (isMobile ? 42 : 68) + Math.min(pSpeed * 0.75 * factor, 35);
          const randomScatter = (Math.random() - 0.5) * blastPower * 18;
          const swirl = (Math.random() > 0.5 ? 1 : -1) * blastPower * 12;

          velocities[i2] += nx * blastImpulse - ny * swirl + clampedVx * 0.35 + randomScatter;
          velocities[i2 + 1] += ny * blastImpulse + nx * swirl + clampedVy * 0.35 + randomScatter;
          velocitiesZ[i] += (Math.random() - 0.5) * blastImpulse * 1.2;
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      handlePointerAction(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handlePointerAction(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onPointerLeave = () => {
      pointerActive = false;
      prevPointerX = null;
      prevPointerY = null;
    };

    section.addEventListener('mousemove', onMouseMove, { passive: true });
    section.addEventListener('touchmove', onTouchMove, { passive: true });
    section.addEventListener('mouseleave', onPointerLeave, { passive: true });

    // 6. Responsive Resize Observer with Automatic Particle Rescaling
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const newW = entry.contentRect.width;
        const newH = entry.contentRect.height;
        if (newW > 0 && newH > 0 && (Math.abs(newW - width) > 10 || Math.abs(newH - height) > 10)) {
          width = newW;
          height = newH;
          camera.left = -width / 2;
          camera.right = width / 2;
          camera.top = height / 2;
          camera.bottom = -height / 2;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height, false);

          const updatedWordY = height / 2 - (isMobile ? 68 : 84);
          const updatedPointsByLetter = sampleMipzoraPoints(width);
          const perLetter = wordParticleCount / 7;
          for (let i = 0; i < particleCount; i++) {
            const i2 = i * 2;
            if (i < wordParticleCount) {
              const letterIdx = Math.min(6, Math.floor(i / perLetter));
              const letterPts = updatedPointsByLetter[letterIdx];
              if (letterPts && letterPts.length > 0) {
                const idxInLetter = i % perLetter;
                const sampleIdx = Math.floor((idxInLetter * letterPts.length) / perLetter);
                const pt = letterPts[sampleIdx % letterPts.length];
                const jx = (Math.random() - 0.5) * 0.6;
                const jy = (Math.random() - 0.5) * 0.6;
                basePositions[i2] = pt.x + jx;
                basePositions[i2 + 1] = updatedWordY + pt.y + jy;
              }
            }
          }
        }
      }
    });
    resizeObserver.observe(section);

    // 7. Animation Loop with Fluid Physics, Independent Orbiting Background, and Viewport-Based Pausing
    let animId: number = 0;
    let isVisible = false;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible) return;
      animId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();
      const pos = geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const i2 = i * 2;
        const isText = i < wordParticleCount;

        const bx = basePositions[i2];
        const by = basePositions[i2 + 1];
        const bz = baseDepths[i];

        // Active cursor force-field bubble: repels particles away if cursor is near
        if (pointerActive) {
          const pDx = pos[i3] - pointerX;
          const pDy = pos[i3 + 1] - pointerY;
          const pDistSq = pDx * pDx + pDy * pDy;
          const repelRadius = isMobile ? 120 : 160;
          if (pDistSq < repelRadius * repelRadius && pDistSq > 1) {
            const pDist = Math.sqrt(pDistSq);
            const repelForce = (1 - pDist / repelRadius) * (isMobile ? 3.8 : 5.4);
            velocities[i2] += (pDx / pDist) * repelForce;
            velocities[i2 + 1] += (pDy / pDist) * repelForce;
          }
        }

        if (isText) {
          // Ambient silk shimmer flow field (subtle on text to preserve crisp contours)
          const flowScale = 0.012;
          const noiseAngle = Math.sin(bx * 0.002 + time * 0.38) * 2.0 + Math.cos(by * 0.002 + time * 0.32);
          velocities[i2] += Math.cos(noiseAngle) * flowScale;
          velocities[i2 + 1] += Math.sin(noiseAngle) * flowScale;

          // Spring reassembly physics: rapid, organic return forces for text wordmark
          const springK = 0.054;
          const damping = 0.885;

          const offX = bx - pos[i3];
          const offY = by - pos[i3 + 1];
          const offZ = bz - pos[i3 + 2];

          velocities[i2] = (velocities[i2] + offX * springK) * damping;
          velocities[i2 + 1] = (velocities[i2 + 1] + offY * springK) * damping;
          velocitiesZ[i] = (velocitiesZ[i] + offZ * springK) * damping;

          // Position integration
          pos[i3] += velocities[i2];
          pos[i3 + 1] += velocities[i2 + 1];
          pos[i3 + 2] += velocitiesZ[i];

          // Gentle breathing depth oscillation
          pos[i3 + 2] += Math.sin(time * 0.85 + i * 0.05) * 0.36;
        } else {
          // Independent circular orbital motion for background particles around origin coordinate (bx, by)
          const rad = orbitRadii[i];
          const spd = orbitSpeeds[i];
          const phs = orbitPhases[i];
          const orbitTargetX = bx + rad * Math.cos(time * spd + phs);
          const orbitTargetY = by + rad * Math.sin(time * spd + phs);

          // Fluid spring physics toward orbiting coordinate with organic recovery from cursor blast
          const springK = 0.085;
          const damping = 0.86;

          const offX = orbitTargetX - pos[i3];
          const offY = orbitTargetY - pos[i3 + 1];
          const offZ = bz - pos[i3 + 2];

          velocities[i2] = (velocities[i2] + offX * springK) * damping;
          velocities[i2 + 1] = (velocities[i2 + 1] + offY * springK) * damping;
          velocitiesZ[i] = (velocitiesZ[i] + offZ * springK) * damping;

          // Position integration
          pos[i3] += velocities[i2];
          pos[i3 + 1] += velocities[i2 + 1];
          pos[i3 + 2] += velocitiesZ[i];

          // Subtle background 3D depth oscillation
          pos[i3 + 2] += Math.sin(time * 0.65 + i * 0.1) * 0.6;
        }
      }
      geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    // 8. Seamless Viewport-Based Pausing (IntersectionObserver)
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!isVisible) {
              isVisible = true;
              clock.start();
              animId = requestAnimationFrame(animate);
            }
          } else {
            if (isVisible) {
              isVisible = false;
              cancelAnimationFrame(animId);
              clock.stop();
            }
          }
        });
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(section);

    // 9. Cleanup
    return () => {
      isVisible = false;
      cancelAnimationFrame(animId);
      intersectionObserver.disconnect();
      section.removeEventListener('mousemove', onMouseMove);
      section.removeEventListener('touchmove', onTouchMove);
      section.removeEventListener('mouseleave', onPointerLeave);
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      particleTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="pt-44 pb-24 px-4 sm:px-6 lg:px-8 bg-[#000000] relative overflow-hidden"
      style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#000000', paddingTop: '176px', paddingBottom: '96px' }}
    >
      {/* Background WebGL Particle Cloud & Fluid Simulation Canvas */}
      <canvas
        ref={canvasRef}
        id="section1-bg"
        className="section1-bg-canvas"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
          transform: 'translateZ(0)',
          backfaceVisibility: 'hidden',
          willChange: 'transform',
        }}
      />

      {/* Interactive Foreground Content Layer */}
      <div className="max-w-7xl mx-auto relative z-10" style={{ position: 'relative', zIndex: 10 }}>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141414] border border-[#B8860B]/30 text-xs text-[#E8B923] font-semibold tracking-wide mb-3.5">
            <i className="fa-solid fa-layer-group text-[10px]"></i>
            <span>Services & Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 font-heading">
            Two Systems. <span className="gold-gradient-text">Complete Transformation.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            We do not offer a generic laundry list of digital services. We focus on two symbiotic enterprise systems that generate measurable revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Left Column: Card 1 - Engineered Web Architecture */}
          <div className="p-8 sm:p-9 rounded-[20px] bg-[#141414]/90 backdrop-blur-sm border border-[#B8860B]/35 relative overflow-hidden flex flex-col justify-between shadow-[0_0_35px_rgba(184,134,11,0.08)] h-[680px]">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FFD700] to-[#B8860B]"></div>
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#B8860B]/15 border border-[#B8860B]/40 flex items-center justify-center text-[#FFD700] text-xl mb-6">
                <i className="fa-solid fa-laptop-code"></i>
              </div>
              <span className="text-[11px] font-mono tracking-widest text-[#E8B923] uppercase">
                ENGINEERED WEB ARCHITECTURE
              </span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-4 font-heading">
                Ultra-High-Converting Web Platforms
              </h3>
              <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed mb-6">
                Bespoke dark-luxury aesthetics designed to establish immediate market authority. Built with clean code, sub-second edge deployment, and micro-interactions that compel action.
              </p>
              <ul className="space-y-2.5 mb-5">
                <li className="flex items-center gap-2.5 text-[13px] text-neutral-300">
                  <i className="fa-solid fa-circle-check text-[#FFD700] text-xs"></i>
                  <span>Sub-second load speeds (&lt;0.6s Core Web Vitals)</span>
                </li>
                <li className="flex items-center gap-2.5 text-[13px] text-neutral-300">
                  <i className="fa-solid fa-circle-check text-[#FFD700] text-xs"></i>
                  <span>Conversion-engineered visual hierarchy & copy</span>
                </li>
                <li className="flex items-center gap-2.5 text-[13px] text-neutral-300">
                  <i className="fa-solid fa-circle-check text-[#FFD700] text-xs"></i>
                  <span>Direct WhatsApp & calendar booking funnels</span>
                </li>
              </ul>

              {/* Typewriter Animated Trust Guarantee Container */}
              <div className="services-typewriter-box">
                <p className="text-[12.5px] leading-[1.65] text-[#E5E7EB] m-0 font-sans tracking-[0.01em]">
                  <span>{typedText}</span>
                  <span className="typewriter-cursor">|</span>
                </p>
              </div>
            </div>
            <a
              href="#transformation"
              className="nav-pill-btn w-fit border-[#B8860B]/60 text-[#FFD700] text-xs py-2 px-5"
            >
              <span>Explore Before & After</span> <i className="fa-solid fa-arrow-right text-[10px]"></i>
            </a>
          </div>

          {/* Right Column: Vertical Looping Carousel */}
          <div className="h-[680px] w-full flex items-center justify-center">
            <VerticalCarousel />
          </div>
        </div>
      </div>
    </section>
  );
};

