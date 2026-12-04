import {useEffect, useRef} from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  rotation: number;
  vRot: number;
  twinklePhase: number;
  twinkleSpeed: number;
  kind: 'spark' | 'petal' | 'ring' | 'glow';
  color: string;
  glowColor?: string;
  maxRadius?: number;
}

interface MagicalTouchCanvasProps {
  celebrationTrigger: number;
  ambientPetals?: boolean;
}

const PETAL_COLORS = [
  'rgba(255, 250, 240, 0.92)', // Creamy Kathgolap petal
  'rgba(253, 232, 237, 0.88)', // Soft rose quartz
  'rgba(248, 213, 152, 0.82)', // Saffron gold center tint
  'rgba(190, 18, 60, 0.34)', // Delicate crimson tint
];

const SPARK_PALETTES = [
  {core: 'rgba(218, 165, 78, 0.98)', glow: 'rgba(244, 201, 122, 0.55)'}, // Luminous antique gold
  {core: 'rgba(246, 206, 128, 0.98)', glow: 'rgba(253, 230, 166, 0.65)'}, // Champagne shimmer
  {core: 'rgba(186, 48, 86, 0.88)', glow: 'rgba(244, 162, 184, 0.48)'}, // Romantic rose glow
  {core: 'rgba(255, 248, 232, 0.98)', glow: 'rgba(218, 165, 78, 0.6)'}, // Warm pearl starlight
];

