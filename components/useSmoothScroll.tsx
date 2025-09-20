"use client";

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export default function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis with optimized settings for your content
    const lenis = new Lenis({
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

    window.addEventListener('wheel', handleWheel, { passive: true });

    // RAF loop for smooth animation
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Cleanup
    return () => {
      lenis.destroy();
      window.removeEventListener('wheel', handleWheel);
      if (wheelTimeout) clearTimeout(wheelTimeout);
    };
  }, []);

  return lenisRef.current;
}
