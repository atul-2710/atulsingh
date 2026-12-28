"use client";

import { useEffect, type RefObject } from "react";

type Point = {
  x: number;
  y: number;
};

type Particle = Point & {
  vx: number;
  vy: number;
  z: number;
  r: number;
  sx: number;
  sy: number;
};

type OrientationConstructor = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function useParticleField(
  sceneRef: RefObject<HTMLDivElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
  enabled = true,
) {
  useEffect(() => {
    if (!enabled) return;

    const scene = sceneRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!scene || !canvas || !context) return;

    const root = scene;
    const cv = canvas;
    const ctx = context;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const coarse = window.matchMedia("(pointer: coarse)");

    // Canvas dimensions and particle collection.
    let width = 1;
    let height = 1;
    let particles: Particle[] = [];

    // Pointer target and smoothed positions.
    let tx = 0.5;
    let ty = 0.4;
    let px = tx;
    let py = ty;

    // Device orientation.
    let tiltX = 0;
    let tiltY = 0;
    let tiltOn = false;

    let mouse: Point | null = null;

    // Animation lifecycle.
    let frameId: number | null = null;
    let disposed = false;
    let inViewport = true;

    // Orientation permission lifecycle.
    let listeningToTilt = false;
    let permissionAsked = false;

    // --------------------------------------------------
    // Particle rendering
    // --------------------------------------------------

    function draw(animate: boolean) {
      if (animate) {
        px += (tx - px) * 0.08;
        py += (ty - py) * 0.08;
      }

      root.style.setProperty("--px", px.toFixed(3));
      root.style.setProperty("--py", py.toFixed(3));
      root.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      root.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);

      ctx.clearRect(0, 0, width, height);

      const ox = (px - 0.5) * -70;
      const oy = (py - 0.5) * -70;

      // Update particle positions.
      for (const p of particles) {
        if (animate) {
          p.x += p.vx + tiltX * 0.7 * p.z;
          p.y += p.vy + tiltY * 0.7 * p.z;

          if (p.x < -20) {
            p.x = width + 20;
          } else if (p.x > width + 20) {
            p.x = -20;
          }

          if (p.y < -20) {
            p.y = height + 20;
          } else if (p.y > height + 20) {
            p.y = -20;
          }
        }

        p.sx = p.x + ox * p.z;
        p.sy = p.y + oy * p.z;

        // Pointer repulsion.
        if (mouse && animate) {
          const dx = p.sx - mouse.x;
          const dy = p.sy - mouse.y;
          const d = Math.hypot(dx, dy);

          if (d < 150 && d > 0) {
            const f = (150 - d) * 0.025;

            p.x += (dx / d) * f;
            p.y += (dy / d) * f;
          }
        }
      }

      // Draw connections between nearby particles.
      ctx.lineWidth = 1;

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];

          const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);

          if (d < 125) {
            ctx.strokeStyle = `rgba(160,225,255,${(1 - d / 125) * 0.28 * Math.min(a.z, b.z)})`;

            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }

        // Draw connections to the pointer.
        if (mouse && animate) {
          const d = Math.hypot(a.sx - mouse.x, a.sy - mouse.y);

          if (d < 190) {
            ctx.strokeStyle = `rgba(127,240,255,${(1 - d / 190) * 0.7})`;

            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles.
      for (const p of particles) {
        ctx.fillStyle = `rgba(220,248,255,${0.35 + p.z * 0.55})`;

        ctx.beginPath();

        ctx.arc(p.sx, p.sy, p.r * p.z, 0, Math.PI * 2);

        ctx.fill();
      }
    }

    // --------------------------------------------------
    // Animation lifecycle
    // --------------------------------------------------

    function stop() {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }

      frameId = null;
    }

    function frame() {
      frameId = null;

      if (disposed || document.hidden || motion.matches || !inViewport) {
        return;
      }

      draw(true);

      frameId = window.requestAnimationFrame(frame);
    }

    function start() {
      if (frameId === null && !disposed && !document.hidden && !motion.matches && inViewport) {
        frameId = window.requestAnimationFrame(frame);
      }
    }

    // --------------------------------------------------
    // Canvas resizing
    // --------------------------------------------------

    function resize() {
      if (disposed) return;

      const rect = root.getBoundingClientRect();

      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);

      // Cap pixel density and backing-buffer size.
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2,
        Math.sqrt(12_000_000 / (width * height)),
      );

      cv.width = Math.max(1, Math.round(width * dpr));

      cv.height = Math.max(1, Math.round(height * dpr));

      ctx.setTransform(cv.width / width, 0, 0, cv.height / height, 0, 0);

      const n = clamp(Math.round((width * height) / 14000), 28, 110);

      particles = Array.from({ length: n }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,

        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,

        z: 0.35 + Math.random() * 0.65,
        r: 1 + Math.random() * 1.8,

        sx: 0,
        sy: 0,
      }));

      draw(false);
    }

    // --------------------------------------------------
    // Pointer and touch interactions
    // --------------------------------------------------

    function onPointer(event: PointerEvent) {
      if (disposed || motion.matches || document.hidden || !inViewport) {
        return;
      }

      const rect = root.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (x < 0 || y < 0 || x > width || y > height) {
        mouse = null;
        return;
      }

      mouse = { x, y };

      if (!tiltOn) {
        tx = clamp(x / width, 0, 1);
        ty = clamp(y / height, 0, 1);
      }
    }

    function clearPointer() {
      mouse = null;
    }

    function onPointerUp(event: PointerEvent) {
      if (event.pointerType === "touch") {
        clearPointer();
      }
    }

    // --------------------------------------------------
    // Device orientation
    // --------------------------------------------------

    function onTilt(event: DeviceOrientationEvent) {
      if (disposed || motion.matches || document.hidden || !inViewport || !coarse.matches) {
        return;
      }

      if (event.gamma == null || event.beta == null) {
        return;
      }

      tiltOn = true;

      tiltX = clamp(event.gamma / 35, -1, 1);
      tiltY = clamp((event.beta - 45) / 35, -1, 1);

      tx = 0.5 + tiltX * 0.5;
      ty = 0.5 + tiltY * 0.5;
    }

    const orientation = window.DeviceOrientationEvent as OrientationConstructor | undefined;

    function startTilt() {
      if (disposed || listeningToTilt) return;

      listeningToTilt = true;

      window.addEventListener("deviceorientation", onTilt);
    }

    async function requestTilt() {
      if (disposed || permissionAsked || motion.matches || !inViewport || !coarse.matches) {
        return;
      }

      if (!window.isSecureContext || !orientation?.requestPermission) {
        return;
      }

      permissionAsked = true;

      try {
        const permission = await orientation.requestPermission();

        if (permission === "granted") {
          startTilt();
        }
      } catch {
        // Pointer and touch interactions remain available
        // when orientation permission is denied.
      }
    }

    // --------------------------------------------------
    // Accessibility preferences
    // --------------------------------------------------

    function onMotionChange() {
      stop();

      mouse = null;

      tiltOn = false;
      tiltX = 0;
      tiltY = 0;

      tx = px = 0.5;
      ty = py = 0.4;

      draw(false);

      start();
    }

    function onPointerTypeChange() {
      tiltOn = false;
      tiltX = 0;
      tiltY = 0;

      if (
        coarse.matches &&
        window.isSecureContext &&
        orientation &&
        !orientation.requestPermission
      ) {
        startTilt();
      }
    }

    // --------------------------------------------------
    // Browser tab visibility
    // --------------------------------------------------

    function onVisibilityChange() {
      if (document.hidden) {
        stop();
        clearPointer();
      } else {
        start();
      }
    }

    // --------------------------------------------------
    // ResizeObserver
    // --------------------------------------------------

    const observer = new ResizeObserver(resize);

    observer.observe(root);

    // --------------------------------------------------
    // IntersectionObserver — Session 023
    // --------------------------------------------------

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        if (disposed || !entry) return;

        inViewport = entry.isIntersecting;

        if (inViewport) {
          start();
        } else {
          stop();

          clearPointer();

          tiltX = 0;
          tiltY = 0;
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0,
      },
    );

    visibilityObserver.observe(root);

    // --------------------------------------------------
    // Register event listeners
    // --------------------------------------------------

    window.addEventListener("resize", resize);

    root.addEventListener("pointermove", onPointer, {
      passive: true,
    });

    root.addEventListener("pointerdown", onPointer, {
      passive: true,
    });

    root.addEventListener("pointerleave", clearPointer);

    window.addEventListener("pointerup", onPointerUp);

    window.addEventListener("pointercancel", clearPointer);

    document.addEventListener("visibilitychange", onVisibilityChange);

    motion.addEventListener("change", onMotionChange);

    coarse.addEventListener("change", onPointerTypeChange);

    root.addEventListener("click", requestTilt);

    // Initialize the particle field.
    onPointerTypeChange();
    resize();
    start();

    // --------------------------------------------------
    // Cleanup
    // --------------------------------------------------

    return () => {
      disposed = true;

      stop();

      observer.disconnect();
      visibilityObserver.disconnect();

      window.removeEventListener("resize", resize);

      root.removeEventListener("pointermove", onPointer);

      root.removeEventListener("pointerdown", onPointer);

      root.removeEventListener("pointerleave", clearPointer);

      window.removeEventListener("pointerup", onPointerUp);

      window.removeEventListener("pointercancel", clearPointer);

      window.removeEventListener("deviceorientation", onTilt);

      root.removeEventListener("click", requestTilt);

      document.removeEventListener("visibilitychange", onVisibilityChange);

      motion.removeEventListener("change", onMotionChange);

      coarse.removeEventListener("change", onPointerTypeChange);

      for (const property of ["--px", "--py", "--mx", "--my"]) {
        root.style.removeProperty(property);
      }
    };
  }, [sceneRef, canvasRef, enabled]);
}
