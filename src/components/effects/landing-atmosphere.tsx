"use client";

import { useRef, type ReactNode } from "react";
import { useParticleField } from "@/hooks/use-particle-field";
import styles from "@/components/home/landing.module.css";

export function LandingAtmosphere({ children }: { children: ReactNode }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useParticleField(sceneRef, canvasRef);

  return (
    <div className={styles.scene} ref={sceneRef}>
      <canvas className={styles.canvas} ref={canvasRef} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      {children}
    </div>
  );
}
