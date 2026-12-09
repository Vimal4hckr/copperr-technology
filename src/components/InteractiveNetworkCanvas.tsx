import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
  huePhase: number;
}

interface LaserWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

interface InteractiveNetworkCanvasProps {
  className?: string;
  density?: number;
  globalListen?: boolean;
}

export function InteractiveNetworkCanvas({
  className = '',
  density = 68,
  globalListen = false,
}: InteractiveNetworkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    const waves: LaserWave[] = [];
    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      active: false,
    };
    let isVisible = true;
    let rafId = 0;
    let lastTimestamp = 0;

    const createParticle = (w: number, h: number): Particle => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 12 + Math.random() * 14; // pixels per second
      const baseVx = Math.cos(angle) * speed;
      const baseVy = Math.sin(angle) * speed;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: baseVx,
        vy: baseVy,
        baseVx,
        baseVy,
        radius: 1.2 + Math.random() * 1.25,
        huePhase: Math.random(),
      };
    };

    const syncParticlesForSize = (prevW: number, prevH: number, nextW: number, nextH: number) => {
      const areaFactor = Math.floor((nextW * nextH) / 18500);
      const targetCount = Math.max(26, Math.min(density, areaFactor));

      if (particles.length === 0 || prevW === 0 || prevH === 0) {
        particles = Array.from({ length: targetCount }, () =>
          createParticle(nextW, nextH)
        );
        return;
      }

      const scaleX = nextW / prevW;
      const scaleY = nextH / prevH;
      particles.forEach((p) => {
        p.x *= scaleX;
        p.y *= scaleY;
      });

      while (particles.length < targetCount) {
        particles.push(createParticle(nextW, nextH));
      }
      if (particles.length > targetCount) {
        particles.length = targetCount;
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const prevW = width;
      const prevH = height;
      width = Math.max(300, rect.width);
      height = Math.max(240, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncParticlesForSize(prevW, prevH, width, height);
    };

    resize();

    const triggerWave = (clientX: number, clientY: number) => {
      if (prefersReduced) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (x < -80 || y < -80 || x > rect.width + 80 || y > rect.height + 80) {
        return;
      }
      waves.push({
        x,
        y,
        radius: 6,
        maxRadius: Math.max(width, height) * 0.56,
        alpha: 0.84,
        speed: Math.max(320, Math.min(500, width * 0.34)), // px per second
      });
      if (waves.length > 6) {
        waves.shift();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      pointer.active = inside;
      if (inside) {
        if (pointer.smoothX < -5000) {
          pointer.smoothX = x;
          pointer.smoothY = y;
        }
        pointer.x = x;
        pointer.y = y;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      triggerWave(e.clientX, e.clientY);
    };

    const targetEl: Window | HTMLElement = globalListen
      ? window
      : canvas.parentElement || window;

    window.addEventListener('resize', resize);
    targetEl.addEventListener('pointermove', onPointerMove as EventListener, {
      passive: true,
    });
    targetEl.addEventListener('pointerdown', onPointerDown as EventListener, {
      passive: true,
    });
    if (!globalListen && canvas.parentElement) {
      canvas.parentElement.addEventListener('pointerleave', onPointerLeave);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReduced && rafId === 0) {
          lastTimestamp = 0;
          rafId = window.requestAnimationFrame(renderFrame);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced && rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        renderFrame(performance.now());
      } else if (!prefersReduced && isVisible && rafId === 0) {
        lastTimestamp = 0;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };
    motionQuery.addEventListener('change', handleMotionChange);

    const renderFrame = (timestamp: number) => {
      rafId = 0;
      const dt =
        lastTimestamp === 0
          ? 1 / 60
          : Math.min(0.05, Math.max(0.001, (timestamp - lastTimestamp) / 1000));
      lastTimestamp = timestamp;

      ctx.clearRect(0, 0, width, height);

      // Subtle blue and purple atmospheric lighting on dark black background
      const blueGlow = ctx.createRadialGradient(
        width * 0.24,
        height * 0.28,
        10,
        width * 0.24,
        height * 0.28,
        Math.max(width, height) * 0.56
      );
      blueGlow.addColorStop(0, 'rgba(59, 130, 246, 0.13)');
      blueGlow.addColorStop(0.55, 'rgba(37, 99, 235, 0.04)');
      blueGlow.addColorStop(1, 'rgba(5, 7, 12, 0)');
      ctx.fillStyle = blueGlow;
      ctx.fillRect(0, 0, width, height);

      const purpleGlow = ctx.createRadialGradient(
        width * 0.72,
        height * 0.65,
        10,
        width * 0.72,
        height * 0.65,
        Math.max(width, height) * 0.52
      );
      purpleGlow.addColorStop(0, 'rgba(139, 92, 246, 0.11)');
      purpleGlow.addColorStop(0.6, 'rgba(109, 40, 217, 0.03)');
      purpleGlow.addColorStop(1, 'rgba(5, 7, 12, 0)');
      ctx.fillStyle = purpleGlow;
      ctx.fillRect(0, 0, width, height);

      // Smooth pointer interpolation
      if (pointer.active) {
        const lerpFactor = 1 - Math.exp(-9 * dt);
        pointer.smoothX += (pointer.x - pointer.smoothX) * lerpFactor;
        pointer.smoothY += (pointer.y - pointer.smoothY) * lerpFactor;
      }

      // Update & draw laser waves
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.radius += w.speed * dt;
        const progress = w.radius / w.maxRadius;
        w.alpha = Math.max(0, 0.84 * Math.pow(1 - progress, 1.5));

        if (w.alpha < 0.015 || w.radius >= w.maxRadius) {
          waves.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(96, 165, 250, ${w.alpha * 0.78})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        if (w.radius > 20) {
          ctx.beginPath();
          ctx.arc(w.x, w.y, w.radius - 16, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(167, 139, 250, ${w.alpha * 0.42})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Update particles with smooth dt-normalized interpolation
      if (!prefersReduced) {
        const damping = 1 - Math.exp(-2.2 * dt);
        for (const p of particles) {
          p.vx += (p.baseVx - p.vx) * damping;
          p.vy += (p.baseVy - p.vy) * damping;

          if (pointer.active) {
            const dx = p.x - pointer.smoothX;
            const dy = p.y - pointer.smoothY;
            const dist = Math.hypot(dx, dy);
            if (dist < 175 && dist > 1) {
              const force = (1 - dist / 175) * 180 * dt;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          for (const w of waves) {
            const dx = p.x - w.x;
            const dy = p.y - w.y;
            const dist = Math.hypot(dx, dy);
            const band = Math.abs(dist - w.radius);
            if (band < 36 && dist > 1) {
              const impulse = (1 - band / 36) * w.alpha * 420 * dt;
              p.vx += (dx / dist) * impulse;
              p.vy += (dy / dist) * impulse;
            }
          }

          p.x += p.vx * dt;
          p.y += p.vy * dt;

          if (p.x < 0) {
            p.x = 0;
            p.vx = Math.abs(p.vx);
            p.baseVx = Math.abs(p.baseVx);
          } else if (p.x > width) {
            p.x = width;
            p.vx = -Math.abs(p.vx);
            p.baseVx = -Math.abs(p.baseVx);
          }

          if (p.y < 0) {
            p.y = 0;
            p.vy = Math.abs(p.vy);
            p.baseVy = Math.abs(p.baseVy);
          } else if (p.y > height) {
            p.y = height;
            p.vy = -Math.abs(p.vy);
            p.baseVy = -Math.abs(p.baseVy);
          }
        }
      }

      const maxLinkDist = Math.min(165, Math.max(115, width * 0.12));

      // Connecting lines
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > maxLinkDist) continue;

          const baseAlpha = (1 - dist / maxLinkDist) * 0.28;
          let waveBoost = 0;

          for (const w of waves) {
            const midX = (a.x + b.x) * 0.5;
            const midY = (a.y + b.y) * 0.5;
            const waveDist = Math.abs(Math.hypot(midX - w.x, midY - w.y) - w.radius);
            if (waveDist < 48) {
              waveBoost = Math.max(waveBoost, (1 - waveDist / 48) * w.alpha * 0.68);
            }
          }

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          if (waveBoost > 0.04) {
            ctx.strokeStyle = `rgba(147, 197, 253, ${Math.min(0.9, baseAlpha + waveBoost)})`;
            ctx.lineWidth = 1.05;
          } else {
            const isVioletEdge = (a.huePhase + b.huePhase) * 0.5 > 0.52;
            ctx.strokeStyle = isVioletEdge
              ? `rgba(139, 92, 246, ${baseAlpha * 0.85})`
              : `rgba(96, 165, 250, ${baseAlpha})`;
            ctx.lineWidth = 0.75;
          }
          ctx.stroke();
        }

        if (pointer.active) {
          const pd = Math.hypot(a.x - pointer.smoothX, a.y - pointer.smoothY);
          if (pd < 175) {
            const pAlpha = (1 - pd / 175) * 0.45;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.smoothX, pointer.smoothY);
            ctx.strokeStyle = `rgba(125, 211, 252, ${pAlpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Particles
      for (const p of particles) {
        let waveGlow = 0;
        for (const w of waves) {
          const waveDist = Math.abs(Math.hypot(p.x - w.x, p.y - w.y) - w.radius);
          if (waveDist < 42) {
            waveGlow = Math.max(waveGlow, (1 - waveDist / 42) * w.alpha);
          }
        }

        let pointerGlow = 0;
        if (pointer.active) {
          const pd = Math.hypot(p.x - pointer.smoothX, p.y - pointer.smoothY);
          if (pd < 175) {
            pointerGlow = (1 - pd / 175) * 0.55;
          }
        }

        const totalGlow = Math.min(1, waveGlow + pointerGlow);

        if (totalGlow > 0.15) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.0, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(96, 165, 250, ${totalGlow * 0.22})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + totalGlow * 1.1, 0, Math.PI * 2);
        if (totalGlow > 0.12) {
          ctx.fillStyle = `rgba(191, 219, 254, ${0.65 + totalGlow * 0.35})`;
        } else {
          ctx.fillStyle =
            p.huePhase > 0.52
              ? 'rgba(167, 139, 250, 0.58)'
              : 'rgba(96, 165, 250, 0.62)';
        }
        ctx.fill();
      }

      if (!prefersReduced && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handleVisibility = () => {
      if (!document.hidden && !prefersReduced && isVisible && rafId === 0) {
        lastTimestamp = 0;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    renderFrame(performance.now());

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      motionQuery.removeEventListener('change', handleMotionChange);
      targetEl.removeEventListener('pointermove', onPointerMove as EventListener);
      targetEl.removeEventListener('pointerdown', onPointerDown as EventListener);
      if (!globalListen && canvas.parentElement) {
        canvas.parentElement.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [density, globalListen]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
