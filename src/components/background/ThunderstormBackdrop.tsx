import { useEffect, useRef } from 'react';

interface CloudBank {
  baseX: number; // 0..1 normalized viewport X
  baseY: number; // 0..1 normalized viewport Y
  radiusX: number; // fraction of width
  radiusY: number; // fraction of height
  driftSpeed: number;
  parallaxFactor: number;
  phase: number;
  tint: string;
  opacity: number;
}

interface IonParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  trailLength: number;
  phase: number;
}

interface LightningSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  thickness: number;
  alpha: number;
  isMain: boolean;
}

interface LightningBolt {
  segments: LightningSegment[];
  originX: number;
  originY: number;
  endX: number;
  endY: number;
  age: number;
  duration: number;
  peakIntensity: number;
  zone: number;
}

type LightningPattern =
  | 'canopy-fork'
  | 'sheet-arc'
  | 'twin-vertical'
  | 'diagonal-sweep'
  | 'outer-column'
  | 'distant-sheet'
  | 'altitude-fork'
  | 'horizon-twin';

const ZONE_PATTERNS: LightningPattern[] = [
  'canopy-fork',
  'sheet-arc',
  'twin-vertical',
  'diagonal-sweep',
  'outer-column',
  'distant-sheet',
  'altitude-fork',
  'horizon-twin',
];

function randomRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function buildFractalPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  displacement: number,
  depth: number,
  thickness: number,
  alpha: number,
  isMain: boolean,
  out: LightningSegment[],
  branchDepth: number,
) {
  if (depth === 0) {
    out.push({ x1, y1, x2, y2, thickness, alpha, isMain });
    return;
  }

  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  const midX = (x1 + x2) * 0.5 + nx * randomRange(-displacement, displacement);
  const midY = (y1 + y2) * 0.5 + ny * randomRange(-displacement * 0.72, displacement * 0.72);

  buildFractalPath(
    x1,
    y1,
    midX,
    midY,
    displacement * 0.54,
    depth - 1,
    thickness,
    alpha,
    isMain,
    out,
    branchDepth,
  );
  buildFractalPath(
    midX,
    midY,
    x2,
    y2,
    displacement * 0.54,
    depth - 1,
    thickness,
    alpha,
    isMain,
    out,
    branchDepth,
  );

  // Asymmetric organic forks branching outward along main and primary paths
  if (branchDepth > 0 && depth >= 2 && Math.random() < (isMain ? 0.42 : 0.25)) {
    const baseAngle = Math.atan2(dy, dx);
    const side = Math.random() < 0.5 ? -1 : 1;
    const forkAngle = baseAngle + side * randomRange(0.32, 0.92);
    const forkLength = len * randomRange(0.34, 0.58);
    const fx = midX + Math.cos(forkAngle) * forkLength;
    const fy = midY + Math.sin(forkAngle) * forkLength;

    buildFractalPath(
      midX,
      midY,
      fx,
      fy,
      displacement * 0.44,
      Math.max(2, depth - 2),
      Math.max(0.65, thickness * 0.52),
      alpha * 0.68,
      false,
      out,
      branchDepth - 1,
    );
  }
}

