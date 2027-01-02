"use client";

import type { ReactNode } from "react";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";

// Smooth scrolling and one shared spring for the whole site.
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="never"
      transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.8 }}
    >
      <ReactLenis root options={{ lerp: 0.1, anchors: true }}>
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
