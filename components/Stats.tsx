"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";

interface StatItem {
  value: string;
  numeric: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { value: "99.7%", numeric: 99.7, suffix: "%", label: "System Uptime" },
  { value: "< 80ms", numeric: 80, suffix: "ms", label: "Voice Latency" },
  { value: "200+", numeric: 200, suffix: "+", label: "Compatible Devices" },
];

function AnimatedNumber({ stat, isInView }: { stat: StatItem; isInView: boolean }) {
  const [display, setDisplay] = useState("00");
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isInView) return;

    const start = performance.now();
    const duration = 2000;
    const target = stat.numeric;

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      if (stat.suffix === "%") {
        setDisplay(current.toFixed(1));
      } else {
        setDisplay(Math.floor(current).toString());
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isInView, stat]);

  const formatted =
    stat.suffix === "ms"
      ? `< ${display}ms`
      : stat.suffix === "+"
      ? `${display}+`
      : `${display}%`;

  return (
    <span
      className="tabular-nums font-black block"
      style={{
        fontSize: "clamp(3.5rem, 7vw, 7rem)",
        fontWeight: 900,
        letterSpacing: "-0.04em",
        lineHeight: 1,
        color: "var(--color-blue)",
      }}
    >
      {formatted}
    </span>
  );
}

export default function Stats() {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    amount: 0.3,
    once: true,
  });

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-32"
      style={{ backgroundColor: "var(--color-cream)" }}
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="px-12 py-12 text-center"
              style={{
                borderRight:
                  i < STATS.length - 1
                    ? "1px solid var(--color-brown-soft)"
                    : "none",
              }}
            >
              <AnimatedNumber stat={stat} isInView={isInView} />
              <p
                className="mt-4 text-xs font-semibold uppercase tracking-[0.18em]"
                style={{ color: "var(--color-ink)", opacity: 0.5 }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
