"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CTABanner() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    amount: 0.25,
    once: true,
  });

  return (
    <section
      ref={ref}
      style={{
        backgroundColor: "var(--color-paper-dark)",
        position: "relative",
        overflow: "hidden",
        paddingTop: "var(--space-4xl)",
        paddingBottom: "var(--space-4xl)",
      }}
    >
      {/* Noise */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          pointerEvents: "none",
        }}
      />

      <div
        className="max-w-[1440px] mx-auto px-8 md:px-16 relative z-10"
      >
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.05 }}
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "0.60rem",
            fontVariant: "small-caps",
            letterSpacing: "0.20em",
            color: "var(--color-rule-dark)",
            marginBottom: "var(--space-xl)",
          }}
        >
          Get Started
        </motion.p>

        {/* Declaration — left-biased, -1° tilt, manifesto energy */}
        <div
          style={{
            transform: "rotate(-1deg)",
            transformOrigin: "left center",
            marginBottom: "var(--space-2xl)",
          }}
        >
          {(["READY WHEN", "YOU ARE."] as const).map((line, i) => (
            <div key={line} style={{ overflow: "hidden" }}>
              <motion.h2
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={isInView ? { clipPath: "inset(0 0% 0 0)" } : {}}
                transition={{
                  duration: 0.95,
                  ease: [0.25, 1, 0.5, 1],
                  delay: 0.12 + i * 0.12,
                }}
                style={{
                  fontFamily: "var(--font-poppins)",
                  fontWeight: 900,
                  fontSize: "clamp(3.8rem, 10.5vw, 10.5rem)",
                  letterSpacing: "-0.05em",
                  lineHeight: 1.0,
                  color: i === 0
                    ? "var(--color-paper)"
                    : "var(--color-warm)",
                }}
              >
                {line}
              </motion.h2>
            </div>
          ))}
        </div>

        {/* Hairline + typographic CTA — left/right split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.5 }}
          style={{
            borderTop: "1px solid var(--color-rule-dark)",
            paddingTop: "var(--space-lg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.5rem",
          }}
        >
          {/* Left: brief assertion */}
          <p
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontStyle: "italic",
              fontSize: "clamp(0.88rem, 1.4vw, 1.05rem)",
              lineHeight: 1.6,
              color: "var(--color-ink-3)",
              maxWidth: "380px",
            }}
          >
            One engineer. Your home. No middleman, no subscription, no cloud.
          </p>

          {/* Right: C3 typographic link — word + arrow + underline */}
          <a
            href="#contact"
            data-cursor
            style={{
              fontFamily: "var(--font-poppins)",
              fontSize: "0.68rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.26em",
              color: "var(--color-paper)",
              borderBottom: "2px solid var(--color-warm)",
              paddingBottom: "4px",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              flexShrink: 0,
              transition: "opacity 200ms",
            }}
          >
            Start Your Project&nbsp;→
          </a>
        </motion.div>
      </div>
    </section>
  );
}
