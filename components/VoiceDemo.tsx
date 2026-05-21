"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const COMMANDS = [
  "Aura, dim the kitchen lights.",
  "Aura, lock the front door.",
  "Aura, set movie mode.",
  "Aura, good night.",
];

const WAVEFORM_BARS = Array.from({ length: 32 }, (_, i) => i);

export default function VoiceDemo() {
  const [cmdIndex, setCmdIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const cycle = () => {
      setVisible(false);
      setTimeout(() => {
        setCmdIndex((i) => (i + 1) % COMMANDS.length);
        setVisible(true);
      }, 400);
    };

    const id = setInterval(cycle, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="relative py-40 flex flex-col items-center justify-center overflow-hidden noise-overlay"
      style={{
        minHeight: "90vh",
        background:
          "linear-gradient(170deg, var(--color-blue-deep) 0%, #0d2040 50%, var(--color-blue-deep) 100%)",
      }}
    >
      {/* Noise grain */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
        <p
          className="text-xs font-semibold uppercase tracking-[0.22em] mb-12"
          style={{ color: "var(--color-brown-soft)" }}
        >
          Voice First
        </p>

        {/* Waveform */}
        <div className="flex items-center justify-center gap-1 mb-16 h-20">
          {WAVEFORM_BARS.map((i) => (
            <motion.div
              key={i}
              className="rounded-full flex-shrink-0"
              style={{
                width: 4,
                backgroundColor: "var(--color-brown)",
              }}
              animate={{
                height: [
                  8,
                  Math.random() * 60 + 12,
                  Math.random() * 40 + 8,
                  Math.random() * 70 + 16,
                  8,
                ],
              }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
                delay: i * 0.04,
              }}
            />
          ))}
        </div>

        {/* Rotating commands */}
        <div className="h-24 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {visible && (
              <motion.h2
                key={cmdIndex}
                className="text-white font-black text-center"
                style={{
                  fontSize: "clamp(1.8rem, 4vw, 3.5rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              >
                "{COMMANDS[cmdIndex]}"
              </motion.h2>
            )}
          </AnimatePresence>
        </div>

        <motion.p
          className="text-white/40 text-sm mt-8"
          style={{ letterSpacing: "0.1em" }}
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          100% local processing · No cloud · Always private
        </motion.p>
      </div>
    </section>
  );
}