export function MagicalTouchCanvas({
  celebrationTrigger,
  ambientPetals = true,
}: MagicalTouchCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const prefersReducedMotionRef = useRef(false);

  const spawnBurst = (
    x: number,
    y: number,
    count: number,
    options: {includeRing?: boolean; sparkBias?: number} = {},
  ) => {
    if (prefersReducedMotionRef.current) return;
    const {includeRing = true, sparkBias = 0.72} = options;
    const list = particlesRef.current;

    if (includeRing) {
      // Soft luminous flash at touch/click center
      list.push({
        x,
        y,
        vx: 0,
        vy: 0,
        size: 8,
        maxRadius: 68,
        alpha: 0.42,
        decay: 0.022,
        rotation: 0,
        vRot: 0,
        twinklePhase: 0,
        twinkleSpeed: 0,
        kind: 'glow',
        color: 'rgba(244, 201, 122, 0.42)',
        glowColor: 'rgba(244, 162, 184, 0.16)',
      });

      list.push({
        x,
        y,
        vx: 0,
        vy: 0,
        size: 5,
        maxRadius: 70,
        alpha: 0.52,
        decay: 0.017,
        rotation: 0,
        vRot: 0,
        twinklePhase: 0,
        twinkleSpeed: 0,
        kind: 'ring',
        color: 'rgba(176, 130, 62, 0.45)',
      });

      list.push({
        x,
        y,
        vx: 0,
        vy: 0,
        size: 2,
        maxRadius: 42,
        alpha: 0.42,
        decay: 0.024,
        rotation: 0,
        vRot: 0,
        twinklePhase: 0,
        twinkleSpeed: 0,
        kind: 'ring',
        color: 'rgba(159, 18, 57, 0.34)',
      });
    }

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
      const isSpark = Math.random() < sparkBias;
      const speed = isSpark ? 0.75 + Math.random() * 2.6 : 0.7 + Math.random() * 2.1;
      const sparkPalette =
        SPARK_PALETTES[Math.floor(Math.random() * SPARK_PALETTES.length)];

      list.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isSpark ? 0.35 : 0.45),
        size: isSpark ? 2.2 + Math.random() * 3.1 : 5 + Math.random() * 5.5,
        alpha: isSpark ? 0.98 : 0.9,
        decay: isSpark
          ? 0.014 + Math.random() * 0.011
          : 0.011 + Math.random() * 0.008,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * (isSpark ? 0.06 : 0.045),
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.12 + Math.random() * 0.14,
        kind: isSpark ? 'spark' : 'petal',
        color: isSpark
          ? sparkPalette.core
          : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        glowColor: isSpark ? sparkPalette.glow : undefined,
      });
    }

    if (list.length > 360) {
      list.splice(0, list.length - 360);
    }
  };

  useEffect(() => {
    if (celebrationTrigger <= 0) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    spawnBurst(width * 0.5, height * 0.48, 42, {includeRing: true, sparkBias: 0.55});
    const t1 = window.setTimeout(() => {
      spawnBurst(width * 0.28, height * 0.35, 28, {includeRing: true, sparkBias: 0.58});
      spawnBurst(width * 0.72, height * 0.35, 28, {includeRing: true, sparkBias: 0.58});
    }, 220);
    const t2 = window.setTimeout(() => {
      spawnBurst(width * 0.5, height * 0.25, 34, {includeRing: true, sparkBias: 0.62});
    }, 520);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [celebrationTrigger]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotionRef.current = media.matches;
    const handleMediaChange = (e: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = e.matches;
    };
    media.addEventListener('change', handleMediaChange);

    const canvas = canvasRef.current;
    if (!canvas) {
      return () => media.removeEventListener('change', handleMediaChange);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => media.removeEventListener('change', handleMediaChange);
    }

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let lastTrailTime = 0;
    let lastTouchBurstTime = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastTrailTime < 26) return;
      lastTrailTime = now;
      spawnBurst(e.clientX, e.clientY, 3, {includeRing: false, sparkBias: 0.85});
    };

    const handlePointerDown = (e: PointerEvent) => {
      const now = performance.now();
      if (e.pointerType === 'touch' && now - lastTouchBurstTime < 60) return;
      spawnBurst(e.clientX, e.clientY, 18, {includeRing: true, sparkBias: 0.78});
    };

    const handleTouchStart = (e: TouchEvent) => {
      lastTouchBurstTime = performance.now();
      for (let i = 0; i < e.touches.length; i++) {
        const touch = e.touches[i];
        spawnBurst(touch.clientX, touch.clientY, 18, {includeRing: true, sparkBias: 0.8});
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      const now = performance.now();
      if (now - lastTrailTime < 26) return;
      lastTrailTime = now;
      for (let i = 0; i < e.touches.length; i++) {
        const touch = e.touches[i];
        spawnBurst(touch.clientX, touch.clientY, 3, {includeRing: false, sparkBias: 0.86});
      }
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    window.addEventListener('pointerdown', handlePointerDown, {passive: true});
    window.addEventListener('touchstart', handleTouchStart, {passive: true});
    window.addEventListener('touchmove', handleTouchMove, {passive: true});

    let rafId = 0;
    let frameCount = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(32, Math.max(4, now - lastTime)) / 16.6667;
      lastTime = now;
      frameCount++;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (ambientPetals && !prefersReducedMotionRef.current && frameCount % 36 === 0) {
        particlesRef.current.push({
          x: Math.random() * window.innerWidth,
          y: -16,
          vx: (Math.random() - 0.5) * 0.55,
          vy: 0.42 + Math.random() * 0.5,
          size: 4.8 + Math.random() * 4.2,
          alpha: 0.62,
          decay: 0.0013,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.016,
          twinklePhase: 0,
          twinkleSpeed: 0,
          kind: 'petal',
          color: PETAL_COLORS[Math.floor(Math.random() * 3)],
        });
      }

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];

        if (p.kind === 'glow') {
          p.size += ((p.maxRadius ?? 68) - p.size) * (0.14 * dt);
          p.alpha -= p.decay * dt;
          if (p.alpha <= 0.01) {
            list.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, p.color);
          grad.addColorStop(0.55, p.glowColor ?? 'rgba(244, 201, 122, 0.14)');
          grad.addColorStop(1, 'rgba(253, 251, 247, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          continue;
        }

        if (p.kind === 'ring') {
          p.size += ((p.maxRadius ?? 64) - p.size) * (0.11 * dt);
          p.alpha -= p.decay * dt;
          if (p.alpha <= 0.01) {
            list.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          continue;
        }

        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.kind === 'petal') {
          p.vx += Math.sin(frameCount * 0.03 + p.rotation) * 0.012 * dt;
          p.vy += 0.011 * dt;
        } else {
          const drag = Math.pow(0.965, dt);
          p.vx *= drag;
          p.vy = p.vy * drag - 0.014 * dt; // Gentle romantic upward float
          p.twinklePhase += p.twinkleSpeed * dt;
        }
        p.rotation += p.vRot * dt;
        p.alpha -= p.decay * dt;

        if (p.alpha <= 0.01 || p.y > window.innerHeight + 40) {
          list.splice(i, 1);
          continue;
        }

        const twinkleFactor =
          p.kind === 'spark' ? 0.62 + 0.38 * Math.sin(p.twinklePhase) : 1;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.alpha * twinkleFactor);

        if (p.kind === 'petal') {
          ctx.fillStyle = p.color;
          ctx.strokeStyle = 'rgba(176, 130, 62, 0.25)';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(
            p.size * 0.9,
            -p.size * 0.55,
            p.size * 0.85,
            p.size * 0.65,
            0,
            p.size * 0.85,
          );
          ctx.bezierCurveTo(
            -p.size * 0.85,
            p.size * 0.65,
            -p.size * 0.9,
            -p.size * 0.55,
            0,
            -p.size,
          );
          ctx.fill();
          ctx.stroke();
        } else {
          // Soft luminous radial glow halo around each sparkle
          const haloRadius = p.size * 3.8;
          const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, haloRadius);
          halo.addColorStop(0, p.glowColor ?? 'rgba(244, 201, 122, 0.55)');
          halo.addColorStop(1, 'rgba(253, 251, 247, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(0, 0, haloRadius, 0, Math.PI * 2);
          ctx.fill();

          // Crisp 4-point starlight sparkle core
          ctx.fillStyle = p.color;
          ctx.beginPath();
          const s = p.size;
          ctx.moveTo(0, -s * 1.65);
          ctx.quadraticCurveTo(0, 0, s * 1.65, 0);
          ctx.quadraticCurveTo(0, 0, 0, s * 1.65);
          ctx.quadraticCurveTo(0, 0, -s * 1.65, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s * 1.65);
          ctx.fill();

          // Tiny warm white pinpoint highlight
          ctx.fillStyle = 'rgba(255, 253, 248, 0.95)';
          ctx.beginPath();
          ctx.arc(0, 0, s * 0.34, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      media.removeEventListener('change', handleMediaChange);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [ambientPetals]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
