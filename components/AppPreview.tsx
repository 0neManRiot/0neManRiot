"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Wifi, Sliders, Zap } from "lucide-react";

const STEPS = [
  {
    icon: Wifi,
    title: "Connect",
    desc: "Drop in your credentials. Every Zigbee, Z-Wave, WiFi, and IP device surfaces automatically in Home Assistant.",
  },
  {
    icon: Sliders,
    title: "Customize",
    desc: "Build automations in plain English or YAML. Set schedules, scenes, triggers — as complex or as simple as you want.",
  },
  {
    icon: Zap,
    title: "Control",
    desc: "Voice, app, button, or automatic. Your home reacts in under 80ms. No internet required, ever.",
  },
];

export default function AppPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const onMouseMove = (e: MouseEvent) => {
      const el = phoneRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      setTilt({ x: dy * 8, y: -dx * 8 });
    };
    const onMouseLeave = () => setTilt({ x: 0, y: 0 });

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const phoneY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const chip1Y = useTransform(scrollYProgress, [0, 1], [20, -80]);
  const chip2Y = useTransform(scrollYProgress, [0, 1], [-20, 60]);
  const chip3Y = useTransform(scrollYProgress, [0, 1], [60, -30]);

  const springConfig = { stiffness: 80, damping: 20 };
  const phoneYSpring = useSpring(phoneY, springConfig);

  return (
    <section
      id="app"
      ref={containerRef}
      className="py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, var(--color-blue-deep) 0%, var(--color-blue) 60%, #1e4f8a 100%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Left: Copy */}
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-6"
              style={{ color: "var(--color-brown-soft)" }}
            >
              The AURA App
            </p>
            <h2
              className="font-black text-white mb-8"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 5rem)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                lineHeight: 1.05,
              }}
            >
              ONE SCREEN.
              <br />
              EVERYTHING.
            </h2>
            <p
              className="text-white/70 text-lg leading-relaxed mb-16 max-w-[460px]"
              style={{ lineHeight: 1.6 }}
            >
              The Home Assistant dashboard, tuned for your specific setup. No
              generic tiles — just the controls you use, where you expect them.
            </p>

            <div className="space-y-10">
              {STEPS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="flex gap-6 items-start">
                    <div
                      className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: "rgba(139,94,60,0.3)" }}
                    >
                      <Icon size={20} style={{ color: "var(--color-brown-soft)" }} />
                    </div>
                    <div>
                      <p
                        className="text-white font-black text-xl mb-2"
                        style={{ fontWeight: 900, letterSpacing: "-0.02em" }}
                      >
                        {i + 1}. {step.title}
                      </p>
                      <p className="text-white/60 text-sm leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Phone mockup */}
          <div className="relative flex justify-center items-center h-[700px]">
            <motion.div
              ref={phoneRef}
              className="relative"
              style={{ y: phoneYSpring }}
              animate={{ rotateX: tilt.x, rotateY: tilt.y }}
              transition={{ type: "spring", stiffness: 200, damping: 30 }}
            >
              {/* Phone frame */}
              <div
                className="relative w-[280px] h-[580px] rounded-[40px] overflow-hidden border-4"
                style={{
                  borderColor: "rgba(255,255,255,0.15)",
                  background:
                    "linear-gradient(135deg, rgba(27,63,107,0.9) 0%, rgba(14,22,34,0.95) 100%)",
                  boxShadow:
                    "0 40px 100px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)",
                }}
                data-cursor
              >
                {/* Notch */}
                <div
                  className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full"
                  style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                />

                {/* Screen UI */}
                <div className="p-5 pt-14 space-y-3">
                  <p
                    className="text-white/40 text-xs font-semibold uppercase tracking-widest"
                  >
                    Good morning
                  </p>
                  <p className="text-white font-black text-2xl" style={{ fontWeight: 900 }}>
                    Home
                  </p>

                  {/* Tiles */}
                  {[
                    { label: "Living Room", val: "22°", active: true },
                    { label: "Lighting", val: "6 on", active: true },
                    { label: "Security", val: "Armed", active: false },
                    { label: "Energy", val: "1.2kW", active: true },
                  ].map((tile) => (
                    <div
                      key={tile.label}
                      className="rounded-2xl p-4 flex justify-between items-center"
                      style={{
                        backgroundColor: tile.active
                          ? "rgba(45,101,164,0.4)"
                          : "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <span className="text-white/70 text-xs">{tile.label}</span>
                      <span className="text-white font-semibold text-sm">
                        {tile.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Floating chips */}
            <motion.div
              className="absolute top-20 -left-8 px-4 py-2 rounded-xl text-white text-xs font-semibold"
              style={{
                y: chip1Y,
                backgroundColor: "rgba(45,101,164,0.85)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              🌡️ 72°F — Perfect
            </motion.div>

            <motion.div
              className="absolute top-1/3 -right-4 px-4 py-2 rounded-xl text-white text-xs font-semibold"
              style={{
                y: chip2Y,
                backgroundColor: "rgba(139,94,60,0.85)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              🔒 Front door locked
            </motion.div>

            <motion.div
              className="absolute bottom-24 -left-4 px-4 py-2 rounded-xl text-white text-xs font-semibold"
              style={{
                y: chip3Y,
                backgroundColor: "rgba(27,63,107,0.9)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              🎵 Now playing
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
