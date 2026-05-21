"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | null>(null);
  const isHoveringRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseEnterInteractive = () => {
      isHoveringRef.current = true;
      dot?.classList.add("scale-[3]", "mix-blend-difference");
      ring?.classList.add("scale-[2.5]", "opacity-50");
    };

    const onMouseLeaveInteractive = () => {
      isHoveringRef.current = false;
      dot?.classList.remove("scale-[3]", "mix-blend-difference");
      ring?.classList.remove("scale-[2.5]", "opacity-50");
    };

    const interactiveEls = document.querySelectorAll(
      "a, button, [data-cursor]"
    );
    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", onMouseEnterInteractive);
      el.addEventListener("mouseleave", onMouseLeaveInteractive);
    });

    window.addEventListener("mousemove", onMouseMove);

    function animate() {
      const lerp = 0.12;
      ringPos.current.x +=
        (mousePos.current.x - ringPos.current.x) * lerp;
      ringPos.current.y +=
        (mousePos.current.y - ringPos.current.y) * lerp;

      if (dot) {
        dot.style.left = `${mousePos.current.x}px`;
        dot.style.top = `${mousePos.current.y}px`;
      }
      if (ring) {
        ring.style.left = `${ringPos.current.x}px`;
        ring.style.top = `${ringPos.current.y}px`;
      }

      rafRef.current = requestAnimationFrame(animate);
    }

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      interactiveEls.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnterInteractive);
        el.removeEventListener("mouseleave", onMouseLeaveInteractive);
      });
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-cream transition-transform duration-150"
        style={{ left: -100, top: -100 }}
      />
      <div
        ref={ringRef}
        className="fixed z-[9998] pointer-events-none -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-cream/60 transition-transform duration-300"
        style={{ left: -100, top: -100 }}
      />
    </>
  );
}
