"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

export default function Third() {
  return (
    <>
      <div
        className="relative min-h-screen flex items-end justify-center overflow-hidden"
        data-section="third"
      >
        {/* Deep background accent */}
        <div
          className="absolute inset-0 pointer-events-none z-4"
          style={{ transform: "translateY(32vh) scale(1.4)" }}
        >
          <Image
            src="/image 1310.png"
            alt="Section backdrop"
            width={6808 / 4}
            height={2832 / 4}
            className="object-cover"
            priority={false}
            sizes="100vw"
          />
        </div>

        {/* Background gradient/image */}
        <div
          className="absolute inset-0 pointer-events-none z-4"
          style={{ transform: "translateY(30vh) scale(1.3) translateX(-3vh)" }}
        >
          <Image
            src="/Group 141.svg"
            alt="Section background"
            fill
            className="object-cover"
            priority={false}
            sizes="100vw"
          />
        </div>

        <div className="absolute top-[30%] left-1/2 w-[80vw] max-w-[880px] aspect-[3/4] pointer-events-none -translate-x-1/2 -translate-y-1/2 transform z-2">
          <div className="relative w-full h-full">
            <Image
              src="/Frame 21.png"
              alt="Decorative frame accent"
              fill
              className="object-contain"
              priority={false}
              sizes="90vw"
            />
          </div>
        </div>

        {/* Camping scene at bottom */}
        <div className="absolute left-0 right-0 bottom-0 w-full flex justify-center z-4">
          <Image
            src="/Group_141.png"
            alt="Camping scene"
            width={6000}
            height={876}
            className="w-full h-auto object-cover"
            style={{ maxWidth: "100vw" }}
          />
        </div>
        {/* Person accent in bottom-right corner with breathing space */}
        <div className="absolute bottom-0 right-80 max-w-[220px] w-[20vw] pointer-events-none z-4">
          <Image
            src="/person.png"
            alt="Person illustration"
            width={788 / 4}
            height={1609 / 4}
            className="w-full h-auto"
            priority={false}
          />
        </div>
      </div>

      <div
        className="relative flex min-h-screen w-full items-center justify-center multitone-noise"
        data-section="fourth"
        style={{ marginTop: "-2px" }}
      >
        <div className="absolute inset-0" aria-hidden="true">
          <div
            className="h-full w-full"
            style={{
              background: "linear-gradient(180deg, #559031 -34.1%, #BECC62 111.94%)",
            }}
          />
        </div>

        <div
          className="absolute -top-30 left-30 z-10 pointer-events-none select-none"
          aria-hidden="true"
        >
          <Image
            src="/path589.svg"
            alt="Decorative accent"
            width={617 * 1.5}
            height={226}
            priority={false}
            className="ml-6"
          />
        </div>

        <div
          className="absolute top-0 right-0 z-30 pointer-events-none select-none"
          aria-hidden="true"
        >
          <Image
            src="/Subtract.svg"
            alt="Decorative accent"
            width={638 * 1.35}
            height={87}
            priority={false}
          />
        </div>

        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-25 transform translate-y-20 md:translate-y-[6.5rem]"
          aria-hidden="true"
        >
          <Image
            src="/Frame 95.png"
            alt="Frame accent"
            width={4256 / 5}
            height={2896 / 5}
            priority={false}
            className="max-w-none"
          />
        </div>

        {/* Group 96.svg on the left side, vertically centered */}
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 pointer-events-none select-none"
          aria-hidden="true"
        >
          <Image
            src="/Group 96.svg"
            alt="Decorative leaf pattern"
            width={470}
            height={698}
            priority={false}
          />
        </div>

        {/* Group 97.svg on the right side, vertically centered with slight upward offset */}
        <div
          className="absolute right-0 top-[45%] -translate-y-1/2 z-20 pointer-events-none select-none"
          aria-hidden="true"
        >
          <Image
            src="/Group 97.svg"
            alt="Decorative leaf pattern"
            width={205}
            height={408}
            priority={false}
          />
        </div>

        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-15 flex justify-center items-center w-full pt-20 px-6">
          <p className="text-center max-w-5xl font-formata text-lg md:text-xl leading-relaxed text-white">
            Perjalanan pendidikan dirangkai secara utuh dan bermakna. Setiap jenjang pendidikan Sekolah Alam
            Indonesia adalah proses menumbuhkan generasi berkarakter, berdaya, dan siap menorehkan jejak bagi
            dunia. Mempersiapkan anak bukan hanya untuk hari ini, melainkan untuk masa depan yang penuh
            tantangan.
          </p>
        </div>
      </div>

      <div
        className="relative min-h-[140vh] md:min-h-[160vh] w-full flex flex-col items-center justify-center overflow-hidden z-0"
        data-section="fifth"
        style={{ marginTop: "-2px" }}
      >
        <Image
          src="/Group 78.svg"
          alt="Background layer"
          fill
          className="absolute inset-0 left-20 w-full h-full object-cover z-0"
          priority={false}
        />
        <div className="absolute top-0 left-0 w-full flex justify-center pointer-events-none select-none z-20">
          <Image
            src="/Union.svg"
            alt="Union accent"
            width={1200}
            height={180}
            className="w-full h-auto"
            priority={false}
          />
        </div>
        <Image
          src="/Layer 1.svg"
          alt="Layer 1"
          fill
          className="absolute inset-0 w-full h-full z-0 flex justify-center"
          style={{ top: "13rem", scale: "1.48", left: "8rem" }}
          priority={false}
        />
        <Image
          src="/cacing1.png"
          alt="Cacing"
          width={993 / 4}
          height={413 / 4}
          className="absolute top-200 left-60 h-auto z-30 pointer-events-none"
          priority={false}
        />
        <Image
          src="/Group 152.png"
          alt="Text"
          width={1792 / 4}
          height={1827 / 4}
          className="absolute top-60 left-60 h-auto z-30 pointer-events-none"
          priority={false}
        />

        <Image
          src="/cacing2.png"
          alt="Cacing"
          width={732 / 4}
          height={504 / 4}
          className="absolute top-20 left-200 h-auto z-30 pointer-events-none"
          priority={false}
        />

        <AnimatedFrames />
      </div>

      <div
        className="relative w-full bg-[#754324] pt-36 pb-96 md:pt-40 md:pb-112 -mb-28 md:-mb-32 flex items-center justify-center"
        style={{ marginTop: "-2px" }}
      >
        <div className="w-full max-w-6xl px-6" aria-hidden="true" />
      </div>
    </>
  );
}

