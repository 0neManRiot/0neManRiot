"use client";

import { motion } from "framer-motion";

const WORDS =
  "LIGHTING · CLIMATE · SECURITY · AUDIO · VOICE · SCENES · ENERGY · ";

export default function Marquee() {
  const repeated = WORDS.repeat(3);

  return (
    <div
      className="overflow-hidden py-8 border-t border-b"
      style={{
        backgroundColor: "var(--color-cream)",
        borderColor: "rgba(45,101,164,0.1)",
      }}
    >
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-33.333%"] }}
        transition={{
          duration: 40,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {[repeated, repeated].map((text, i) => (
          <span
            key={i}
            className="text-outlined pr-16 font-black uppercase select-none flex-shrink-0"
            style={{
              fontFamily: "var(--font-poppins)",
              fontWeight: 900,
              fontSize: "clamp(3rem, 6vw, 6rem)",
              WebkitTextStroke: "2px var(--color-blue)",
              color: "transparent",
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
