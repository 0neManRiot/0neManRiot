"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";

const PANELS = [
  {
    index: "01",
    title: "Lighting",
    desc: "Every zone. Every mood. Automated schedules, occupancy sensing, and scene triggers — all local, zero cloud.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900",
    dark: true,
  },
  {
    index: "02",
    title: "Climate",
    desc: "Radiant, forced air, mini-split — your HVAC speaks MQTT now. Precision scheduling meets real air-quality data.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900",
    dark: false,
  },
  {
    index: "03",
    title: "Security",
    desc: "Frigate NVR, Reolink cams, door/window sensors — 100% on-premise. Clips stay on your drives, never a stranger's server.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=900",
    dark: true,
  },
  {
    index: "04",
    title: "Audio",
    desc: "Whole-home music without Sonos fees. Snapcast + Mopidy + Spotify Connect, all orchestrated through your dashboard.",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=900",
    dark: false,
  },
];

export default function SystemScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let gsap: typeof import("gsap").gsap;
    let ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;

    const init = async () => {
      const gsapModule = await import("gsap");
      const stModule = await import("gsap/ScrollTrigger");
      gsap = gsapModule.gsap;
      ScrollTrigger = stModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const section = sectionRef.current;
      const track = trackRef.current;
      const progress = progressRef.current;
      if (!section || !track || !progress) return;

      const panelCount = PANELS.length;
      const scrollWidth = track.scrollWidth - window.innerWidth;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${scrollWidth + window.innerHeight}`,
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progress) {
              progress.style.width = `${self.progress * 100}%`;
            }
          },
        },
      });

      tl.to(track, {
        x: -scrollWidth,
        ease: "none",
      });
    };

    init();

    return () => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      });
    };
  }, []);

  return (
    <section
      id="system"
      ref={sectionRef}
      className="relative overflow-hidden h-screen"
    >
      {/* Horizontal track */}
      <div
        ref={trackRef}
        className="flex h-full"
        style={{ width: `${PANELS.length * 100}vw` }}
      >
        {PANELS.map((panel) => (
          <div
            key={panel.index}
            className="relative flex-shrink-0 w-screen h-full flex items-center overflow-hidden"
            style={{
              backgroundColor: panel.dark
                ? "var(--color-blue-deep)"
                : "var(--color-cream)",
            }}
          >
            <div className="w-full max-w-[1440px] mx-auto px-8 md:px-16 grid grid-cols-[auto_1fr_auto] gap-12 items-center">
              {/* Index */}
              <span
                className="font-black select-none flex-shrink-0"
                style={{
                  fontSize: "clamp(5rem, 14vw, 14rem)",
                  fontWeight: 900,
                  letterSpacing: "-0.05em",
                  lineHeight: 1,
                  WebkitTextStroke: panel.dark
                    ? "2px rgba(255,255,255,0.15)"
                    : "2px rgba(45,101,164,0.18)",
                  color: "transparent",
                }}
              >
                {panel.index}
              </span>

              {/* Center image */}
              <div className="relative h-[65vh] rounded-2xl overflow-hidden" data-cursor>
                <Image
                  src={panel.image}
                  alt={panel.title}
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: panel.dark
                      ? "linear-gradient(160deg, rgba(27,63,107,0.4) 0%, transparent 60%)"
                      : "linear-gradient(160deg, rgba(45,101,164,0.25) 0%, transparent 60%)",
                  }}
                />
              </div>

              {/* Description */}
              <div className="max-w-xs">
                <p
                  className="text-xs font-semibold uppercase tracking-[0.2em] mb-4"
                  style={{
                    color: panel.dark
                      ? "var(--color-brown-soft)"
                      : "var(--color-brown)",
                  }}
                >
                  Capability {panel.index}
                </p>
                <h3
                  className="font-black mb-6"
                  style={{
                    fontSize: "clamp(2.5rem, 4vw, 4rem)",
                    fontWeight: 900,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    color: panel.dark ? "var(--color-white)" : "var(--color-ink)",
                  }}
                >
                  {panel.title}
                </h3>
                <p
                  className="text-base leading-relaxed"
                  style={{
                    color: panel.dark
                      ? "rgba(255,255,255,0.65)"
                      : "var(--color-ink)",
                    opacity: panel.dark ? 1 : 0.7,
                  }}
                >
                  {panel.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1"
        style={{ backgroundColor: "rgba(139,94,60,0.2)" }}
      >
        <div
          ref={progressRef}
          className="h-full transition-none"
          style={{ backgroundColor: "var(--color-brown)", width: "0%" }}
        />
      </div>
    </section>
  );
}
