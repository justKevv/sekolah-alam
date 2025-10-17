"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const GIF_DURATION_MS = 8500;
const FADE_DURATION_MS = 700;
const GIF_SRC = "/ASSET%20LOGO%20SEKOLAH%20ALAM%201440x840.gif";

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [shouldRender, setShouldRender] = useState(true);
  const fadeStartedRef = useRef(false);
  const timeoutsRef = useRef<number[]>([]);

  const startFadeOut = useCallback(() => {
    if (fadeStartedRef.current) {
      return;
    }

    fadeStartedRef.current = true;
    setIsVisible(false);

    const fadeTimeout = window.setTimeout(() => {
      setShouldRender(false);
    }, FADE_DURATION_MS);

    timeoutsRef.current.push(fadeTimeout);
  }, []);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
      timeoutsRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (!shouldRender) {
      return;
    }

    const { style } = document.body;
    const previousOverflow = style.overflow;
    style.overflow = "hidden";

    return () => {
      style.overflow = previousOverflow;
    };
  }, [shouldRender]);

  useEffect(() => {
    const failsafeId = window.setTimeout(() => {
      startFadeOut();
    }, GIF_DURATION_MS + 2000);

    timeoutsRef.current.push(failsafeId);

    return () => {
      window.clearTimeout(failsafeId);
    };
  }, [startFadeOut]);

  const handleImageLoad = useCallback(() => {
    if (fadeStartedRef.current) {
      return;
    }

    const delayId = window.setTimeout(() => {
      startFadeOut();
    }, GIF_DURATION_MS);

    timeoutsRef.current.push(delayId);
  }, [startFadeOut]);

  if (!shouldRender) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 transition-opacity ease-out ${isVisible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      style={{ transitionDuration: `${FADE_DURATION_MS}ms` }}
    >
      <div className="flex flex-col items-center gap-8 px-6 text-center text-white">
        <Image
          src={GIF_SRC}
          alt="Sekolah Alam loading animation"
          width={1440}
          height={840}
          priority
          unoptimized
          onLoad={handleImageLoad}
          className="max-w-[min(80vw,32rem)] h-auto"
        />
      </div>
    </div>
  );
}
