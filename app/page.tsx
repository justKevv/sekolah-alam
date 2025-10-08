"use client";

import Group139Transition from "@/components/Group139Transition";
import Navbar from "@/components/navbar";
import HomeCardsSection from "@/components/home-cards";
import Second from "@/components/sections/Second";
import Third from "@/components/sections/Third";
import useSmoothScroll from "@/components/useSmoothScroll";
import Fourth from "@/components/sections/Fourth";
import Fifth from "@/components/sections/Fifth";
import Sixth from "@/components/sections/Sixth";
import Sixthwo from "@/components/sections/Sixthwo";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import useParallaxAnimation from "@/components/useParallaxAnimation";

export default function Home() {
  // Initialize smooth scrolling
  useSmoothScroll();

  const { scrollY } = useScroll();
  const [isMuted, setIsMuted] = useState(true);

  // Enhanced smooth spring animation with better parameters
  const smoothScrollY = useSpring(scrollY, {
    damping: 50,
    stiffness: 400,
    mass: 0.5,
  });

  const branchScale = useTransform(smoothScrollY, [0, 500], [1, 2]);
  const branchBlur = useTransform(
    smoothScrollY,
    [0, 500],
    ["blur(0px)", "blur(8px)"],
  );
  const branchRotate = useTransform(smoothScrollY, [0, 500], [0, 60]);

  const leafScale = useTransform(smoothScrollY, [0, 500], [1, 4]);
  const leafBlur = useTransform(
    smoothScrollY,
    [0, 500],
    ["blur(0px)", "blur(6px)"],
  );
  const leafRotate = useTransform(smoothScrollY, [0, 500], [0, 80]);

  const sunYRaw = useTransform(smoothScrollY, [940, 1740], [0, 1500]);
  const sunXRaw = useTransform(smoothScrollY, [940, 1740], [0, -520]);
  const sunScaleRaw = useTransform(smoothScrollY, [940, 1740], [1, 2.6]);
  const sunY = useSpring(sunYRaw, {
    stiffness: 180,
    damping: 28,
    mass: 0.55,
  });
  const sunX = useSpring(sunXRaw, {
    stiffness: 180,
    damping: 30,
    mass: 0.55,
  });
  const sunScale = useSpring(sunScaleRaw, {
    stiffness: 180,
    damping: 26,
    mass: 0.5,
  });
  const sunPrimaryOpacityRaw = useTransform(
    smoothScrollY,
    [940, 1210, 1420],
    [1, 0.6, 0],
    { clamp: true },
  );
  const sunSecondaryOpacityRaw = useTransform(
    smoothScrollY,
    [980, 1280, 1500],
    [0, 0.65, 1],
    { clamp: true },
  );
  const sunPrimaryOpacity = useSpring(sunPrimaryOpacityRaw, {
    stiffness: 120,
    damping: 20,
    mass: 0.5,
  });
  const sunSecondaryOpacity = useSpring(sunSecondaryOpacityRaw, {
    stiffness: 120,
    damping: 20,
    mass: 0.5,
  });

  const heroScale = useTransform(smoothScrollY, [0, 300], [1, 0.85]);
  const heroBlur = useTransform(
    smoothScrollY,
    [0, 300],
    ["blur(0px)", "blur(4px)"],
  );

  // Section transitions
  const secondSectionY = useTransform(smoothScrollY, [200, 500], [50, -100], {
    clamp: true,
  });
  const secondSectionOpacity = useTransform(smoothScrollY, [500, 800], [0, 1]);
  const backgroundOpacity = useTransform(smoothScrollY, [100, 150], [0, 1]);
  const gradientStops = [100, 220, 1020, 2050, 2600];

  const stop1Color = useTransform(
    smoothScrollY,
    gradientStops,
    ["#FFFFFF", "#E8F7FF", "rgba(37,149,254,1)", "#DD8A0E", "rgba(136,84,48,1)"],
  );
  const stop1Position = useTransform(
    smoothScrollY,
    gradientStops,
    ["0%", "0%", "11%", "14.76%", "0%"],
  );

  const stop2Color = useTransform(
    smoothScrollY,
    gradientStops,
    ["#FFFFFF", "#CFF0FF", "rgba(135,231,247,1)", "#E1CC2F", "rgba(136,84,48,1)"],
  );
  const stop2Position = useTransform(
    smoothScrollY,
    gradientStops,
    ["100%", "100%", "100%", "69.79%", "100%"],
  );

  const stop3Color = useTransform(
    smoothScrollY,
    gradientStops,
    ["#FFFFFF", "#CFF0FF", "rgba(135,231,247,1)", "#FFE9B0", "rgba(136,84,48,1)"],
  );
  const stop3Position = useTransform(
    smoothScrollY,
    gradientStops,
    ["100%", "100%", "100%", "100%", "100%"],
  );

  const backgroundGradient = useMotionTemplate`
    linear-gradient(
      180deg,
      ${stop1Color} ${stop1Position},
      ${stop2Color} ${stop2Position},
      ${stop3Color} ${stop3Position}
    )
  `;

  // Opacity for clouds to prevent them from showing on page load
  const cloudInitialOpacity = useTransform(smoothScrollY, [150, 250], [0, 1]);

  // Parallax animations for clouds and images
  const cloud1Anim = useParallaxAnimation(smoothScrollY, {
    popYRange: [200, 700],
    popYValues: [340, -540],
    exitYRange: [800, 1200],
    exitYValues: [0, 100],
    exitScaleRange: [800, 1200],
    exitScaleValues: [1, 0.2],
    exitXRange: [800, 1200],
    exitXValues: [0, -600],
    baseX: -560,
  });

  const cloud3Anim = useParallaxAnimation(smoothScrollY, {
    popYRange: [150, 700],
    popYValues: [400, -600],
    exitYRange: [800, 1200],
    exitYValues: [0, -1200],
    exitScaleRange: [800, 1200],
    exitScaleValues: [1.3, 1.7],
    exitXRange: [800, 1200],
    exitXValues: [0, 0],
    baseX: -500,
    springConfigOverride: { stiffness: 400, damping: 20, mass: 0.45 },
  });

  const cloud4Anim = useParallaxAnimation(smoothScrollY, {
    popYRange: [150, 700],
    popYValues: [300, -600],
    exitYRange: [800, 1200],
    exitYValues: [0, -1250],
    exitScaleRange: [400, 900],
    exitScaleValues: [0.7, 1.5],
    exitXRange: [800, 1200],
    exitXValues: [0, -500],
    baseX: 600,
    springConfigOverride: { stiffness: 400, damping: 21, mass: 0.44 },
  });

  const image1309Anim = useParallaxAnimation(smoothScrollY, {
    // Left photo behavior
    popYRange: [200, 600],
    popYValues: [-220, 20],
    exitYRange: [600, 1050],
    exitYValues: [0, -40],
    exitScaleRange: [750, 1100],
    exitScaleValues: [1, 0.65],
  });

  // Right photo mirrors left photo's vertical & scale behavior, but moves to the right
  const image1321Anim = useParallaxAnimation(smoothScrollY, {
    popYRange: [200, 600],
    popYValues: [-200, 10],
    exitYRange: [600, 1050],
    exitYValues: [0, -30],
    exitScaleRange: [750, 1100],
    exitScaleValues: [1, 1.2],
  });

  // Kids image: simple upward motion only (no opacity/scale changes)
  // Starts lower (positive translateY) and settles at 0 in its current absolute position
  // Increased starting offset so it begins further down (larger positive translateY)
  const kidsYRaw = useTransform(smoothScrollY, [200, 780], [500, -440]);
  const kidsY = useSpring(kidsYRaw, {
    stiffness: 180,
    damping: 24,
    mass: 0.55,
  });

  return (
    <div className="relative overflow-x-hidden overflow-y-hidden">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>

      {/* Background video behind navbar */}
      <div
        className="absolute inset-0 w-full h-[70vh] sm:h-[80vh] md:h-screen"
        data-section="hero"
      >
        <video
          src="https://ik.imagekit.io/1qy6epne0l/sekolah-alam/landing-page/video.mp4?updatedAt=1757884995678"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover object-center z-5"
          style={{
            clipPath: "ellipse(125% 92% at 50% 0%)",
          }}
        />

        {/* Mute/Unmute Button */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="absolute bottom-8 sm:bottom-12 md:bottom-16 lg:bottom-24 right-4 sm:right-6 md:right-8 z-30 backdrop-filter backdrop-blur-xs bg-custom-gray bg-opacity-60 border-white/13 border-1 hover:bg-opacity-80 rounded-full p-3 transition-all duration-200 group"
          style={{
            clipPath: "none", // Ensure button is not clipped
          }}
        >
          {isMuted ? (
            // Muted icon (speaker with X)
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-white"
            >
              <path
                d="M16.5 12C16.5 10.23 15.5 8.71 14 7.97V9.18L16.45 11.63C16.47 11.76 16.5 11.88 16.5 12ZM19 12C19 12.94 18.8 13.82 18.46 14.64L19.64 15.82C20.22 14.69 20.5 13.39 20.5 12C20.5 7.72 18 4.14 14.5 3.23V4.79C17.09 5.65 19 8.61 19 12ZM4.27 3L3 4.27L7.73 9H3V15H7L12 20V13.27L16.25 17.52C15.58 18.04 14.83 18.46 14 18.7V20.21C15.38 19.86 16.63 19.2 17.69 18.35L19.73 20.39L21 19.12L12 10.12L4.27 3ZM12 4L9.91 6.09L12 8.18V4Z"
                fill="currentColor"
              />
            </svg>
          ) : (
            // Unmuted icon (speaker with sound waves)
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-white"
            >
              <path
                d="M3 9V15H7L12 20V4L7 9H3ZM16.5 12C16.5 10.23 15.5 8.71 14 7.97V16.02C15.5 15.29 16.5 13.77 16.5 12ZM14 3.23V4.79C17.09 5.65 19 8.61 19 12S17.09 18.35 14 19.21V20.77C18.01 19.86 21 16.28 21 12S18.01 4.14 14 3.23Z"
                fill="currentColor"
              />
            </svg>
          )}
        </button>

        {/* Dark overlay to darken the video */}
        <div
          className="absolute inset-0 bg-black opacity-45"
          style={{
            clipPath: "ellipse(125% 92% at 50% 0%)",
          }}
        ></div>

        <motion.div
          className="absolute bottom-20 sm:bottom-28 md:bottom-40 lg:bottom-52 xl:bottom-64 2xl:bottom-72 left-1/2 transform -translate-x-1/2 z-20 text-center select-none px-4"
          style={{
            scale: heroScale,
            filter: heroBlur,
          }}
        >
          <h1 className="font-bold font-triplex-bold text-[clamp(2.75rem,8vw,8.9375rem)] leading-tight flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center">
            <span className="text-custom-jingga-SAI-400">SEKOLAH</span>
            <span className="text-custom-hijau-SAI-400">IMPIANKU</span>
          </h1>
          <h3
            className="font-formata text-[clamp(1.125rem,3.5vw,2.5rem)] flex flex-col sm:flex-row justify-center gap-2 sm:gap-7 mt-4"
            style={{ letterSpacing: "0.25em" }}
          >
            <span className="font-light">Kebaikan Bagi</span>
            <span className="font-medium">Seluruh Alam</span>
          </h3>
        </motion.div>
      </div>

      {/* Decorative branch in top right corner with parallax */}
      <motion.div
        className="absolute -top-4 right-0 z-0 select-none"
        style={{
          scale: branchScale,
          filter: branchBlur,
          rotate: branchRotate,
          willChange: "transform, filter",
        }}
      >
        <Image
          src="/branch.png"
          alt="Decorative branch"
          width={265}
          height={174}
          className="w-auto h-auto"
          draggable={false}
          priority={false}
          loading="lazy"
        />
      </motion.div>

      {/* Leaf decoration in top left with parallax */}
      <motion.div
        className="absolute top-0 left-0 z-5 select-none"
        style={{
          scale: leafScale,
          filter: leafBlur,
          rotate: leafRotate,
          willChange: "transform, filter",
        }}
      >
        <Image
          src="/leaf.png"
          alt="Decorative leaf"
          width={216}
          height={269}
          className="w-auto h-auto"
          draggable={false}
          priority={false}
          loading="lazy"
        />
      </motion.div>

      {/* Single background layer that morphs through color stages */}
      <motion.div
        className="fixed inset-0"
        style={{
          opacity: backgroundOpacity,
          background: backgroundGradient,
          zIndex: -1,
        }}
      />

      {/* Cloud that pops out from bottom when gradient appears */}
      <motion.div
        className="fixed bottom-0 -z-5 left-1/2 transform -translate-x-1/2 pointer-events-none select-none"
        style={{
          y: cloud1Anim.springY,
          x: cloud1Anim.springX,
          scale: cloud1Anim.exitScale,
          opacity: cloudInitialOpacity,
          zIndex: 1,
        }}
      >
        <Image
          src="/cloud_1.png"
          alt="Cloud decoration"
          width={3196 / 4}
          height={1186 / 4}
          className="w-auto h-auto"
          draggable={false}
          priority={false}
          loading="lazy"
        />
      </motion.div>

      {/* Cloud 3 that pops out from bottom when gradient appears */}
      <motion.div
        className="fixed bottom-0 -z-5 left-1/2 transform -translate-x-1/2 pointer-events-none select-none"
        style={{
          y: cloud3Anim.springY,
          x: cloud3Anim.springX,
          scale: cloud3Anim.exitScale,
          opacity: cloudInitialOpacity,
          filter: "blur(5px)",
          zIndex: 1,
        }}
      >
        <Image
          src="/cloud_3.png"
          alt="Cloud 3 decoration"
          width={3196 / 4}
          height={1186 / 4}
          className="w-auto h-auto"
          draggable={false}
          priority={false}
          loading="lazy"
        />
      </motion.div>

      {/* Cloud 4 that pops out from bottom when gradient appears */}
      <motion.div
        className="fixed bottom-0 left-1/2 transform -translate-x-1/2 pointer-events-none select-none -z-0"
        style={{
          y: cloud4Anim.springY,
          x: cloud4Anim.springX,
          scale: cloud4Anim.exitScale,
          opacity: cloudInitialOpacity,
          filter: "blur(5px)",
        }}
      >
        <Image
          src="/cloud_4.png"
          alt="Cloud 4 decoration"
          width={3196 / 4}
          height={1186 / 4}
          className="w-auto h-auto"
          draggable={false}
          priority={false}
          loading="lazy"
        />
      </motion.div>

      {/* Home Cards Section with Parallax - positioned below the hero section */}
      <div className="relative z-10 pt-94" data-section="cards">
        <HomeCardsSection />
      </div>

      <div className="fixed top-[80px] -left-24 pointer-events-none select-none -z-1">
        <Image
          src="/Group 155.png"
          alt="decor top left"
          width={520}
          height={360}
          draggable={false}
          priority={false}
        />
      </div>

      <div className="fixed top-[200px] -right-24 pointer-events-none select-none -z-1">
        <Image
          src="/Group 154.png"
          alt="decor top left"
          width={520}
          height={360}
          draggable={false}
          priority={false}
        />
      </div>

      <motion.div
        className="absolute top-270 right-75 pointer-events-none select-none isolate z-3"
        style={{
          y: sunY,
          x: sunX,
          scale: sunScale,
          transformOrigin: "center",
          willChange: "transform",
        }}
      >
        <div className="relative w-[165px] h-[165px]">
          <motion.div
            className="absolute inset-0"
            style={{ opacity: sunPrimaryOpacity }}
          >
            <Image
              src={"/Group 56.svg"}
              alt="sun"
              width={165}
              height={165}
              draggable={false}
              priority={false}
              className="absolute inset-0"
            />
          </motion.div>
          <motion.div
            className="absolute inset-0"
            style={{ opacity: sunSecondaryOpacity}}
          >
            <Image
              src={"/Group 56_2.svg"}
              alt="sun transition"
              width={165}
              height={165}
              draggable={false}
              priority={false}
              className="absolute inset-0"
            />
          </motion.div>
        </div>
      </motion.div>

      <Second
        secondSectionY={secondSectionY}
        secondSectionOpacity={secondSectionOpacity}
        kidsY={kidsY}
        leftPhotoAnim={image1309Anim}
        rightPhotoAnim={image1321Anim}
      />

      <Third />

      <Fourth />

      <Fifth />

      <Sixth />

      <Group139Transition />

      <Sixthwo />

      {/* WhatsApp floating button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/XXXXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <Image
            src="/whatsapp.gif"
            alt="WhatsApp"
            width={80}
            height={80}
            className=" drop-shadow-lg"
            priority={false}
          />
        </a>
      </div>
    </div>
  );
}
