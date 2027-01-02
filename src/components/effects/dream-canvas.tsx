"use client";

import { useEffect, useRef } from "react";

// Drifting motes of light that move away from the pointer.
export function DreamCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const pointer = { x: -1000, y: -1000 };
    const motes = Array.from({ length: window.innerWidth < 640 ? 40 : 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 0.8 + Math.random() * 2.4,
      speed: 0.006 + Math.random() * 0.018,
      phase: Math.random() * Math.PI * 2,
    }));

    let width = 0;
    let height = 0;
    let frame = 0;
    let last = performance.now();

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
    };

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };

    const draw = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      context.clearRect(0, 0, width, height);

      for (const mote of motes) {
        mote.y -= mote.speed * seconds;
        if (mote.y < -0.02) mote.y = 1.02;

        let x = mote.x * width + Math.sin(now / 1800 + mote.phase) * 18;
        let y = mote.y * height;
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);

        if (distance > 0 && distance < 130) {
          const push = (130 - distance) * 0.35;
          x += (dx / distance) * push;
          y += (dy / distance) * push;
        }

        context.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(now / 900 + mote.phase));
        const light = document.documentElement.classList.contains("light");
        context.fillStyle = light ? "#0f7a52" : mote.size > 2.4 ? "#dfe9e6" : "#5ff0b0";
        context.shadowColor = context.fillStyle;
        context.shadowBlur = 10;
        context.beginPath();
        context.arc(x, y, mote.size, 0, Math.PI * 2);
        context.fill();
      }

      frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
