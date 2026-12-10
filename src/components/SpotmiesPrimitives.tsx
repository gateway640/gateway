"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";

const randBetween = (min: number, max: number) =>
  Math.random() * (max - min) + min;

/* ============================================================================
 * 1. NoiseOverlay — Subtle architectural film-grain overlay for Light Surfaces
 * ==========================================================================*/
export function NoiseOverlay({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-10 opacity-[0.025] mix-blend-multiply ${className}`}
      style={{
        backgroundImage:
          'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.68\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
      }}
    />
  );
}

/* ============================================================================
 * 2. AmbientBackground — Soft atmospheric pastel cyan/sky glows for Light UI
 * ==========================================================================*/
export function AmbientBackground({
  intensity = "subtle",
  className = "",
}: {
  intensity?: "subtle" | "medium";
  className?: string;
}) {
  const opacityClass = intensity === "medium" ? "opacity-60" : "opacity-35";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${opacityClass} ${className}`}
    >
      <div className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-cyan-200/40 blur-[120px]" />
      <div className="absolute -bottom-32 -right-24 h-[460px] w-[460px] rounded-full bg-sky-200/35 blur-[130px]" />
    </div>
  );
}

/* ============================================================================
 * 3. GlowDivider — Animated traveling cyan/cobalt light beam hairline
 * ==========================================================================*/
