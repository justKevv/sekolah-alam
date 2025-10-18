"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Image from "next/image";

/**
 * Animates /Group 139.svg from bottom-right to top-left when the element
 * with `data-section="sixth"` becomes visible. Uses IntersectionObserver to
 * trigger the animation and checks scroll direction so it triggers when
 * scrolling down into the Sixth section.
 */
export default function Group139Transition() {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const progress = useMotionValue(0);
  const y = useTransform(progress, [0, 0.9], ["88vh", "-110vh"]);
  const scale = useTransform(progress, [0, 0.9], [0.6, 2.9]);

  const targetRef = useRef<HTMLElement | null>(null);
  const startRef = useRef(0);
  const endRef = useRef(1);
  const rafRef = useRef<number | undefined>(undefined);

  const clamp = (value: number, min = 0, max = 1) =>
    Math.min(Math.max(value, min), max);

  const recalculateBounds = useCallback(() => {
    if (!targetRef.current) return;
    const rect = targetRef.current.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const height = rect.height || window.innerHeight;

    // Start the animation just before the section enters view
    startRef.current = absoluteTop - window.innerHeight;
    // End when the section is mostly within the viewport
    endRef.current = absoluteTop + height * 0.8;
  }, []);

  const updateProgress = useCallback(() => {
    if (!targetRef.current) {
      progress.set(0);
      setIsVisible(false);
      return;
    }

    const viewportCenter = window.scrollY + window.innerHeight / 2;
    const distance = endRef.current - startRef.current || 1;
    const raw = (viewportCenter - startRef.current) / distance;
    const clamped = clamp(raw);
    progress.set(clamped);
    setIsVisible(clamped > 0.02 && clamped <= 1);
  }, [progress]);

  useEffect(() => {
    setMounted(true);
    if (typeof window === "undefined") return;

    targetRef.current = document.querySelector(
      '[data-section="sixth"]'
    ) as HTMLElement | null;

    if (!targetRef.current) return;

    recalculateBounds();
    updateProgress();

    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(updateProgress);
    };

    const onResize = () => {
      recalculateBounds();
      updateProgress();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [recalculateBounds, updateProgress]);

  // If component isn't mounted on client (safety), render nothing
  if (!mounted) return null;

  return (
    <motion.div
      style={{
        position: "fixed",
        top: -100,
        right: 0,
        zIndex: 1,
        pointerEvents: "none",
        opacity: isVisible ? 1 : 0,
        transformOrigin: "100% 100%",
        scale,
        y,
      }}
    >
      {/* Use Next.js Image so we keep optimizations while animating */}
      <Image
          src="/Ombak buih.svg"
        alt="transition-accent"
        width={0}
        height={0}
        sizes="1439px"
        style={{
          width: "1439px",
          height: "auto",
          display: "block",
        }}
        draggable={false}
      />
    </motion.div>
  );
}
