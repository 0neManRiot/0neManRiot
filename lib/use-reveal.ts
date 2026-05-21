"use client";

import { useRef, useEffect } from "react";
import { useInView } from "framer-motion";

export function useReveal(threshold = 0.2, once = true) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    amount: threshold,
    once,
  });

  return { ref, isInView };
}
