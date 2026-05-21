"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const PRIMARY = {
  quote:
    "David came in, assessed the whole house in an afternoon, and had everything running in two days. I don't even think about my home systems anymore — they just work.",
  author: "Marcus T.",
  role: "Homeowner, Hermosa Beach",
};

const SECONDARY = [
  {
    quote:
      "I tried three other integrators. None of them could get my legacy HVAC talking to Home Assistant. David figured it out in an hour. The man is a savant with RS-485.",
    author: "Priya R.",
    role: "Tech Lead, South Bay",
  },
  {
    quote:
      "Zero cloud, full control. My Frigate setup catches every package, every visitor — and none of it touches the internet. Exactly what I wanted.",
    author: "James K.",
    role: "Privacy-conscious homeowner",
  },
  {
    quote:
      "The Project Aura monitor he built is legitimately the best air quality display I've seen. Looks like a product you'd pay $800 for. Paid $499.",
    author: "Lisa M.",
    role: "Interior Designer, LA",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.15,
  });

  return (
    <section
      ref={ref}
      style={{ backgroundColor: "var(--color-paper)" }}
    >
      {/* Top double rule */}
      <div style={{ borderTop: "1px solid var(--color-rule)" }} />
      <div
        style={{
          borderTop: "3px solid var(--color-ink)",
          marginTop: "2px",
        }}
      />

      <div
        className="max-w-[1440px] mx-auto px-8 md:px-16"
        style={{
          paddingTop: "var(--space-3xl)",
          paddingBottom: "var(--space-3xl)",
        }}
      >
        {/* Section label row */}
        <div
          className="flex items-center justify-between"
          style={{
            borderBottom: "1px solid var(--color-rule)",
            paddingBottom: "0.875rem",
            marginBottom: "var(--space-2xl)",
          }}
        >
          <span
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "0.60rem",
              fontVariant: "small-caps",
              letterSpacing: "0.20em",
              color: "var(--color-ink-3)",
            }}
          >
            Client&nbsp;Testimonials
          </span>
          <span
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "0.60rem",
              fontVariant: "small-caps",
              letterSpacing: "0.16em",
              color: "var(--color-ink-3)",
            }}
          >
            §&nbsp;07
          </span>
        </div>

        {/* T1 Primary pull-quote with marginalia */}
        <div
          className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-12"
          style={{ marginBottom: "var(--space-3xl)" }}
        >
          {/* Marginalia column */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            {/* Large opening quotation mark */}
            <div
              aria-hidden="true"
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontStyle: "italic",
                fontSize: "clamp(5rem, 10vw, 8rem)",
                lineHeight: 1,
                color: "var(--color-warm)",
                userSelect: "none",
              }}
            >
              "
            </div>
            {/* Attribution in margin */}
            <div>
              <p
                style={{
                  fontFamily: "var(--font-poppins)",
                  fontWeight: 700,
                  fontSize: "0.65rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                  color: "var(--color-ink)",
                  marginBottom: "4px",
                }}
              >
                {PRIMARY.author}
              </p>
              <p
                style={{
                  fontFamily: "Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "0.65rem",
                  color: "var(--color-ink-3)",
                  lineHeight: 1.5,
                }}
              >
                {PRIMARY.role}
              </p>
            </div>
          </div>

          {/* Pull-quote text — bordered left in warm color */}
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "clamp(1.2rem, 2.2vw, 1.85rem)",
              lineHeight: 1.52,
              color: "var(--color-ink)",
              borderLeft: "3px solid var(--color-warm)",
              paddingLeft: "2rem",
              margin: 0,
            }}
          >
            {PRIMARY.quote}
          </motion.blockquote>
        </div>

        {/* Hairline separator */}
        <div
          style={{
            borderTop: "1px solid var(--color-rule)",
            marginBottom: "var(--space-2xl)",
          }}
        />

        {/* Secondary quotes — three-column typographic stack */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-14">
          {SECONDARY.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                ease: [0.25, 1, 0.5, 1],
                delay: 0.28 + i * 0.10,
              }}
            >
              <p
                style={{
                  fontFamily: "Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "clamp(0.82rem, 1.1vw, 0.96rem)",
                  lineHeight: 1.68,
                  color: "var(--color-ink-2)",
                  marginBottom: "1.25rem",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <p
                style={{
                  fontFamily: "var(--font-poppins)",
                  fontWeight: 700,
                  fontSize: "0.60rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                  color: "var(--color-ink)",
                  marginBottom: "3px",
                }}
              >
                {t.author}
              </p>
              <p
                style={{
                  fontFamily: "Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "0.60rem",
                  color: "var(--color-ink-3)",
                }}
              >
                {t.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
