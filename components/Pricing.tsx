"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const TIERS = [
  {
    name: "Essential",
    price: "$249",
    unit: "/ kit",
    desc: "DIY kit — you assemble, we support.",
    highlight: false,
    cta: "Order Kit →",
  },
  {
    name: "Signature",
    price: "$499",
    unit: "/ unit",
    desc: "Pre-assembled, tested, and flashed. Plug in and go.",
    highlight: true,
    cta: "Order Assembled →",
  },
  {
    name: "Estate",
    price: "Custom",
    unit: "",
    desc: "Whole-home design, install, and configuration.",
    highlight: false,
    cta: "Get a Quote →",
  },
];

const ROWS: { label: string; values: (boolean | string)[] }[] = [
  { label: "Waveshare ESP32-S3 Touch Display",        values: [true,  true,  "—"]  },
  { label: "Sensirion SEN66 sensor",                  values: [true,  true,  "—"]  },
  { label: "PM2.5 · CO₂ · VOC · NOx · Temp · RH",   values: [true,  true,  "—"]  },
  { label: "Home Assistant auto-discovery",            values: [true,  true,  true] },
  { label: "Assembly guide + video walkthrough",       values: [true,  true,  "—"]  },
  { label: "Pre-assembled & tested",                   values: [false, true,  true] },
  { label: "1-year warranty",                          values: [false, true,  true] },
  { label: "Custom dashboard setup",                   values: [false, false, true] },
  { label: "Full site survey & system design",         values: [false, false, true] },
  { label: "Multi-zone lighting & climate",            values: [false, false, true] },
  { label: "Security & surveillance (Frigate NVR)",    values: [false, false, true] },
  { label: "Network segmentation & security",          values: [false, false, true] },
  { label: "Ongoing support contract",                 values: [false, false, true] },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <span
        style={{
          color: "var(--color-warm)",
          fontWeight: 700,
          fontSize: "0.85rem",
        }}
      >
        ✓
      </span>
    );
  }
  if (value === false) {
    return (
      <span
        style={{
          color: "var(--color-ink-3)",
          opacity: 0.35,
          fontSize: "0.85rem",
        }}
      >
        —
      </span>
    );
  }
  return (
    <span style={{ color: "var(--color-ink-3)", opacity: 0.4, fontSize: "0.8rem" }}>
      {value}
    </span>
  );
}

