"use client";

import React, { useEffect, useRef, useImperativeHandle, forwardRef } from "react";

export interface BlowingPetalCanvasHandle {
  triggerBlowGust: (originX?: number, originY?: number) => void;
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

    // Expose triggerBlowGust to parent components
    useImperativeHandle(ref, () => ({
      triggerBlowGust: (originX?: number, originY?: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // Origin at the woman's cupped hand or given coordinates
        const ox = originX !== undefined ? originX : canvas.width * 0.28;
        const oy = originY !== undefined ? originY : canvas.height * 0.54;

        const burstCount = 75;
        const types: ("jasmine" | "fern" | "goldDust" | "rosePetal")[] = [
          "fern",
          "jasmine",
          "goldDust",
          "rosePetal",
          "fern",
          "jasmine",
        ];

        for (let i = 0; i < burstCount; i++) {
          const angle = -0.32 + (Math.random() - 0.42) * 0.98;
          const speed = 5.0 + Math.random() * 9.5;

          petalsRef.current.push({
            x: ox + (Math.random() - 0.5) * 25,
            y: oy + (Math.random() - 0.5) * 25,
            size: 10 + Math.random() * 18,
            speedX: Math.cos(angle) * speed * windIntensity,
            speedY: Math.sin(angle) * speed * windIntensity - (0.6 + Math.random() * 1.6),
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.08,
            opacity: 0.92 + Math.random() * 0.08,
            type: types[i % types.length],
            flip: Math.random() * Math.PI,
            flipSpeed: 0.04 + Math.random() * 0.06,
            isBurst: true,
            life: 0,
            maxLife: 180 + Math.random() * 90,
          });
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let animationFrameId: number;
      let width = (canvas.width = window.innerWidth);
      let height = (canvas.height = window.innerHeight);

      const handleResize = () => {
        if (!canvas) return;
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initStaticPetals();
      };

      window.addEventListener("resize", handleResize);

      // Baseline static/ambient botanical petals
      // User requirement: "Petals static"
      const initStaticPetals = () => {
        const count = 18;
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
            ? Math.random() * (width * 0.32)
            : width * 0.68 + Math.random() * (width * 0.3);
          const y = Math.random() * height;

          staticList.push({
            x,
            y,
            size: 10 + Math.random() * 12,
            speedX: 0,
            speedY: 0,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: 0,
            opacity: 0.35 + Math.random() * 0.25,
            type: types[i % types.length],
            flip: Math.random() * Math.PI,
            flipSpeed: 0,
            isBurst: false,
          });
        }
        staticPetalsRef.current = staticList;
      };

      initStaticPetals();

      // Rendering loop
      const render = () => {
        ctx.clearRect(0, 0, width, height);

        // 1. Draw Static Ambient Botanical Petals (no movement, graceful light opacity)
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

        // 2. Draw Dynamic Flying Burst Petals (triggered when user clicks "Blow Petals")
        const burstList = petalsRef.current;
        for (let i = burstList.length - 1; i >= 0; i--) {
          const p = burstList[i];

          // Physics update
          p.x += p.speedX;
          p.y += p.speedY;
          p.rotation += p.rotationSpeed;
          p.flip += p.flipSpeed;

          // Air friction & gravity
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

        animationFrameId = requestAnimationFrame(render);
      };

      // Helper function to draw delicate botanical illustrations
      function drawBotanicalPetal(
        c: CanvasRenderingContext2D,
        type: Petal["type"],
        size: number
      ) {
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
      }

      render();

      return () => {
        window.removeEventListener("resize", handleResize);
        cancelAnimationFrame(animationFrameId);
      };
    }, [windIntensity, isStaticAmbient]);

    return (
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />
    );
  }
);

BlowingPetalCanvas.displayName = "BlowingPetalCanvas";

export default BlowingPetalCanvas;
