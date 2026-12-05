"use client";

import { useEffect, useRef, type MutableRefObject } from "react";

interface PortraitEyeTrackerProps {
  tiltRef: MutableRefObject<{ x: number; y: number }>;
  stageRef: MutableRefObject<HTMLDivElement | null>;
  hiddenBeforeIntro?: boolean;
}

const EYES = [
  { cx: 280, cy: 123, rx: 12.5, ry: 4.2, rot: -0.14, patchR: 6.5 },
  { cx: 342, cy: 113, rx: 12.5, ry: 4.2, rot: -0.14, patchR: 6.5 },
];

export function PortraitEyeTracker({
  tiltRef,
  stageRef,
  hiddenBeforeIntro = false,
}: PortraitEyeTrackerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const offSuit = document.createElement("canvas");
    offSuit.width = canvas.width;
    offSuit.height = canvas.height;
    const offCtx = offSuit.getContext("2d");
    if (!offCtx) return;

    const irisPatches = EYES.map(() => {
      const c = document.createElement("canvas");
      c.width = 20;
      c.height = 20;
      return c;
    });

    let imgReady = false;
    let targetNormX = 0;
    let targetNormY = 0;
    let curNormX = 0;
    let curNormY = 0;

    const baseImg = new Image();
    baseImg.onload = () => {
      offCtx.clearRect(0, 0, offSuit.width, offSuit.height);
      offCtx.drawImage(baseImg, 0, 0, offSuit.width, offSuit.height);

      EYES.forEach((eye, idx) => {
        const pCtx = irisPatches[idx].getContext("2d");
        if (!pCtx) return;
        pCtx.clearRect(0, 0, 20, 20);
        pCtx.drawImage(
          offSuit,
          eye.cx - 10,
          eye.cy - 10,
          20,
          20,
          0,
          0,
          20,
          20
        );
        pCtx.globalCompositeOperation = "destination-in";
        const g = pCtx.createRadialGradient(10, 10, 1.5, 10, 10, eye.patchR + 1.5);
        g.addColorStop(0, "rgba(0,0,0,0.92)");
        g.addColorStop(0.55, "rgba(0,0,0,0.55)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        pCtx.fillStyle = g;
        pCtx.fillRect(0, 0, 20, 20);
        pCtx.globalCompositeOperation = "source-over";
      });

      imgReady = true;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(offSuit, 0, 0);
    };
    baseImg.src = "/images/portrait/daffa-handfolded.png";

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const eyeAnchorX = rect.left + rect.width * 0.49;
      const eyeAnchorY = rect.top + rect.height * 0.22;
      const dx =
        (e.clientX - eyeAnchorX) / Math.max(window.innerWidth * 0.45, 200);
      const dy =
        (e.clientY - eyeAnchorY) / Math.max(window.innerHeight * 0.45, 180);
      targetNormX = Math.max(-1, Math.min(1, dx));
      targetNormY = Math.max(-1, Math.min(1, dy));
    };

    const onPointerLeave = () => {
      targetNormX = 0;
      targetNormY = 0;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerleave", onPointerLeave);

    let rafId = 0;
    const renderEyes = () => {
      if (imgReady) {
        curNormX += (targetNormX - curNormX) * 0.1;
        curNormY += (targetNormY - curNormY) * 0.1;
        tiltRef.current.y = curNormX * 3.6;
        tiltRef.current.x = -curNormY * 2.2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(offSuit, 0, 0);

        const shiftX = curNormX * 1.9;
        const shiftY = curNormY * 0.7;

        if (Math.abs(shiftX) > 0.05 || Math.abs(shiftY) > 0.03) {
          EYES.forEach((eye, idx) => {
            ctx.save();
            ctx.beginPath();
            ctx.ellipse(
              eye.cx,
              eye.cy,
              eye.rx,
              eye.ry,
              eye.rot,
              0,
              Math.PI * 2
            );
            ctx.clip();
            ctx.globalAlpha = 0.86;
            ctx.drawImage(
              irisPatches[idx],
              eye.cx - 10 + shiftX,
              eye.cy - 10 + shiftY
            );
            ctx.restore();
          });
        }
      }
      rafId = requestAnimationFrame(renderEyes);
    };
    rafId = requestAnimationFrame(renderEyes);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [stageRef, tiltRef]);

  return (
    <div
      id="portrait-stage"
      ref={stageRef}
      className="portrait-stage relative z-20 mx-auto"
      style={{ cursor: "default", opacity: hiddenBeforeIntro ? 0 : undefined }}
    >
      <canvas
        id="portrait-mask-canvas"
        ref={canvasRef}
        width={600}
        height={600}
      />
    </div>
  );
}
