"use client";

import React, { useEffect, useRef, useImperativeHandle, forwardRef } from "react";

export interface BlowingPetalCanvasHandle {
  triggerBlowGust: (originX?: number, originY?: number, direction?: "right" | "left") => void;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  type: "jasmine" | "fern" | "goldDust" | "rosePetal";
  flip: number;
  flipSpeed: number;
  isBurst?: boolean;
  life?: number;
  maxLife?: number;
}

interface BlowingPetalCanvasProps {
  windIntensity?: number;
  isStaticAmbient?: boolean;
}

const BlowingPetalCanvas = forwardRef<BlowingPetalCanvasHandle, BlowingPetalCanvasProps>(
  ({ windIntensity = 1, isStaticAmbient = true }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const petalsRef = useRef<Petal[]>([]);
    const staticPetalsRef = useRef<Petal[]>([]);
    const isLoopingRef = useRef<boolean>(false);
    const animFrameRef = useRef<number | null>(null);
    const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
    const dimensionsRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

    // Helper function to draw delicate botanical illustrations
    const drawBotanicalPetal = (
      c: CanvasRenderingContext2D,
      type: Petal["type"],
      size: number
    ) => {
      if (type === "fern") {
        // Lush Fern Leaflet
        c.fillStyle = "#1F4A3A"; // Brand Fern Green
        c.beginPath();
        c.moveTo(0, -size);
        c.bezierCurveTo(size * 0.45, -size * 0.4, size * 0.35, size * 0.4, 0, size);
        c.bezierCurveTo(-size * 0.35, size * 0.4, -size * 0.45, -size * 0.4, 0, -size);
        c.fill();

        // Central vein
        c.strokeStyle = "#B8894A88"; // Gold vein
        c.lineWidth = 0.8;
        c.beginPath();
        c.moveTo(0, -size * 0.85);
        c.lineTo(0, size * 0.85);
        c.stroke();
      } else if (type === "jasmine") {
        // Kashmiri Jasmine / Himalayan White Petal
        c.fillStyle = "#FFFDF9";
        c.beginPath();
        c.ellipse(0, 0, size * 0.5, size * 0.85, 0, 0, Math.PI * 2);
        c.fill();

        // Delicate ivory edge
        c.strokeStyle = "#DFB16E66";
        c.lineWidth = 0.6;
        c.stroke();
      } else if (type === "goldDust") {
        // Sunset Gold Flake
        c.fillStyle = "#D4AF37";
        c.beginPath();
        c.arc(0, 0, size * 0.35, 0, Math.PI * 2);
        c.fill();
      } else {
        // Himalayan Rose Petal
        c.fillStyle = "#D9777F";
        c.beginPath();
        c.moveTo(0, size * 0.7);
        c.bezierCurveTo(size * 0.6, size * 0.3, size * 0.6, -size * 0.6, 0, -size * 0.5);
        c.bezierCurveTo(-size * 0.6, -size * 0.6, -size * 0.6, size * 0.3, 0, size * 0.7);
        c.fill();
      }
    };

    const drawStaticPetalsOnly = (ctx: CanvasRenderingContext2D) => {
      const staticList = staticPetalsRef.current;
      for (let i = 0; i < staticList.length; i++) {
        const p = staticList[i];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.cos(p.flip));
        ctx.globalAlpha = p.opacity;
        drawBotanicalPetal(ctx, p.type, p.size);
        ctx.restore();
      }
    };

    // Physics render step when gust is active
    const animStep = () => {
      const ctx = ctxRef.current;
      if (!ctx) return;
      const { width, height } = dimensionsRef.current;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw static ambient petals
      drawStaticPetalsOnly(ctx);

      // 2. Draw flying burst petals
      const burstList = petalsRef.current;
      for (let i = burstList.length - 1; i >= 0; i--) {
        const p = burstList[i];

        // Physics update
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        p.flip += p.flipSpeed;

        // Air friction & gentle gravity
        p.speedX *= 0.984;
        p.speedY += 0.035;
        p.life = (p.life || 0) + 1;

        if (p.life > (p.maxLife || 180)) {
          burstList.splice(i, 1);
          continue;
        }

        // Fade out near end of life
        const lifeProgress = p.life / (p.maxLife || 180);
        const currentAlpha =
          lifeProgress > 0.75
            ? p.opacity * (1 - (lifeProgress - 0.75) / 0.25)
            : p.opacity;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.cos(p.flip));
        ctx.globalAlpha = Math.max(0, currentAlpha);
        drawBotanicalPetal(ctx, p.type, p.size);
        ctx.restore();
      }

      // If all burst petals have expired, return to static state and STOP loop (0% idle CPU)
      if (burstList.length === 0) {
        isLoopingRef.current = false;
        animFrameRef.current = null;
        return;
      }

      animFrameRef.current = requestAnimationFrame(animStep);
    };

    const startAnimationLoop = () => {
      if (!isLoopingRef.current) {
        isLoopingRef.current = true;
        animFrameRef.current = requestAnimationFrame(animStep);
      }
    };

    // Expose triggerBlowGust to parent components
    useImperativeHandle(ref, () => ({
      triggerBlowGust: (originX?: number, originY?: number, direction: "right" | "left" = "right") => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // Origin at the woman's hand/mouth or given coordinates
        const defaultOx = direction === "left" ? dimensionsRef.current.width * 0.84 : dimensionsRef.current.width * 0.28;
        const defaultOy = direction === "left" ? dimensionsRef.current.height * 0.72 : dimensionsRef.current.height * 0.54;
        const ox = originX !== undefined ? originX : defaultOx;
        const oy = originY !== undefined ? originY : defaultOy;

        const burstCount = 65;
        const types: ("jasmine" | "fern" | "goldDust" | "rosePetal")[] = [
          "fern",
          "jasmine",
          "goldDust",
          "rosePetal",
          "fern",
          "jasmine",
        ];

        for (let i = 0; i < burstCount; i++) {
          const baseAngle = direction === "left" ? Math.PI + 0.34 : -0.32;
          const angle = baseAngle + (Math.random() - 0.5) * 0.92;
          const speed = 4.6 + Math.random() * 8.0;

          petalsRef.current.push({
            x: ox + (Math.random() - 0.5) * 18,
            y: oy + (Math.random() - 0.5) * 18,
            size: 9 + Math.random() * 15,
            speedX: Math.cos(angle) * speed * windIntensity,
            speedY: Math.sin(angle) * speed * windIntensity - (0.45 + Math.random() * 1.25),
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.08,
            opacity: 0.9 + Math.random() * 0.1,
            type: types[i % types.length],
            flip: Math.random() * Math.PI,
            flipSpeed: 0.04 + Math.random() * 0.06,
            isBurst: true,
            life: 0,
            maxLife: 160 + Math.random() * 80,
          });
        }

        // Kick off the animation loop on-demand
        startAnimationLoop();
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctxRef.current = ctx;

      const initStaticPetals = (w: number, h: number) => {
        const count = 16;
        const types: ("jasmine" | "fern" | "goldDust" | "rosePetal")[] = [
          "fern",
          "jasmine",
          "goldDust",
          "rosePetal",
          "fern",
        ];
        const staticList: Petal[] = [];

        // Disperse delicately around the perimeter and corners so it frames content without obstructing text
        for (let i = 0; i < count; i++) {
          const isLeft = i % 2 === 0;
          const x = isLeft
            ? Math.random() * (w * 0.32)
            : w * 0.68 + Math.random() * (w * 0.3);
          const y = Math.random() * h;

          staticList.push({
            x,
            y,
            size: 10 + Math.random() * 12,
            speedX: 0,
            speedY: 0,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: 0,
            opacity: 0.32 + Math.random() * 0.22,
            type: types[i % types.length],
            flip: Math.random() * Math.PI,
            flipSpeed: 0,
            isBurst: false,
          });
        }
        staticPetalsRef.current = staticList;
      };

      const setupCanvas = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        canvas.width = w;
        canvas.height = h;
        dimensionsRef.current = { width: w, height: h };
        initStaticPetals(w, h);

        // Draw once statically immediately without starting any loop
        ctx.clearRect(0, 0, w, h);
        drawStaticPetalsOnly(ctx);
      };

      setupCanvas();

      let resizeTimeout: NodeJS.Timeout | null = null;
      const handleResize = () => {
        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          setupCanvas();
        }, 150);
      };

      window.addEventListener("resize", handleResize, { passive: true });

      return () => {
        window.removeEventListener("resize", handleResize);
        if (resizeTimeout) clearTimeout(resizeTimeout);
        if (animFrameRef.current) {
          cancelAnimationFrame(animFrameRef.current);
        }
      };
    }, [windIntensity, isStaticAmbient]);

    return (
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full will-change-transform"
      />
    );
  }
);

BlowingPetalCanvas.displayName = "BlowingPetalCanvas";

export default BlowingPetalCanvas;
