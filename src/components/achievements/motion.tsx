"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { animate, motion, useInView } from "motion/react";

export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = Math.round(latest).toLocaleString("en-IN");
      },
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{value.toLocaleString("en-IN")}</span>;
}

export function Rise({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.div>
  );
}

export function Lift({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.li className={className} whileHover={{ y: -8, rotate: -1.5, scale: 1.03 }}>
      {children}
    </motion.li>
  );
}
