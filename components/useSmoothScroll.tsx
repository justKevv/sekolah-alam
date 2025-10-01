"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

export default function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis with optimized settings for your content
    const lenis = new Lenis({
      wrapper: window,
      content: document.documentElement,
      duration: 1.4,
      lerp: 0.075,
      easing: (t) => 1 - Math.pow(1 - t, 2.2),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.15,
      touchMultiplier: 1.8,
      infinite: false,
      autoResize: true,
    });

    lenisRef.current = lenis;

    // const snapTimeoutRef: { current: ReturnType<typeof setTimeout> | null } = {
    //   current: null,
    // };
    // const isSnappingRef = { current: false };

    // const clearSnapTimeout = () => {
    //   if (snapTimeoutRef.current) {
    //     clearTimeout(snapTimeoutRef.current);
    //     snapTimeoutRef.current = null;
    //   }
    // };

    // const getSectionSnapPoints = () => {
    //   const sections = Array.from(
    //     document.querySelectorAll<HTMLElement>("[data-section]"),
    //   );

    //   if (!sections.length) {
    //     return [0];
    //   }

    //   return sections
    //     .map((section) => {
    //       if (section.dataset.section === "hero") {
    //         return 0;
    //       }

    //       const rect = section.getBoundingClientRect();
    //       return window.scrollY + rect.top;
    //     })
    //     .filter((point, index, allPoints) => {
    //       if (index === 0) return true;
    //       const prev = allPoints[index - 1];
    //       return Math.abs(point - prev) > 1;
    //     });
    // };

    // const snapToClosestSection = () => {
    //   if (isSnappingRef.current) return;

    //   const currentScroll = window.scrollY;
    //   const snapPoints = getSectionSnapPoints();

    //   if (!snapPoints.length) return;

    //   let closestPoint = snapPoints[0];
    //   let minDistance = Math.abs(currentScroll - snapPoints[0]);

    //   snapPoints.forEach((point) => {
    //     const distance = Math.abs(currentScroll - point);
    //     if (distance < minDistance) {
    //       minDistance = distance;
    //       closestPoint = point;
    //     }
    //   });

    //   const minSnapDistance = 16;
    //   const maxSnapDistance = Math.max(window.innerHeight * 0.4, 180);

    //   if (minDistance > minSnapDistance && minDistance <= maxSnapDistance) {
    //     isSnappingRef.current = true;
    //     lenis.scrollTo(closestPoint, {
    //       duration: 0.45,
    //       easing: (t) => 1 - Math.pow(1 - t, 3),
    //     });

    //     setTimeout(() => {
    //       isSnappingRef.current = false;
    //     }, 550);
    //   }
    // };

    // const handleWheel = () => {
    //   if (isSnappingRef.current) return;

    //   clearSnapTimeout();

    //   snapTimeoutRef.current = setTimeout(() => {
    //     snapToClosestSection();
    //     clearSnapTimeout();
    //   }, 120);
    // };

    // window.addEventListener("wheel", handleWheel, { passive: true });

    const clampScroll = ({ scroll, limit }: { scroll: number; limit: number }) => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-section]"),
      );

      const lastSection = sections[sections.length - 1];
      let visualLimit = limit;

      if (lastSection) {
        const rect = lastSection.getBoundingClientRect();
        const docScroll = window.scrollY;
        const sectionBottom = docScroll + rect.top + rect.height;
        const excess = Math.max(sectionBottom - window.innerHeight, 0);
        const paddedBottom = excess > 0 ? excess + 32 : excess;
        visualLimit = Math.max(0, Math.min(limit, paddedBottom));
      }

      if (scroll > visualLimit) {
        lenis.scrollTo(visualLimit, { immediate: true });
      }
    };

    lenis.on("scroll", clampScroll);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      // clearSnapTimeout();
      lenis.off("scroll", clampScroll);
      lenis.destroy();
      // window.removeEventListener("wheel", handleWheel);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      // isSnappingRef.current = false;
    };
  }, []);

  return lenisRef.current;
}
