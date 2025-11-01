"use client";

import Group139Transition from "@/components/Group139Transition";
import Navbar from "@/components/navbar";
import HomeCardsSection from "@/components/home-cards";
import Second from "@/components/sections/Second";
import Third from "@/components/sections/Third";
import LoadingScreen from "@/components/LoadingScreen";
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
  AnimatePresence,
} from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import useParallaxAnimation from "@/components/useParallaxAnimation";

export default function Home() {
  // // State to track if loading screen should be shown
  // const [showLoadingScreen, setShowLoadingScreen] = useState(true);

  // Initialize smooth scrolling
  useSmoothScroll();

  // useEffect(() => {
  //   // Check if user has already seen the loading screen in this session
  //   const hasSeenLoadingScreen = sessionStorage.getItem("hasSeenLoadingScreen");

  //   if (hasSeenLoadingScreen) {
  //     // User has already seen the loading screen, don't show it again
  //     setShowLoadingScreen(false);
  //   } else {
  //     // First time visiting, mark that they've seen it
  //     sessionStorage.setItem("hasSeenLoadingScreen", "true");
  //     // Show loading screen briefly, then hide it
  //     const timer = setTimeout(() => {
  //       setShowLoadingScreen(false);
  //     }, 3000); // Adjust timing based on your LoadingScreen duration

  //     return () => clearTimeout(timer);
  //   }
  // }, []);

  const { scrollY } = useScroll();
  const [isMuted, setIsMuted] = useState(true);
  const [cycleIndex, setCycleIndex] = useState(0);

  // Cycling text data
  const cyclingTexts = [
    {
      main: "SEKOLAH",
      sub: "IMPIAN",
      mainColor: "text-custom-jingga-SAI-500",
      subColor: "text-custom-hijau-SAI-400",
      subtitle1: "Kebaikan Bagi",
      subtitle2: "Seluruh Alam",
    },
    {
      main: "REAL LIFE",
      sub: "EXPERIENCE",
      mainColor: "text-custom-jingga-SAI-500",
      subColor: "text-custom-hijau-SAI-400",
      subtitle1: "Within",
      subtitle2: "Community",
    },
  ];

  useEffect(() => {
    const cycleInterval = setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % cyclingTexts.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(cycleInterval);
  }, [cyclingTexts.length]);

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

  const sunYRaw = useTransform(smoothScrollY, [1100, 1900], [0, 1600]);
  const sunXRaw = useTransform(smoothScrollY, [1100, 1900], [0, -520]);
  const sunScaleRaw = useTransform(smoothScrollY, [1100, 1900], [1, 2.6]);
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
    [1100, 1370, 1580],
    [1, 0.6, 0],
    { clamp: true },
  );
  const sunSecondaryOpacityRaw = useTransform(
    smoothScrollY,
    [1140, 1440, 1660],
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
  const gradientStops = [100, 220, 1020, 2050];

  const stop1Color = useTransform(smoothScrollY, gradientStops, [
    "#FFFFFF",
    "#E8F7FF",
    "rgba(37,149,254,1)",
    "#DD8A0E",
  ]);
  const stop1Position = useTransform(smoothScrollY, gradientStops, [
    "0%",
    "0%",
    "11%",
    "14.76%",
  ]);

  const stop2Color = useTransform(smoothScrollY, gradientStops, [
    "#FFFFFF",
    "#CFF0FF",
    "rgba(135,231,247,1)",
    "#E1CC2F",
  ]);
  const stop2Position = useTransform(smoothScrollY, gradientStops, [
    "100%",
    "100%",
    "100%",
    "69.79%",
  ]);

  const stop3Color = useTransform(smoothScrollY, gradientStops, [
    "#FFFFFF",
    "#CFF0FF",
    "rgba(135,231,247,1)",
    "#FFE9B0",
  ]);
  const stop3Position = useTransform(smoothScrollY, gradientStops, [
    "100%",
    "100%",
    "100%",
    "100%",
  ]);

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
    <>
     <LoadingScreen />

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
            src="https://res.cloudinary.com/dcj08h5jm/video/upload/v1761225077/Are_you_ready_for_OTFA_SD_2025_Persiapan_OTFA_2025_Sekolah_Alam_Indonesia_Cipedak_Serdadu_Lebah_zqennx.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="w-full h-full object-cover object-center z-5"
            style={{
              clipPath: "ellipse(125% 92% at 50% 0%)",
            }}
          />

          {/* Dark overlay to darken the video */}
          <div
            className="absolute inset-0 bg-black opacity-45"
            style={{
              clipPath: "ellipse(125% 92% at 50% 0%)",
            }}
          ></div>

          {/* Mute/Unmute Button */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="absolute bottom-[20%] mr-7 right-0 z-34 backdrop-filter backdrop-blur-xs bg-custom-gray bg-opacity-60 border-white/13 border-1 hover:bg-opacity-80 rounded-full p-3 transition-all duration-200 group"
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

          <motion.div
            className="absolute bottom-20 sm:bottom-28 md:bottom-40 lg:bottom-52 xl:bottom-64 2xl:bottom-72 left-1/2 transform -translate-x-1/2 z-20 text-center select-none px-4"
            style={{
              scale: heroScale,
              filter: heroBlur,
            }}
          >
            {/* Carousel Container */}
            <div className="relative w-full overflow-hidden">
              <AnimatePresence mode="wait">
                {cyclingTexts[cycleIndex] && (
                  <motion.div
                    key={cycleIndex}
                    initial={{ y: 150, opacity: 0.5 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -200, opacity: 0.5 }}
                    transition={{ duration: 0.3, ease: "linear" }}
                    className="flex flex-col justify-center items-center"
                  >
                    <h1 className="font-bold font-triplex-bold text-[clamp(2.75rem,8vw,8.9375rem)] leading-tight flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center">
                      <span
                        className={`${cyclingTexts[cycleIndex]?.mainColor} whitespace-nowrap`}
                      >
                        {cyclingTexts[cycleIndex]?.main}
                      </span>
                      <span
                        className={`${cyclingTexts[cycleIndex]?.subColor} whitespace-nowrap`}
                      >
                        {cyclingTexts[cycleIndex]?.sub}
                      </span>
                    </h1>
                    <h3
                      className="font-formata text-[clamp(1.125rem,3.5vw,2.5rem)] flex flex-col sm:flex-row justify-center gap-2 sm:gap-7 -mt-8"
                      style={{ letterSpacing: "0.25em" }}
                    >
                      <span className="font-light">
                        {cyclingTexts[cycleIndex]?.subtitle1}
                      </span>
                      <span className="font-medium">
                        {cyclingTexts[cycleIndex]?.subtitle2}
                      </span>
                    </h3>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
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
        <div
          className="relative z-30 pt-94 md:pt-[26rem] xl:pt-[30rem]"
          data-section="cards"
        >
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

        <Second
          secondSectionY={secondSectionY}
          secondSectionOpacity={secondSectionOpacity}
          kidsY={kidsY}
          leftPhotoAnim={image1309Anim}
          rightPhotoAnim={image1321Anim}
          sunY={sunY}
          sunX={sunX}
          sunScale={sunScale}
          sunPrimaryOpacity={sunPrimaryOpacity}
          sunSecondaryOpacity={sunSecondaryOpacity}
          cloud1Anim={cloud1Anim}
          cloudInitialOpacity={cloudInitialOpacity}
        />

        <Third />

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
    </>
  );
}
