"use client";

import { useRef, useCallback } from "react";

export function useMagnetic(strength = 0.4, radius = 60) {
  const ref = useRef<HTMLElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < radius) {
        if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = requestAnimationFrame(() => {
          el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
        });
      } else {
        if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = requestAnimationFrame(() => {
          el.style.transform = "translate(0px, 0px)";
          el.style.transition = "transform 0.4s cubic-bezier(0.25,1,0.5,1)";
        });
      }
    },
    [strength, radius]
  );

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px)";
    el.style.transition = "transform 0.6s cubic-bezier(0.25,1,0.5,1)";
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