export function GlowDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full h-[1px] bg-slate-200/90 overflow-hidden ${className}`}
    >
      <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-r from-transparent via-[#00B8D9]/45 via-[#0284C7]/45 to-transparent opacity-80" />
      <div
        style={{ animation: "beam-slide 4s linear infinite" }}
        className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-[#00D3F3] via-white via-[#0284C7] to-transparent blur-[4px]"
      />
      <div
        style={{ animation: "beam-slide 4s linear infinite" }}
        className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-[#00B8D9] via-[#0284C7] to-transparent"
      />
    </div>
  );
}

/* ============================================================================
 * 4. MagneticButton — Physical spring cursor-pull interactive CTA wrapper
 * ==========================================================================*/
interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  onMouseEnter,
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const springCfg = { stiffness: 150, damping: 15, mass: 0.1 };
  const x = useSpring(0, springCfg);
  const y = useSpring(0, springCfg);

  return (
    <motion.button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - (rect.left + rect.width / 2)) * 0.12);
        y.set((e.clientY - (rect.top + rect.height / 2)) * 0.12);
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x, y }}
      onClick={onClick}
      className={`relative group cursor-pointer ${className}`}
    >
      {children}
    </motion.button>
  );
}

/* ============================================================================
 * 5. PixelParticleField — Radial-Wave Flickering Micro-Pixel Canvas
 *    Faithfully matches Spotmies's bottom-center expanding pixel matrix,
 *    calibrated for razor-sharp Light Theme contrast + cursor micro-response.
 * ==========================================================================*/
class PixelCell {
  x: number;
  y: number;
  color: string;
  speed: number;
  size: number;
  sizeStep: number;
  minSize: number;
  maxSizeAvailable: number;
  maxSize: number;
  sizeDirection: number;
  delay: number;
  delayHide: number;
  counter: number;
  counterHide: number;
  counterStep: number;
  isHidden: boolean;
  isFlicking: boolean;

  constructor(
    x: number,
    y: number,
    color: string,
    speed: number,
    delay: number,
    delayHide: number,
    step: number,
    maxSizeAvailable: number
  ) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.speed = randBetween(0.1, 0.9) * speed;
    this.size = 0;
    this.sizeStep = randBetween(0.06, 0.45);
    this.minSize = 0.65;
    this.maxSizeAvailable = maxSizeAvailable || 4;
    this.maxSize = randBetween(this.minSize, this.maxSizeAvailable);
    this.sizeDirection = 1;
    this.delay = delay;
    this.delayHide = delayHide;
    this.counter = 0;
    this.counterHide = 0;
    this.counterStep = step;
    this.isHidden = false;
    this.isFlicking = false;
  }

  draw(
    ctx: CanvasRenderingContext2D,
    pointerX: number,
    pointerY: number,
    hasPointer: boolean
  ) {
    let renderSize = this.size;
    if (hasPointer && renderSize > 0) {
      const dx = this.x - pointerX;
      const dy = this.y - pointerY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 140) {
        const boost = 1 + (1 - dist / 140) * 0.55;
        renderSize = Math.min(this.maxSizeAvailable * 1.35, renderSize * boost);
      }
    }
    if (renderSize <= 0.05) return;
    const offset = 0.5 * this.maxSizeAvailable - 0.5 * renderSize;
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x + offset, this.y + offset, renderSize, renderSize);
  }

  show() {
    this.isHidden = false;
    this.counterHide = 0;
    if (this.counter <= this.delay) {
      this.counter += this.counterStep;
      return;
    }
    if (this.size >= this.maxSize) {
      this.isFlicking = true;
    }
    if (this.isFlicking) {
      this.flicking();
    } else {
      this.size += this.sizeStep;
    }
  }

  hide() {
    this.counter = 0;
    if (this.counterHide <= this.delayHide) {
      this.counterHide += this.counterStep;
      if (this.isFlicking) this.flicking();
      return;
    }
    this.isFlicking = false;
    if (this.size <= 0) {
      this.size = 0;
      this.isHidden = true;
      return;
    }
    this.size -= 0.06;
  }

  flicking() {
    if (this.size >= this.maxSize) {
      this.sizeDirection = -1;
    } else if (this.size <= this.minSize) {
      this.sizeDirection = 1;
    }
    this.size += this.sizeDirection * this.speed;
  }
}

interface PixelParticleFieldProps {
  pixelGap?: number;
  animationSpeed?: number;
  maxPixelSize?: number;
  animationDuration?: number;
  colors?: string[];
  origin?: "bottom-center" | "top-center";
  pointerPos?: { x: number; y: number; active: boolean };
  className?: string;
}

export function PixelParticleField({
  pixelGap = 12,
  animationSpeed = 0.4,
  maxPixelSize = 5,
  animationDuration = 360,
  colors = ["#00B8D9", "#0284C7", "#38BDF8", "#0EA5E9", "#94A3B8"],
  origin = "bottom-center",
  pointerPos,
  className = "",
}: PixelParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef(pointerPos ?? { x: -999, y: -999, active: false });

  useEffect(() => {
    if (pointerPos) {
      pointerRef.current = pointerPos;
    }
  }, [pointerPos]);

  const stateRef = useRef<{
    pixels: PixelCell[];
    raf: number | null;
    lastTime: number;
    ticker: number;
    direction: number;
    width: number;
    height: number;
  }>({
    pixels: [],
    raf: null,
    lastTime: 0,
    ticker: 0,
    direction: 1,
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const getOriginDistance = (x: number, y: number, w: number, h: number) => {
      const dx = x - 0.5 * w;
      const dy = origin === "top-center" ? y : y - h;
      return Math.sqrt(dx * dx + dy * dy);
    };

    const drawFrame = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const st = stateRef.current;
      const frameInterval = 1000 / 60;
      const now = performance.now();
      const elapsed = now - (st.lastTime || 0);

      st.raf = requestAnimationFrame(drawFrame);
      if (elapsed < frameInterval) return;
      st.lastTime = now - (elapsed % frameInterval);

      ctx.clearRect(0, 0, st.width, st.height);

      if (st.ticker >= animationDuration) {
        st.direction = -1;
      } else if (st.ticker <= 0) {
        st.direction = 1;
      }

      let allHidden = true;
      const ptr = pointerRef.current;
      for (let i = 0; i < st.pixels.length; i++) {
        const px = st.pixels[i];
        if (st.direction > 0) {
          px.show();
        } else {
          px.hide();
          allHidden = allHidden && px.isHidden;
        }
        px.draw(ctx, ptr.x, ptr.y, ptr.active);
      }

      st.ticker += st.direction;
      if (st.direction < 0 && allHidden) {
        st.ticker = 0;
      }
    };

    const initGrid = () => {
      if (stateRef.current.raf) {
        cancelAnimationFrame(stateRef.current.raf);
      }
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      stateRef.current.width = width;
      stateRef.current.height = height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      const step = (width + height) * 0.005;
      const pxSpeed = randBetween(0.012, animationSpeed);
      const maxAvailable = maxPixelSize ?? Math.floor(0.5 * pixelGap);
      const pixels: PixelCell[] = [];

      for (let x = 0; x < width; x += pixelGap) {
        for (let y = 0; y < height; y += pixelGap) {
          if (x + maxAvailable > width || y + maxAvailable > height) continue;
          const color = colors[Math.floor(Math.random() * colors.length)];
          const dist = getOriginDistance(x, y, width, height);
          const cell = new PixelCell(
            x,
            y,
            color,
            pxSpeed,
            dist,
            dist,
            step,
            maxAvailable
          );
          if (prefersReducedMotion) {
            cell.size = cell.maxSize * 0.7;
          }
          pixels.push(cell);
        }
      }

      stateRef.current.pixels = pixels;
      stateRef.current.ticker = 0;
      stateRef.current.direction = 1;

      if (prefersReducedMotion) {
        const reducedCtx = canvas.getContext("2d");
        if (reducedCtx) {
          reducedCtx.clearRect(0, 0, width, height);
          for (const px of pixels) {
            px.draw(reducedCtx, -999, -999, false);
          }
        }
      } else {
        drawFrame();
      }
    };

    const observer = new ResizeObserver(initGrid);
    observer.observe(container);

    return () => {
      if (stateRef.current.raf) {
        cancelAnimationFrame(stateRef.current.raf);
      }
      observer.disconnect();
    };
  }, [pixelGap, animationSpeed, maxPixelSize, animationDuration, colors, origin]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}

/* ============================================================================
 * 6. DotMatrixCanvas — Golden-Ratio Shader-Parity Dot Matrix for Cards
 *    Replicates Spotmies's exact WebGL DotMatrix shader math (PHI twinkle,
 *    radial center-outward intro wave, multi-RGB palette) on high-DPI 2D canvas.
 * ==========================================================================*/
const PHI = 1.61803398874989484820459;

function shaderRandom(x: number, y: number): number {
  const dot = Math.hypot(x * PHI - x, y * PHI - y);
  const v = Math.tan(dot * 0.5) * x;
  return v - Math.floor(v);
}

interface DotMatrixCanvasProps {
  colors: [number, number, number][];
  dotSize?: number;
  totalSize?: number;
  animationSpeed?: number;
  opacities?: number[];
}

export function DotMatrixCanvas({
  colors,
  dotSize = 3,
  totalSize = 8,
  animationSpeed = 3.5,
  opacities = [0.22, 0.28, 0.32, 0.42, 0.48, 0.56, 0.72, 0.82, 0.9, 1],
}: DotMatrixCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    let raf = 0;
    const startTime = performance.now();
    let width = 0;
    let height = 0;

    const palette =
      colors.length >= 2 ? colors : [colors[0], colors[0]];

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(parent);

    const render = () => {
      const ctx = canvas.getContext("2d");
      if (ctx && width > 0 && height > 0) {
        const uTime = (performance.now() - startTime) / 1000;
        const speedFactor = animationSpeed * 0.25;
        ctx.clearRect(0, 0, width, height);

        const cols = Math.ceil(width / totalSize);
        const rows = Math.ceil(height / totalSize);
        const cx = cols / 2;
        const cy = rows / 2;
        const freq = 4.5;

        for (let ix = 0; ix < cols; ix++) {
          for (let iy = 0; iy < rows; iy++) {
            const showOffset = shaderRandom(ix + 1, iy + 1);
            const distFromCenter = Math.hypot(cx - ix, cy - iy);
            const introOffset = distFromCenter * 0.014 + showOffset * 0.14;
            const timeGate = uTime * speedFactor;

            if (timeGate < introOffset) continue;

            const timeBucket = Math.floor(uTime / freq + showOffset + freq) + 1;
            const rVal = shaderRandom(
              (ix + 1) * timeBucket,
              (iy + 1) * timeBucket
            );
            const opIdx = Math.min(
              opacities.length - 1,
              Math.floor(Math.abs(rVal) * opacities.length)
            );
            let alpha = opacities[opIdx];

            if (timeGate < introOffset + 0.12) {
              alpha = Math.min(1, alpha * 1.25);
            }

            const rgb =
              palette[
                Math.min(
                  palette.length - 1,
                  Math.floor(Math.abs(showOffset) * palette.length)
                )
              ];
            ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
            ctx.fillRect(ix * totalSize, iy * totalSize, dotSize, dotSize);
          }
        }
      }
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [colors, dotSize, totalSize, animationSpeed, opacities]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/* ============================================================================
 * 7. CardSpotlight — Light-Theme Cursor-Tracked Dot-Matrix Bento Card
 * ==========================================================================*/
interface CardSpotlightProps {
  children: React.ReactNode;
  radius?: number;
  className?: string;
  canvasColors?: [number, number, number][];
  canvasDotSize?: number;
  canvasAnimationSpeed?: number;
  onClick?: () => void;
}

export function CardSpotlight({
  children,
  radius = 350,
  className = "",
  canvasColors = [
    [0, 184, 217],
    [2, 132, 199],
  ],
  canvasDotSize = 3,
  canvasAnimationSpeed = 3,
  onClick,
}: CardSpotlightProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  const maskImage = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, white, transparent 80%)`;

  return (
    <div
      onClick={onClick}
      onMouseMove={({ currentTarget, clientX, clientY }) => {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group/spotlight relative rounded-[2rem] border border-slate-200/85 bg-white/90 backdrop-blur-sm shadow-[0_8px_30px_rgb(15,23,42,0.04)] hover:shadow-[0_24px_48px_-12px_rgba(2,132,199,0.14)] hover:border-[#00B8D9]/45 transition-all duration-300 ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute z-0 -inset-px rounded-[2rem] overflow-hidden opacity-0 transition duration-300 group-hover/spotlight:opacity-100"
        style={{
          backgroundColor: "rgba(240, 249, 255, 0.72)",
          maskImage,
          WebkitMaskImage: maskImage,
        }}
      >
        {isHovered && (
          <DotMatrixCanvas
            colors={canvasColors}
            dotSize={canvasDotSize}
            animationSpeed={canvasAnimationSpeed}
          />
        )}
      </motion.div>
      {children}
    </div>
  );
}
