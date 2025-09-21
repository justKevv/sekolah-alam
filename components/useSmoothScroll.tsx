"use client";

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export default function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis with optimized settings for your content
    const lenis = new Lenis({
      wrapper: window,
      content: document.documentElement,
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.5,
      touchMultiplier: 2.5,
      infinite: false,
      autoResize: true,
    });

    lenisRef.current = lenis;

    // Simple snap behavior using wheel event
    let wheelTimeout: NodeJS.Timeout | null = null;
    
    const handleWheel = (e: WheelEvent) => {
      if (wheelTimeout) clearTimeout(wheelTimeout);
      
      wheelTimeout = setTimeout(() => {
        const currentScroll = window.scrollY;
        // Use actual section positions instead of guessing
        const heroSection = document.querySelector('[data-section="hero"]');
        const cardsSection = document.querySelector('[data-section="cards"]');
        const secondSection = document.querySelector('[data-section="second"]');
        
        const snapPoints = [];
        
        if (heroSection) {
          snapPoints.push(0); // Hero always starts at top
        }
        
        if (cardsSection) {
          const cardsRect = cardsSection.getBoundingClientRect();
          const cardsTop = currentScroll + cardsRect.top;
          snapPoints.push(cardsTop);
        }
        
        if (secondSection) {
          const secondRect = secondSection.getBoundingClientRect();
          const secondTop = currentScroll + secondRect.top;
          snapPoints.push(secondTop);
        }
        
        // Find closest snap point
        let closestPoint = snapPoints[0] || 0;
        let minDistance = Math.abs(currentScroll - (snapPoints[0] || 0));
        
        snapPoints.forEach(point => {
          const distance = Math.abs(currentScroll - point);
          if (distance < minDistance) {
            minDistance = distance;
            closestPoint = point;
          }
        });

        if (minDistance < 70 && minDistance > 15) {
          lenis.scrollTo(closestPoint, {
            duration: 0.3,
            easing: (t) => 1 - Math.pow(1 - t, 3)
          });
        }
      }, 60);
    };

    // Need non-passive to allow preventing scroll past bottom
    window.addEventListener('wheel', handleWheel, { passive: true });

    // Hard clamp so user cannot scroll into empty space past the last section
    const clampScroll = ({ scroll, limit }: { scroll: number; limit: number }) => {
      // Determine visual bottom based on last meaningful section
      const lastSection = document.querySelector('[data-section="second"]') as HTMLElement | null;
      let visualLimit = limit;
      if (lastSection) {
        const rect = lastSection.getBoundingClientRect();
        const docScroll = window.scrollY;
        const sectionBottom = docScroll + rect.top + rect.height;
        // small padding so bottom content fully in view
        visualLimit = Math.min(limit, sectionBottom - window.innerHeight + 16);
      }
      if (scroll > visualLimit) {
        lenis.scrollTo(visualLimit, { immediate: true });
      }
    };
    // Lenis emits scroll event with limit (max scroll value)
    lenis.on('scroll', clampScroll as any);

    // RAF loop for smooth animation
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Cleanup
    return () => {
      lenis.off('scroll', clampScroll as any);
      lenis.destroy();
      window.removeEventListener('wheel', handleWheel);
      if (wheelTimeout) clearTimeout(wheelTimeout);
    };
  }, []);

  return lenisRef.current;
}
