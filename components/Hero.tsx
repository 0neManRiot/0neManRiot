"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

/* Manifesto macrostructure — declaration lines, one gets a warm block-highlight */
const DECLARATIONS = [
  { text: "YOUR HOME", highlight: false },
  { text: "LISTENS.", highlight: false },
  { text: "THINKS.", highlight: true  }, /* color-block on the verb */
  { text: "RESPONDS.", highlight: false },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.05,
  });

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: "var(--color-paper-dark)" }}
    >
      {/* Noise texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div
        className="relative z-10 max-w-[1440px] mx-auto px-8 md:px-16 w-full"
        style={{
          paddingTop: "clamp(7rem, 14vw, 11rem)",
          paddingBottom: "clamp(4rem, 8vw, 8rem)",
        }}
      >
        {/* Eyebrow — small-caps serif */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.1 }}
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "0.62rem",
            fontVariant: "small-caps",
            letterSpacing: "0.22em",
            color: "var(--color-rule-dark)",
            marginBottom: "var(--space-xl)",
          }}
        >
          0neManRiot · Home Automation · Hermosa Beach, CA
        </motion.p>

        {/* Declaration headline — slightly tilted, manifesto energy */}
        <div
          style={{
            transform: "rotate(-1.5deg)",
            transformOrigin: "left center",
            marginBottom: "var(--space-xl)",
          }}
        >
          {DECLARATIONS.map((line, i) => (
            <div key={i} style={{ overflow: "hidden", lineHeight: 1.0 }}>
              <motion.h1
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={isInView ? { clipPath: "inset(0 0% 0 0)" } : {}}
                transition={{
                  duration: 1.0,
                  ease: [0.25, 1, 0.5, 1],
                  delay: 0.2 + i * 0.10,
                }}
                style={{
                  fontFamily: "var(--font-poppins)",
                  fontWeight: 900,
                  fontSize: "clamp(3.5rem, 10vw, 10rem)",
                  letterSpacing: "-0.04em",
                  lineHeight: 1.0,
                  display: "inline-block",
                  color: line.highlight
                    ? "var(--color-paper-dark)"
                    : "var(--color-paper)",
                  backgroundColor: line.highlight
                    ? "var(--color-warm)"
                    : "transparent",
                  padding: line.highlight ? "0 0.14em" : "0",
                }}
              >
                {line.text}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* Horizontal hairline — sweeps in after headline */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{
            duration: 0.8,
            ease: [0.25, 1, 0.5, 1],
            delay: 0.72,
          }}
          style={{
            height: "1px",
            backgroundColor: "var(--color-rule-dark)",
            transformOrigin: "left",
            marginBottom: "var(--space-xl)",
          }}
        />

        {/* Body + CTA row */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end"
        >
          {/* Left: short assertion paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.82 }}
          >
            <p
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontStyle: "italic",
                fontSize: "clamp(1rem, 1.8vw, 1.25rem)",
                lineHeight: 1.6,
                color: "var(--color-ink-3)",
                maxWidth: "520px",
              }}
            >
              Local, open-source, no-cloud home automation built by one engineer
              in&nbsp;LA. Every device talks to each other.{" "}
              <span style={{ color: "var(--color-warm-soft)" }}>
                Nothing talks to a server.
              </span>
            </p>
          </motion.div>

          {/* Right: typographic CTAs — no pill buttons */}
          <motion.div
            className="flex flex-col gap-4 md:items-end"
            initial={{ opacity: 0, y: 14 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.96 }}
          >
            <a
              href="#contact"
              data-cursor
              style={{
                fontFamily: "var(--font-poppins)",
                fontSize: "0.70rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.24em",
                color: "var(--color-paper)",
                borderBottom: "1px solid var(--color-warm)",
                paddingBottom: "4px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                transition: "opacity 200ms",
              }}
            >
              Book a Consult <ArrowRight size={11} />
            </a>
            <a
              href="#system"
              data-cursor
              style={{
                fontFamily: "var(--font-poppins)",
                fontSize: "0.70rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.24em",
                color: "var(--color-rule-dark)",
                borderBottom: "1px solid var(--color-rule-dark)",
                paddingBottom: "4px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                transition: "opacity 200ms",
              }}
            >
              See the System <ArrowRight size={11} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
