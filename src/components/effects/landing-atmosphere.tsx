"use client";

import { useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

import { useParticleField } from "@/hooks/use-particle-field";
import styles from "@/components/home/landing.module.css";

export function LandingAtmosphere({ children }: { children: ReactNode }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [effectsEnabled, setEffectsEnabled] = useState(true);

  useParticleField(sceneRef, canvasRef, effectsEnabled);

  return (
    <div className={styles.scene} ref={sceneRef} data-effects-paused={!effectsEnabled}>
      <canvas className={styles.canvas} ref={canvasRef} aria-hidden="true" />

      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />

      <button
        type="button"
        className={styles.effectsToggle}
        onClick={() => setEffectsEnabled((value) => !value)}
      >
        {effectsEnabled ? (
          <Pause size={16} aria-hidden="true" />
        ) : (
          <Play size={16} aria-hidden="true" />
        )}

        {effectsEnabled ? "Hide effects & live info" : "Show effects & live info"}
      </button>

      {children}
    </div>
  );
}
