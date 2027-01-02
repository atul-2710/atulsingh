"use client";

import type { PointerEvent, ReactNode } from "react";

import { motion, useMotionValue, useSpring } from "motion/react";

// Wrap a button or link so that it leans towards the mouse.
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 320, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 320, damping: 20 });

  function move(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * strength);
    y.set((event.clientY - box.top - box.height / 2) * strength);
  }

  return (
    <span
      className="inline-block"
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.span className="inline-block" style={{ x: smoothX, y: smoothY }}>
        {children}
      </motion.span>
    </span>
  );
}
