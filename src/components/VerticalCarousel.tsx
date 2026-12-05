import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const VerticalCarousel: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track) return;

    // Reset children to original 7 cards before cloning
    while (track.children.length > 7) {
      track.removeChild(track.lastChild!);
    }

    const originalCards = Array.from(track.children) as HTMLElement[];
    if (!originalCards.length) return;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    // Duplicate cards for endless loop without eager duplicate media preloading
    originalCards.forEach((card) => {
      const clone = card.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('video').forEach((v) => {
        v.removeAttribute('autoplay');
        v.preload = 'none';
      });
      clone.querySelectorAll('img').forEach((img) => {
        img.loading = 'lazy';
        img.decoding = 'async';
      });
      track.appendChild(clone);
    });

    let isCarouselVisible = false;
    const dwCleanupFns: Array<() => void> = [];

    // Initialize Three.js 3D Glass Refraction Cube on DesignWorld canvases
    const canvases = track.querySelectorAll<HTMLCanvasElement>('.designworld-canvas');
    canvases.forEach((dwCanvas) => {
      if (!dwCanvas || dwCanvas.dataset.threeInit === 'true') return;
      dwCanvas.dataset.threeInit = 'true';

      try {
        const renderer = new THREE.WebGLRenderer({ canvas: dwCanvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(440, 260);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, 440 / 260, 0.1, 100);
        camera.position.set(0, 0, 10);

        // 2D Canvas Texture for "EXPLORE NEW IDEAS" Background
        const textCanvas = document.createElement('canvas');
        textCanvas.width = 512;
        textCanvas.height = 512;
        const ctx = textCanvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, 512, 512);
          ctx.fillStyle = '#e9e9e9';
          ctx.font = '800 68px Poppins, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('EXPLORE', 256, 180);
          ctx.fillText('NEW', 256, 260);
          ctx.fillText('IDEAS', 256, 340);
        }

        const bgTexture = new THREE.CanvasTexture(textCanvas);
        const bgQuad = new THREE.Mesh(
          new THREE.PlaneGeometry(8, 8),
          new THREE.MeshBasicMaterial({ map: bgTexture })
        );
        bgQuad.position.z = -2;
        scene.add(bgQuad);

        // Glass Mesh Cuboid
        const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
        const glassMaterial = new THREE.MeshPhysicalMaterial({
          roughness: 0.05,
          transmission: 0.95,
          thickness: 1.2,
          ior: 1.5,
          color: new THREE.Color('#FFFFFF')
        });
        const cube = new THREE.Mesh(geometry, glassMaterial);
        scene.add(cube);

        const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
        scene.add(ambientLight);
        const dirLight = new THREE.DirectionalLight(0xffd700, 2.5);
        dirLight.position.set(5, 5, 5);
        scene.add(dirLight);
        const dirLight2 = new THREE.DirectionalLight(0xffffff, 2.0);
        dirLight2.position.set(-5, -5, 5);
        scene.add(dirLight2);

        let dwRafId: number | null = null;
        const animateDW = () => {
          if (isMobile || !isCarouselVisible) {
            dwRafId = null;
            return;
          }
          dwRafId = requestAnimationFrame(animateDW);
          cube.rotation.x += 0.01;
          cube.rotation.y += 0.015;
          renderer.render(scene, camera);
        };
        (dwCanvas as HTMLCanvasElement & { __resumeDW?: () => void }).__resumeDW = () => {
          if (isCarouselVisible && dwRafId === null) {
            dwRafId = requestAnimationFrame(animateDW);
          }
        };
        renderer.render(scene, camera);
        dwCleanupFns.push(() => {
          if (dwRafId !== null) {
            cancelAnimationFrame(dwRafId);
            dwRafId = null;
          }
        });
      } catch (err) {
        console.warn('Three.js DesignWorld error:', err);
      }
    });

    const allCards = Array.from(track.children) as HTMLElement[];
    const cardGap = 28;
    const cardHeight = 260 + cardGap; // 288px vertical height per card
    const originalCount = originalCards.length;
    let currentStep = 0;
    let isResetting = false;

    const updateFocus = (activeIdx: number) => {
      allCards.forEach((card, idx) => {
        const video = card.querySelector('video');
        if (idx === activeIdx) {
          card.classList.add('active');
          if (video && isCarouselVisible) {
            video.currentTime = 0;
            video.play().catch(() => {});
          }
        } else {
          card.classList.remove('active');
          if (video && !video.paused) {
            video.pause();
          }
        }
      });
    };

    let carouselObserver: IntersectionObserver | null = null;
    if (viewport && 'IntersectionObserver' in window) {
      carouselObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          isCarouselVisible = entry.isIntersecting;
          if (isCarouselVisible) {
            track.querySelectorAll<HTMLCanvasElement & { __resumeDW?: () => void }>('.designworld-canvas').forEach((c) => {
              if (typeof c.__resumeDW === 'function') c.__resumeDW();
            });
            const activeIdx = (currentStep + 1) % allCards.length;
            updateFocus(activeIdx);
          } else {
            allCards.forEach((card) => {
              const v = card.querySelector('video');
              if (v && !v.paused) v.pause();
            });
          }
        },
        { rootMargin: '200px 0px', threshold: 0.01 }
      );
      carouselObserver.observe(viewport);
    } else {
      isCarouselVisible = true;
      track.querySelectorAll<HTMLCanvasElement & { __resumeDW?: () => void }>('.designworld-canvas').forEach((c) => {
        if (typeof c.__resumeDW === 'function') c.__resumeDW();
      });
    }

    const applyStep = (instantReset = false) => {
      const offset = -currentStep * cardHeight;
      if (instantReset) {
        track.style.transition = 'none';
        track.style.transform = `translateY(${offset}px)`;
      } else {
        track.style.transition = 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
        track.style.transform = `translateY(${offset}px)`;
      }

      const activeIdx = (currentStep + 1) % allCards.length;
      updateFocus(activeIdx);

      if (currentStep >= originalCount && !instantReset) {
        isResetting = true;
        setTimeout(() => {
          track.style.transition = 'none';
          currentStep = 0;
          track.style.transform = `translateY(0px)`;
          isResetting = false;
        }, 360);
      }
    };

    const stepCarousel = () => {
      if (isResetting) return;
      currentStep++;
      applyStep(false);
    };

    const stepCarouselBack = () => {
      if (isResetting) return;
      if (currentStep <= 0) {
        currentStep = originalCount - 1;
        applyStep(true);
        return;
      }
      currentStep--;
      applyStep(false);
    };

    // Initial setup trigger
    applyStep(false);

    // Card click jump
    allCards.forEach((card, idx) => {
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => {
        currentStep = (idx - 1 + originalCount) % originalCount;
        applyStep(false);
      });
    });

    // Continuous auto-cycle: 1.8 seconds per card move (desktop only)
    let intervalId: ReturnType<typeof setInterval> | undefined = isMobile ? undefined : setInterval(stepCarousel, 1800);

    // Hover pause and wheel control
    if (viewport) {
      const handleMouseEnter = () => clearInterval(intervalId);
      const handleMouseLeave = () => {
        if (intervalId) clearInterval(intervalId);
        if (!isMobile) intervalId = setInterval(stepCarousel, 1800);
      };
      let wheelDebounce = 0;
      const handleWheel = (e: WheelEvent) => {
        const now = Date.now();
        if (now - wheelDebounce < 250) return;
        if (Math.abs(e.deltaY) > 20) {
          e.preventDefault();
          wheelDebounce = now;
          if (e.deltaY > 0) {
            stepCarousel();
          } else {
            stepCarouselBack();
          }
        }
      };

      viewport.addEventListener('mouseenter', handleMouseEnter);
      viewport.addEventListener('mouseleave', handleMouseLeave);
      viewport.addEventListener('wheel', handleWheel, { passive: false });

      return () => {
        clearInterval(intervalId);
        if (carouselObserver) carouselObserver.disconnect();
        dwCleanupFns.forEach((fn) => fn());
        viewport.removeEventListener('mouseenter', handleMouseEnter);
        viewport.removeEventListener('mouseleave', handleMouseLeave);
        viewport.removeEventListener('wheel', handleWheel);
      };
    }

    return () => {
      clearInterval(intervalId);
      if (carouselObserver) carouselObserver.disconnect();
      dwCleanupFns.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="right-column-viewport" id="viewport" ref={viewportRef}>
      <div className="carousel-track" ref={trackRef} id="carouselTrack">
        {/* CARD 1: ATELIER UNIT */}
        <div className="card-shell">
          <div className="card-shell-inner">
            <div className="card-atelier">
              <video
                muted
                loop
                playsInline
                preload="none"
                poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/82e7eb75-c65f-490a-99b5-f3d1cad54200.webp"
              >
                <source
                  src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261005_143740_52dbf3ef-ea20-4594-a1ad-91d6c2970159.mp4"
                  type="video/mp4"
                />
              </video>
              <div className="atelier-overlay">
                <div className="atelier-top">
                  <div className="atelier-logo">ATELIER UNIT</div>
                  <div className="atelier-tagline">
                    Craftwork &amp; brand systems.<br />Milano, EST 2013
                  </div>
                </div>
                <div>
                  <div className="atelier-headline">
                    CRAFTWORK,<br />TECHNOLOGY,<br />DESIGN
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CARD 2: SELLIX */}
        <div className="card-shell">
          <div className="card-shell-inner">
            <div className="card-sellix">
              <video
                muted
                loop
                playsInline
                preload="none"
                poster="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/82e7eb75-c65f-490a-99b5-f3d1cad54200.webp"
              >
                <source
                  src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_104036_bd6924f6-3c8e-417e-8465-6d03c8c2e9e6.mp4"
                  type="video/mp4"
                />
              </video>
              <div className="sellix-overlay">
                <div className="sellix-logo">Sellix</div>
                <div>
                  <div className="sellix-h1">
                    Cross-border<br />finance
                  </div>
                  <p className="sellix-sub">
                    Accept payments, manage and custody your assets with ease.
                  </p>
                </div>
                <a href="#contact" className="sellix-btn">
                  Get Started →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* CARD 3: VEYRA */}
        <div className="card-shell">
          <div className="card-shell-inner">
            <div className="card-veyra">
              <div className="veyra-img-wrapper">
                <img
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  src="https://raw.githubusercontent.com/amirmushichge/veyra-interactive-car/v1.0.0/public/media/exterior-polished.png"
                  alt="VEYRA Electric Vehicle"
                />
              </div>
              <div className="veyra-header">
                <div className="veyra-wordmark">VEYRA</div>
                <div className="veyra-sub">Electric, inside out.</div>
              </div>
              <div className="veyra-hotspot">+</div>
              <div className="veyra-footer">
                <span>Electric drive</span>
                <span>Battery architecture</span>
                <span>Body finishes</span>
              </div>
            </div>
          </div>
        </div>

        {/* CARD 4: JACK 3D CREATOR */}
        <div className="card-shell">
          <div className="card-shell-inner">
            <div className="card-jack">
              <div className="jack-bg-title">HI, I'M JACK</div>
              <img
                className="jack-portrait"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
                alt="Jack Portrait"
              />
              <div className="jack-bottom">
                <div className="jack-desc">A 3D Creator driven by crafting striking projects</div>
                <a href="#contact" className="jack-btn">
                  Contact Me
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* CARD 5: CREATIVE STUDIO FOOTER */}
        <div className="card-shell">
          <div className="card-shell-inner">
            <div className="card-studio">
              <video
                className="studio-video"
                muted
                loop
                playsInline
                preload="none"
                crossOrigin="anonymous"
                style={{
                  transform: 'translateZ(0)',
                  backfaceVisibility: 'hidden',
                  willChange: 'transform',
                }}
              >
                <source
                  src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260908_073327_03643c0a-db33-417a-ae8f-4a39259c7f9c.mp4"
                  type="video/mp4"
                />
              </video>
              <div className="studio-overlay">
                <div>
                  <span className="studio-tag">have a fresh idea?</span>
                  <div className="studio-head">
                    imagination<br />meets craft
                  </div>
                </div>
                <svg className="studio-logo-svg" viewBox="0 0 169 40">
                  <path d="M12.4 28.8c-3.1 0-5.4-1.8-5.4-4.8 0-4.2 4.1-7.1 11.2-7.1h2.8v-1.2c0-2.3-1.6-3.6-4.2-3.6-2.2 0-4.3.8-6.1 2.1l-1.5-2.8c2.3-1.7 5.2-2.7 8.5-2.7 4.8 0 7.8 2.5 7.8 6.9v12h-3.4v-2.8c-1.3 2-3.8 3.3-6.9 3.3zm2.3-3.2c2.6 0 4.6-1.4 4.6-3.7v-2.1h-2.3c-4.4 0-7.2 1.7-7.2 4.3 0 1.8 1.4 2.8 3.5 2.8z" />
                </svg>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, fontWeight: 700 }}>
                  <span>let's team up!</span>
                  <span>Say hey →</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CARD 6: MIPZORA AI TELEPHONY */}
        <div className="card-shell">
          <div className="card-shell-inner">
            <div className="card-telephony">
              <div>
                <span className="telephony-badge">AUTONOMOUS VOICE INTELLIGENCE</span>
                <div className="telephony-title">Neural Voice Telephony Agents</div>
              </div>
              <p className="telephony-desc">
                Zero-latency human-grade voice callers trained on Pakistani enterprise vernacular. Resolves complex inquiries and books calendar meetings autonomously.
              </p>
              <div className="telephony-pills">
                <span>⚡ &lt;400ms Turnaround</span>
                <span>24/7/365 Coverage</span>
              </div>
            </div>
          </div>
        </div>

        {/* CARD 7: DESIGN WORLD 3D REFRACTION CUBE */}
        <div className="card-shell">
          <div className="card-shell-inner">
            <div className="card-designworld">
              <canvas className="designworld-canvas" id="designWorldCanvas"></canvas>
              <div className="designworld-ui">
                <div className="designworld-nav">
                  <span>DesignWorld</span>
                  <span>Portfolio</span>
                </div>
                <div className="designworld-bottom">
                  <div className="designworld-tag">
                    Let's Build the<br />
                    <strong>Future of Design.</strong>
                  </div>
                  <div className="designworld-count">07</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerticalCarousel;
