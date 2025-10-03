"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

export default function Third() {
  return (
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
          width={6808/4}
          height={2832/4}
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
  );
}