export default function Pricing() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.08,
  });

  return (
    <section
      ref={ref}
      id="pricing"
      style={{ backgroundColor: "var(--color-paper-2)" }}
    >
      {/* Top double rule */}
      <div style={{ borderTop: "1px solid var(--color-rule)" }} />
      <div style={{ borderTop: "3px solid var(--color-ink)", marginTop: "2px" }} />

      <div
        className="max-w-[1440px] mx-auto px-8 md:px-16"
        style={{
          paddingTop: "var(--space-3xl)",
          paddingBottom: "var(--space-3xl)",
        }}
      >
        {/* Section header row */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
            borderBottom: "1px solid var(--color-rule)",
            paddingBottom: "0.875rem",
            marginBottom: "var(--space-2xl)",
          }}
        >
          <span
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "0.60rem",
              fontVariant: "small-caps",
              letterSpacing: "0.20em",
              color: "var(--color-ink-3)",
            }}
          >
            Pricing
          </span>
          <span
            style={{
              fontFamily: "var(--font-poppins)",
              fontWeight: 900,
              fontSize: "clamp(1.4rem, 2.8vw, 2.25rem)",
              letterSpacing: "-0.04em",
              color: "var(--color-ink)",
              lineHeight: 1,
            }}
          >
            NO SUBSCRIPTIONS.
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
            §&nbsp;06
          </span>
        </div>

        {/* F3 Tabular spec sheet */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{ overflowX: "auto" }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "600px",
            }}
          >
            <thead>
              <tr>
                {/* Label column header (empty) */}
                <th
                  style={{
                    textAlign: "left",
                    padding: "0 1.25rem 1.5rem 0",
                    borderBottom: "1px solid var(--color-rule)",
                    width: "40%",
                  }}
                />
                {TIERS.map((tier) => (
                  <th
                    key={tier.name}
                    style={{
                      textAlign: "center",
                      padding: "0 1rem 1.5rem",
                      borderBottom: tier.highlight
                        ? "3px solid var(--color-accent)"
                        : "1px solid var(--color-rule)",
                      borderLeft: tier.highlight
                        ? "1px solid var(--color-rule)"
                        : "none",
                      borderRight: tier.highlight
                        ? "1px solid var(--color-rule)"
                        : "none",
                    }}
                  >
                    {/* Tier name — small caps */}
                    <div
                      style={{
                        fontFamily: "Georgia, serif",
                        fontVariant: "small-caps",
                        fontSize: "0.62rem",
                        letterSpacing: "0.18em",
                        color: tier.highlight
                          ? "var(--color-accent)"
                          : "var(--color-ink-3)",
                        marginBottom: "0.6rem",
                      }}
                    >
                      {tier.name}
                    </div>
                    {/* Price */}
                    <div
                      style={{
                        fontFamily: "var(--font-poppins)",
                        fontWeight: 900,
                        fontSize: "clamp(1.4rem, 2.8vw, 2.1rem)",
                        letterSpacing: "-0.04em",
                        color: "var(--color-ink)",
                        lineHeight: 1,
                      }}
                    >
                      {tier.price}
                      {tier.unit && (
                        <span
                          style={{
                            fontSize: "0.70rem",
                            fontWeight: 400,
                            color: "var(--color-ink-3)",
                            marginLeft: "4px",
                          }}
                        >
                          {tier.unit}
                        </span>
                      )}
                    </div>
                    {/* Description */}
                    <div
                      style={{
                        fontFamily: "Georgia, serif",
                        fontStyle: "italic",
                        fontSize: "0.68rem",
                        color: "var(--color-ink-3)",
                        marginTop: "0.5rem",
                        lineHeight: 1.5,
                      }}
                    >
                      {tier.desc}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {ROWS.map((row, i) => (
                <tr key={i}>
                  {/* Feature label */}
                  <td
                    style={{
                      padding: "0.80rem 1.25rem 0.80rem 0",
                      borderBottom: "1px solid var(--color-rule)",
                      fontFamily: "var(--font-poppins)",
                      fontSize: "0.76rem",
                      fontWeight: 400,
                      color: "var(--color-ink-2)",
                      lineHeight: 1.4,
                    }}
                  >
                    {row.label}
                  </td>

                  {/* Value cells */}
                  {TIERS.map((tier, ti) => (
                    <td
                      key={tier.name}
                      style={{
                        textAlign: "center",
                        padding: "0.80rem 1rem",
                        borderBottom: "1px solid var(--color-rule)",
                        borderLeft: tier.highlight
                          ? "1px solid var(--color-rule)"
                          : "none",
                        borderRight: tier.highlight
                          ? "1px solid var(--color-rule)"
                          : "none",
                        backgroundColor: tier.highlight
                          ? "oklch(97% 0.008 85 / 0.4)"
                          : "transparent",
                      }}
                    >
                      <Cell value={row.values[ti]} />
                    </td>
                  ))}
                </tr>
              ))}

              {/* CTA row */}
              <tr>
                <td style={{ padding: "2rem 0 0" }} />
                {TIERS.map((tier) => (
                  <td
                    key={tier.name}
                    style={{
                      textAlign: "center",
                      padding: "2rem 1rem 0",
                      borderLeft: tier.highlight
                        ? "1px solid var(--color-rule)"
                        : "none",
                      borderRight: tier.highlight
                        ? "1px solid var(--color-rule)"
                        : "none",
                    }}
                  >
                    {/* C3 Typographic link CTA */}
                    <a
                      href="#contact"
                      data-cursor
                      style={{
                        fontFamily: "var(--font-poppins)",
                        fontSize: "0.62rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.22em",
                        color: tier.highlight
                          ? "var(--color-accent)"
                          : "var(--color-ink)",
                        borderBottom: `1px solid ${
                          tier.highlight
                            ? "var(--color-accent)"
                            : "var(--color-ink)"
                        }`,
                        paddingBottom: "2px",
                        textDecoration: "none",
                      }}
                    >
                      {tier.cta}
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