function createBoltForZone(
  width: number,
  height: number,
  zone: number,
  scrollDirection: 1 | -1,
): LightningBolt {
  const pattern = ZONE_PATTERNS[zone % ZONE_PATTERNS.length];
  const segments: LightningSegment[] = [];

  let startX = width * randomRange(0.15, 0.85);
  let startY = height * randomRange(-0.02, 0.14);
  let endX = startX + randomRange(-width * 0.16, width * 0.16);
  let endY = height * randomRange(0.48, 0.82);

  // Bias vertical direction slightly when scrolling up vs down for dynamic feel
  const verticalShift = scrollDirection === -1 ? -0.05 : 0.04;

  switch (pattern) {
    case 'canopy-fork': {
      // Frame sides cleanly so center portrait & hero copy stay crisp
      const onLeft = Math.random() < 0.48;
      startX = width * (onLeft ? randomRange(0.06, 0.28) : randomRange(0.68, 0.92));
      startY = height * randomRange(0.0, 0.08);
      endX = startX + width * (onLeft ? randomRange(0.04, 0.16) : randomRange(-0.16, -0.04));
      endY = height * randomRange(0.52, 0.78);
      break;
    }
    case 'sheet-arc': {
      const leftToRight = Math.random() < 0.5;
      startX = width * (leftToRight ? randomRange(0.08, 0.3) : randomRange(0.7, 0.92));
      startY = height * (randomRange(0.12, 0.34) + verticalShift);
      endX = width * (leftToRight ? randomRange(0.55, 0.88) : randomRange(0.12, 0.45));
      endY = startY + height * randomRange(-0.08, 0.22);
      break;
    }
    case 'twin-vertical': {
      startX = width * randomRange(0.12, 0.88);
      startY = height * 0.02;
      endX = startX + randomRange(-width * 0.12, width * 0.12);
      endY = height * randomRange(0.58, 0.86);
      break;
    }
    case 'diagonal-sweep': {
      const fromRight = Math.random() < 0.55;
      startX = width * (fromRight ? randomRange(0.62, 0.94) : randomRange(0.06, 0.38));
      startY = height * randomRange(0.02, 0.18);
      endX = startX + width * (fromRight ? -randomRange(0.22, 0.42) : randomRange(0.22, 0.42));
      endY = height * randomRange(0.55, 0.84);
      break;
    }
    case 'outer-column': {
      const leftCol = Math.random() < 0.5;
      startX = width * (leftCol ? randomRange(0.04, 0.22) : randomRange(0.78, 0.96));
      startY = height * randomRange(0.04, 0.16);
      endX = startX + randomRange(-width * 0.08, width * 0.08);
      endY = height * randomRange(0.62, 0.9);
      break;
    }
    case 'distant-sheet': {
      startX = width * randomRange(0.2, 0.8);
      startY = height * (randomRange(0.08, 0.28) + verticalShift);
      endX = startX + randomRange(-width * 0.28, width * 0.28);
      endY = startY + height * randomRange(0.26, 0.48);
      break;
    }
    case 'altitude-fork': {
      startX = width * randomRange(0.14, 0.86);
      startY = height * randomRange(0.0, 0.1);
      endX = startX + randomRange(-width * 0.18, width * 0.18);
      endY = height * randomRange(0.42, 0.68);
      break;
    }
    case 'horizon-twin': {
      startX = width * randomRange(0.1, 0.9);
      startY = height * randomRange(0.14, 0.35);
      endX = startX + randomRange(-width * 0.2, width * 0.2);
      endY = height * randomRange(0.74, 0.96);
      break;
    }
  }

  const span = Math.hypot(endX - startX, endY - startY);
  const displacement = Math.min(72, Math.max(26, span * 0.16));

  buildFractalPath(
    startX,
    startY,
    endX,
    endY,
    displacement,
    5,
    randomRange(1.75, 2.35),
    1.0,
    true,
    segments,
    2,
  );

  // Occasionally add a subtle companion secondary strike in the opposite quadrant
  if ((pattern === 'twin-vertical' || pattern === 'horizon-twin') && Math.random() < 0.72) {
    const companionX = startX > width * 0.5 ? width * randomRange(0.08, 0.32) : width * randomRange(0.68, 0.92);
    const companionY = height * randomRange(0.04, 0.22);
    buildFractalPath(
      companionX,
      companionY,
      companionX + randomRange(-width * 0.1, width * 0.1),
      companionY + height * randomRange(0.32, 0.54),
      displacement * 0.65,
      4,
      1.35,
      0.75,
      false,
      segments,
      1,
    );
  }

  return {
    segments,
    originX: startX,
    originY: startY,
    endX,
    endY,
    age: 0,
    duration: randomRange(0.68, 0.96),
    peakIntensity: randomRange(0.82, 1.0),
    zone,
  };
}

