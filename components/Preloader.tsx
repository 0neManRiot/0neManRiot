"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    let current = 0;
    const DURATION = 2200;
    const STEPS = 100;
    const stepTime = DURATION / STEPS;

    intervalRef.current = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= 100) {
        clearInterval(intervalRef.current!);
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 800);
        }, 200);
      }
    }, stepTime);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: "var(--color-blue-deep)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="text-white font-black tabular-nums select-none"
            style={{
              fontFamily: "var(--font-poppins)",
              fontSize: "clamp(5rem, 20vw, 14rem)",
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: "-0.05em",
            }}
            animate={done ? { scale: 1.15, opacity: 0 } : {}}
            transition={{ duration: 0.4, ease: "easeIn" }}
          >
            {String(count).padStart(2, "0")}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