function AnimatedFrames() {
  const frames = [
    "/Property 1=Frame 138.png",
    "/Property 1=Frame 140.png",
    "/Property 1=Frame 141.png",
    "/Property 1=Frame 142.png",
  ];

  const enterMs = 1000; // smoother enter
  const pauseMs = 2000; // longer still time at center
  const exitMs = 1200; // smoother exit

  const [index, setIndex] = useState(0);
  const [x, setX] = useState(100); // in vw units: 100 = off right, 0 = center, -80 = off left (limit)
  const [durationTransform, setDurationTransform] = useState(0);
  const [durationOpacity, setDurationOpacity] = useState(0);
  const [opacity, setOpacity] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    startCycle();
    return () => {
      // cleanup timers
      timers.current.forEach((t) => clearTimeout(t));
      timers.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const startCycle = () => {
    // Reset to off-right without transition and fully transparent
    setDurationTransform(0);
    setDurationOpacity(0);
    setX(100);
    setOpacity(0);

    // Start enter after a tick to allow DOM update
    // First set the transform duration and opacity instantly, then on the next tick change X so the
    // browser sees a change in transform after the transition property is active (prevents popping).
    timers.current.push(
      window.setTimeout(() => {
        setDurationTransform(enterMs);
        setDurationOpacity(0);
        setOpacity(1);
        // apply transform a few ms later so transition takes effect
        timers.current.push(
          window.setTimeout(() => {
            setX(0); // move to center
          }, 12)
        );
      }, 50)
    );

    // After enter completes, pause (stay visible)
    timers.current.push(
      window.setTimeout(() => {
        setDurationTransform(0);
        setDurationOpacity(0);
        // remain at center with opacity 1 for pauseMs
      }, 50 + enterMs)
    );

    // After enter + pause, start exit: move to left limit (-80vw) while fading out
    timers.current.push(
      window.setTimeout(() => {
        setDurationTransform(exitMs);
        // make opacity fade quicker than the transform for a snappier exit
        setDurationOpacity(300);
        setOpacity(0);
        setX(-50); // move to left limit (not beyond)
      }, 50 + enterMs + pauseMs)
    );

    // After exit completes, advance to next frame (this will restart effect)
    timers.current.push(
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % frames.length);
      }, 50 + enterMs + pauseMs + exitMs + 20)
    );
  };

  // inline styles for the animated image container
  const style: React.CSSProperties = {
    position: "absolute",
    top: "35%",
    left: "70%", // shift animation container further to the right
    // use translate3d to trigger GPU compositing for smoother motion
    transform: `translate3d(calc(${x}vw - 50%), -50%, 0)`,
    // slightly softer bezier for a smoother feel, keep opacity easing as-is
    transition: `transform ${durationTransform}ms cubic-bezier(0.22,0.8,0.2,1), opacity ${durationOpacity}ms ease-out`,
    willChange: "transform, opacity",
    zIndex: 40,
    pointerEvents: "none",
    opacity,
  };

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div style={style}>
        {/* Sized wrapper so the image scales reliably. Change `scale` to make it larger/smaller */}
        {(() => {
          const baseWidth = 3600 / 4; // original width used earlier
          const baseHeight = 4096 / 4; // original height used earlier
          const scale = 1; // tweak this value to scale the animated image (e.g., 1, 1.5, 2)
          const targetWidth = Math.round(baseWidth * scale);
          const targetHeight = Math.round(baseHeight * scale);
          const sizes = `${targetWidth}px`;

          return (
            <div style={{ position: "relative", width: targetWidth, height: targetHeight }}>
              <Image
                src={frames[index]}
                alt={`frame-${index}`}
                fill
                style={{ objectFit: "contain" }}
                sizes={sizes}
                priority={false}
              />
            </div>
          );
        })()}
      </div>
    </div>
  );
}