function getFlickerEnvelope(progress: number): number {
  if (progress <= 0 || progress >= 1) return 0;
  // Natural double-flicker discharge followed by smooth gradual fade
  if (progress < 0.11) {
    return progress / 0.11;
  }
  if (progress < 0.22) {
    return 1 - ((progress - 0.11) / 0.11) * 0.68;
  }
  if (progress < 0.34) {
    return 0.32 + ((progress - 0.22) / 0.12) * 0.52;
  }
  const decay = (progress - 0.34) / 0.66;
  return 0.84 * Math.pow(1 - decay, 1.85);
}

export function ThunderstormBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedMotionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.35);

    // Offscreen pre-rendered storm cloud texture so each frame blits smoothly at near-zero CPU cost
    const cloudCanvas = document.createElement('canvas');
    const cloudCtx = cloudCanvas.getContext('2d');

    const cloudBanks: CloudBank[] = [
      {
        baseX: 0.16,
        baseY: 0.14,
        radiusX: 0.54,
        radiusY: 0.34,
        driftSpeed: 0.008,
        parallaxFactor: 0.08,
        phase: 0.4,
        tint: 'rgba(26, 40, 72, 0.72)',
        opacity: 0.95,
      },
      {
        baseX: 0.8,
        baseY: 0.22,
        radiusX: 0.58,
        radiusY: 0.36,
        driftSpeed: -0.007,
        parallaxFactor: 0.12,
        phase: 1.9,
        tint: 'rgba(30, 54, 108, 0.62)',
        opacity: 0.9,
      },
      {
        baseX: 0.46,
        baseY: 0.48,
        radiusX: 0.64,
        radiusY: 0.38,
        driftSpeed: 0.0055,
        parallaxFactor: 0.16,
        phase: 3.1,
        tint: 'rgba(22, 34, 62, 0.68)',
        opacity: 0.92,
      },
      {
        baseX: 0.24,
        baseY: 0.78,
        radiusX: 0.56,
        radiusY: 0.34,
        driftSpeed: -0.006,
        parallaxFactor: 0.2,
        phase: 4.7,
        tint: 'rgba(28, 48, 96, 0.58)',
        opacity: 0.88,
      },
      {
        baseX: 0.82,
        baseY: 0.82,
        radiusX: 0.52,
        radiusY: 0.32,
        driftSpeed: 0.0065,
        parallaxFactor: 0.14,
        phase: 5.5,
        tint: 'rgba(24, 38, 68, 0.64)',
        opacity: 0.9,
      },
    ];

    const renderCloudTexture = () => {
      if (!cloudCtx) return;
      const texW = Math.max(1, Math.floor(width * 1.15));
      const texH = Math.max(1, Math.floor(height * 1.45));
      cloudCanvas.width = texW;
      cloudCanvas.height = texH;
      cloudCtx.clearRect(0, 0, texW, texH);

      for (const cloud of cloudBanks) {
        const cx = cloud.baseX * width + width * 0.075;
        const cy = cloud.baseY * height + height * 0.18;
        const rx = cloud.radiusX * width;
        const ry = cloud.radiusY * height;
        const scaleY = ry / Math.max(1, rx);

        cloudCtx.save();
        cloudCtx.translate(cx, cy);
        cloudCtx.scale(1, scaleY);
        const grad = cloudCtx.createRadialGradient(0, 0, rx * 0.06, 0, 0, rx);
        grad.addColorStop(0, cloud.tint);
        grad.addColorStop(0.5, 'rgba(37, 99, 235, 0.18)');
        grad.addColorStop(1, 'rgba(6, 8, 13, 0)');
        cloudCtx.fillStyle = grad;
        cloudCtx.beginPath();
        cloudCtx.arc(0, 0, rx, 0, Math.PI * 2);
        cloudCtx.fill();
        cloudCtx.restore();
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderCloudTexture();
    };
    resize();

    const particleCount = width < 768 ? 18 : 34;
    const particles: IonParticle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: randomRange(-8, 8),
      vy: randomRange(-14, -4),
      size: randomRange(1, 2.2),
      baseAlpha: randomRange(0.14, 0.36),
      trailLength: randomRange(6, 18),
      phase: randomRange(0, Math.PI * 2),
    }));

    const activeBolts: LightningBolt[] = [];
    let scrollY = window.scrollY;
    let smoothedScrollY = scrollY;
    let lastScrollY = scrollY;
    let scrollDirection: 1 | -1 = 1;
    let accumulatedScrollDelta = 0;
    let lastScrollStrikeTime = 0;
    let flashCount = 0;
    let currentZone = 0;
    let nextAmbientStrikeIn = 0.55; // Initial subtle discharge shortly after load

    const getScrollZone = (currentY: number): number => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(0.999, Math.max(0, currentY / maxScroll));
      return Math.min(7, Math.floor(progress * 8));
    };

    const spawnStrike = (zone: number, direction: 1 | -1) => {
      const bolt = createBoltForZone(width, height, zone, direction);
      activeBolts.push(bolt);
      if (activeBolts.length > 3) {
        activeBolts.shift();
      }
      flashCount += 1;
    };

    const handleScroll = () => {
      const nextY = window.scrollY;
      const delta = nextY - lastScrollY;
      if (Math.abs(delta) < 1) return;

      scrollDirection = delta > 0 ? 1 : -1;
      scrollY = nextY;
      lastScrollY = nextY;
      accumulatedScrollDelta += Math.abs(delta);

      const zone = getScrollZone(nextY);
      if (zone !== currentZone) {
        currentZone = zone;
      }

      const now = performance.now();
      if (!prefersReduced && accumulatedScrollDelta >= 180 && now - lastScrollStrikeTime >= 700) {
        accumulatedScrollDelta = 0;
        lastScrollStrikeTime = now;
        spawnStrike(zone, scrollDirection);
        nextAmbientStrikeIn = randomRange(1.9, 3.8);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', resize);

    const drawStaticAtmosphere = (
      elapsed: number,
      scrollOffset: number,
      flashStrength: number,
    ) => {
      // Deep obsidian base
      ctx.fillStyle = '#05070D';
      ctx.fillRect(0, 0, width, height);

      // Blit pre-rendered storm cloud canopy with horizontal drift & vertical scroll parallax
      if (cloudCanvas.width > 0 && cloudCanvas.height > 0) {
        const driftX = Math.sin(elapsed * 0.14) * width * 0.04 - width * 0.06;
        const parallaxY = -((scrollOffset * 0.11) % (height * 0.36)) - height * 0.08;
        ctx.drawImage(cloudCanvas, driftX, parallaxY);
      }

      if (flashStrength > 0.02) {
        ctx.fillStyle = `rgba(30, 58, 138, ${(flashStrength * 0.075).toFixed(3)})`;
        ctx.fillRect(0, 0, width, height);
      }
    };

    if (prefersReduced) {
      drawStaticAtmosphere(0, scrollY, 0.12);
    }

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced) {
        activeBolts.length = 0;
        drawStaticAtmosphere(0, scrollY, 0.12);
      }
    };
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        prevTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    let rafId = 0;
    let prevTime = performance.now();
    const startTime = prevTime;

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;
      const elapsed = (now - startTime) / 1000;

      if (prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      smoothedScrollY += (scrollY - smoothedScrollY) * Math.min(1, dt * 8);

      nextAmbientStrikeIn -= dt;
      if (nextAmbientStrikeIn <= 0) {
        spawnStrike(currentZone, scrollDirection);
        nextAmbientStrikeIn = randomRange(2.5, 5.4);
      }

      // Compute aggregate flash intensity for ambient cloud illumination
      let totalFlash = 0;
      for (let i = activeBolts.length - 1; i >= 0; i -= 1) {
        const bolt = activeBolts[i];
        bolt.age += dt;
        const progress = bolt.age / bolt.duration;
        if (progress >= 1) {
          activeBolts.splice(i, 1);
          continue;
        }
        const envelope = getFlickerEnvelope(progress);
        totalFlash = Math.max(totalFlash, envelope * bolt.peakIntensity);
      }

      drawStaticAtmosphere(elapsed, smoothedScrollY, totalFlash);

      // Soft atmospheric cloud-bloom illumination wash for each active lightning bolt
      for (const bolt of activeBolts) {
        const envelope = getFlickerEnvelope(bolt.age / bolt.duration) * bolt.peakIntensity;
        if (envelope <= 0.01) continue;

        const bloomRadius = Math.max(width, height) * 0.44;
        const midX = (bolt.originX + bolt.endX) * 0.5;
        const midY = (bolt.originY + bolt.endY) * 0.5;
        const bloom = ctx.createRadialGradient(midX, midY, 10, midX, midY, bloomRadius);
        bloom.addColorStop(0, `rgba(96, 165, 250, ${(envelope * 0.16).toFixed(3)})`);
        bloom.addColorStop(0.4, `rgba(37, 99, 235, ${(envelope * 0.09).toFixed(3)})`);
        bloom.addColorStop(1, 'rgba(6, 8, 13, 0)');
        ctx.fillStyle = bloom;
        ctx.fillRect(0, 0, width, height);
      }

      // Faint electrical particles & drifting static energy trails
      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += (p.vy - scrollDirection * 4) * dt;

        if (p.y < -20) {
          p.y = height + 15;
          p.x = Math.random() * width;
        } else if (p.y > height + 20) {
          p.y = -15;
          p.x = Math.random() * width;
        }
        if (p.x < -15) p.x = width + 10;
        if (p.x > width + 15) p.x = -10;

        const pulse = 0.65 + 0.35 * Math.sin(elapsed * 2.4 + p.phase);
        const alpha = Math.min(0.62, p.baseAlpha * pulse + totalFlash * 0.22);

        // Energy trail
        ctx.strokeStyle = `rgba(147, 197, 253, ${(alpha * 0.45).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.18, p.y + p.trailLength);
        ctx.stroke();

        // Spark node
        ctx.fillStyle = `rgba(224, 242, 254, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Multi-pass realistic branching lightning streaks (Cobalt Halo -> Ice Blue -> White-Blue Core)
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (const bolt of activeBolts) {
        const envelope = getFlickerEnvelope(bolt.age / bolt.duration) * bolt.peakIntensity;
        if (envelope <= 0.015) continue;

        // Pass 1: Wide electric cobalt halo
        for (const seg of bolt.segments) {
          const a = Math.min(0.46, envelope * seg.alpha * 0.45);
          ctx.strokeStyle = `rgba(37, 99, 235, ${a.toFixed(3)})`;
          ctx.lineWidth = seg.thickness * 7.5;
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(seg.x2, seg.y2);
          ctx.stroke();
        }

        // Pass 2: Ice-blue plasma glow
        for (const seg of bolt.segments) {
          const a = Math.min(0.84, envelope * seg.alpha * 0.82);
          ctx.strokeStyle = `rgba(96, 165, 250, ${a.toFixed(3)})`;
          ctx.lineWidth = seg.thickness * 2.8;
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(seg.x2, seg.y2);
          ctx.stroke();
        }

        // Pass 3: Crisp ice-white core
        for (const seg of bolt.segments) {
          const a = Math.min(0.96, envelope * seg.alpha * 0.95);
          ctx.strokeStyle = `rgba(224, 242, 254, ${a.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.85, seg.thickness * 1.05);
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(seg.x2, seg.y2);
          ctx.stroke();
        }
      }

      ctx.restore();

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', resize);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="thunderstorm-backdrop"
      data-storm-zone="0"
      data-flash-count="0"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#06080D]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Subtle atmospheric vignette preserving edge depth without dimming lightning */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(4,6,11,0.32)_100%)]" />
    </div>
  );
}
