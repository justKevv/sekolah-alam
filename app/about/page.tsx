"use client";

import Navbar from "@/components/navbar";
import useSmoothScroll from "@/components/useSmoothScroll";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScroll, useTransform } from "framer-motion";

export default function AboutPage() {
  const [offsetY, setOffsetY] = useState(0);
  const [showNewCards, setShowNewCards] = useState(true);
  const [windowWidth, setWindowWidth] = useState(0);
  const { scrollY } = useScroll();
  const timelineScrollRef = useRef<HTMLDivElement>(null);

  const scrollTimelineLeft = () => {
    if (timelineScrollRef.current) {
      timelineScrollRef.current.scrollBy({
        left: -400,
        behavior: "smooth",
      });
    }
  };

  const scrollTimelineRight = () => {
    if (timelineScrollRef.current) {
      timelineScrollRef.current.scrollBy({
        left: 400,
        behavior: "smooth",
      });
    }
  };
  
  // IMAN/IHSAN text toggle - when showNewCards is false, show IHSAN
  const imanText = !showNewCards ? "IHSAN" : "IMAN";
  const imanColor = !showNewCards ? "text-custom-hijau-SAI-600" : "text-custom-jingga-SAI-600";
  
  // Responsive scroll triggers based on screen size
  const isDesktop = windowWidth >= 1024;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;
  const isMobile = windowWidth < 768;

  // Desktop: percentage-based (0-900px scroll = 0-53% of viewport height)
  const scrollTriggers = isDesktop 
    ? [0, 900, 1200, 1700]
    : isTablet
    ? [0, 600, 800, 1200]
    : [0, 400, 550, 800];

  const rightValues = isDesktop 
    ? [-730, -850, -850, -200]
    : isTablet
    ? [-500, -600, -600, -100]
    : [-300, -400, -400, -50];

  const topValues = isDesktop 
    ? [680, 1280, 1280, 800]
    : isTablet
    ? [450, 800, 800, 500]
    : [250, 450, 450, 250];

  // Transform scroll position to pixel values
  // Phase 1 (0-900): goes down and right
  // Phase 2 (900-1700): goes up and right while fading out
  const mountainRightValue = useTransform(scrollY, scrollTriggers, rightValues);
  const mountainTopValue = useTransform(scrollY, scrollTriggers, topValues);

  
  // Fade out first mountain when entering third section
  const mountainOpacity = useTransform(scrollY, [1700, 1800], [1, 0.1]);
  
  // Scale up first mountain while fading out
  const mountainScaleTransform = useTransform(scrollY, [1400, 1700], [1.7, 1.7]);
  
  // Scale up mountain2 while fading in
  const mountain2Scale = useTransform(scrollY, [1500, 1700], [0.3, 1.5]);
  
  // Convert numeric values back to px strings
  const mountainRight = useTransform(mountainRightValue, (value) => `${value}px`);
  const mountainTop = useTransform(mountainTopValue, (value) => `${value}px`);

  useSmoothScroll();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setOffsetY(window.scrollY * 0.5);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowNewCards(prev => !prev);
    }, 5000); // 1s slide out + 1.5s visible + 1s slide in = 3.5s, use 5s for safety

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <Navbar />
      <div
        style={{
          background: "linear-gradient(180deg, #08B3D5 41.48%, #87E7F7 98.12%)",
          minHeight: "100vh",
        }}
        className="relative"
      >
        {/* Group 145 SVG - Top Left Corner */}
        <div
          className="absolute top-0 left-0 w-auto h-auto pointer-events-none"
          style={{
            width: "clamp(150px, 20vw, 247px)",
            height: "auto",
            aspectRatio: "247/139",
            left: "clamp(-50px, -2vw, 20px)",
            top: "clamp(80px, 10vh, 150px)",
          }}
        >
          <Image
            src="/about/Group 145.svg"
            alt="group decoration top"
            width={247}
            height={139}
            className="w-full h-auto"
          />
        </div>

        {/* Vector 21 SVG - Top Left Corner */}
        <div
          className="absolute top-0 left-0 w-auto h-auto pointer-events-none"
          style={{
            width: "clamp(250px, 28vw, 450px)",
            height: "auto",
            aspectRatio: "419/363",
            left: "clamp(-150px, -8vw, 20px)",
            top: "clamp(-30px, 0vh, 20px)",
          }}
        >
          <Image
            src="/about/Vector 21.svg"
            alt="vector decoration top left"
            width={419}
            height={363}
            className="w-full h-auto"
          />
        </div>

        {/* Vector 20 SVG - Below Vector 21 */}
        <div
          className="absolute top-0 left-0 w-auto h-auto pointer-events-none"
          style={{
            width: "clamp(200px, 22vw, 350px)",
            height: "auto",
            aspectRatio: "382/182",
            left: "clamp(-100px, -5vw, 80px)",
            top: "clamp(280px, 32vh, 400px)",
          }}
        >
          <Image
            src="/about/Vector 20.svg"
            alt="vector decoration below vector 21"
            width={382}
            height={182}
            className="w-full h-auto"
          />
        </div>

        {/* Vector 19 SVG - Top Right Corner */}
        <div
          className="absolute top-0 right-0 w-auto h-auto pointer-events-none"
          style={{
            width: "clamp(250px, 30vw, 500px)",
            height: "auto",
            aspectRatio: "528/173",
            right: "clamp(50px, 10vw, 200px)",
            top: "clamp(80px, 10vh, 150px)",
          }}
        >
          <Image
            src="/about/Vector 19.svg"
            alt="vector decoration top right"
            width={528}
            height={173}
            className="w-full h-auto"
          />
        </div>

        {/* Group 53 SVG - Below Vector 19 */}
        <div
          className="absolute top-0 right-0 w-auto h-auto pointer-events-none"
          style={{
            width: "clamp(120px, 15vw, 220px)",
            height: "auto",
            aspectRatio: "252/406",
            right: "clamp(-20px, 0vw, 100px)",
            top: "clamp(150px, 18vh, 250px)",
          }}
        >
          <Image
            src="/about/Group 53.svg"
            alt="group decoration below vector 19"
            width={252}
            height={406}
            className="w-full h-auto"
          />
        </div>

        {/* Group 145 SVG - Top Right Corner */}
        <div
          className="absolute top-0 right-0 w-auto h-auto pointer-events-none"
          style={{
            width: "clamp(100px, 12vw, 150px)",
            height: "auto",
            aspectRatio: "247/139",
            right: "clamp(20px, 5vw, 150px)",
            top: "clamp(80px, 10vh, 150px)",
            zIndex: 5,
          }}
        >
          <Image
            src="/about/Group 145.svg"
            alt="group decoration top right"
            width={247}
            height={139}
            className="w-full h-auto"
          />
        </div>

        {/* About and SAI Heading */}
        <div
          className="absolute w-96 h-40 pointer-events-auto"
          style={{
            left: "clamp(100px, 15vw, 200px)",
            top: "clamp(200px, 25vh, 350px)",
          }}
        >
          <div className="left-0 top-[43px] absolute text-center justify-start text-white text-7xl font-bold font-triplex leading-[95.12px]">
            About
          </div>
          <div className="left-[214px] top-0 absolute text-center justify-start text-white text-9xl font-bold font-triplex leading-[165.88px]">
            SAI
          </div>
        </div>

        {/* First Text - Misi (Lower Position) */}
        <div
          className="absolute size-auto inline-flex flex-col justify-start items-end gap-4 lg:gap-6 pointer-events-auto"
          style={{
            right: "clamp(20px, 35vw, 500px)",
            top: "clamp(500px, 65vh, 700px)",
          }}
        >
          <div className="justify-start text-white text-2xl lg:text-3xl xl:text-4xl font-medium font-formata leading-tight lg:leading-10">
            Misi
          </div>
          <div className="max-w-xs lg:max-w-md xl:w-96 text-right justify-start text-white text-lg lg:text-2xl xl:text-3xl font-normal font-formata leading-tight lg:leading-10">
            Become a sustainable global leader in education
          </div>
        </div>

        {/* Second Text - Visi (Higher Position) */}
        <div
          className="absolute size-auto inline-flex flex-col justify-start items-end gap-4 lg:gap-6 pointer-events-auto"
          style={{
            right: "clamp(20px, 40vw, 400px)",
            top: "clamp(250px, 35vh, 350px)",
          }}
        >
          <div className="justify-start text-white text-2xl lg:text-3xl xl:text-4xl font-medium font-formata leading-tight lg:leading-10">
            Visi
          </div>
          <div className="max-w-xs lg:max-w-md xl:w-96 text-right justify-start text-white text-lg lg:text-2xl xl:text-3xl font-normal font-formata leading-tight lg:leading-10">
            Global center of excellence in education system
          </div>
        </div>

        {/* Mountain SVG */}
        <motion.div
          className="absolute w-full h-auto pointer-events-none"
          style={{
            right: mountainRight,
            top: mountainTop,
            scale: mountainScaleTransform,
            opacity: mountainOpacity,
            zIndex: 10,
          }}
        >
          <Image
            src="/about/mountain.svg"
            alt="mountain"
            width={2880}
            height={1740}
            className="w-full h-auto"
          />
        </motion.div>

        {/* Group 52 SVG - Bottom Left Corner */}
        <motion.div
          className="absolute bottom-0 w-auto h-auto pointer-events-none"
          style={{
            left: "clamp(-250px, -12vw, -50px)",
            bottom: "clamp(-100px, -5vh, -20px)",
            width: "clamp(600px, 65vw, 868px)",
            height: "auto",
            aspectRatio: "868/390",
            rotate: -3,
            zIndex: 10,
            scale: 1 + offsetY * 0.001,
          }}
        >
          <Image
            src="/about/Group 52.svg"
            alt="group decoration"
            width={868}
            height={390}
            className="w-full h-auto"
          />
        </motion.div>

        {/* Group 58 SVG - Bottom Right Corner */}
        <div
          className="absolute bottom-0 right-0 w-auto h-auto pointer-events-none"
          style={{
            width: "clamp(400px, 40vw, 650px)",
            height: "auto",
            aspectRatio: "819/213",
            right: "clamp(20px, 5vw, 150px)",
            bottom: "clamp(0px, 0vh, 50px)",
          }}
        >
          <Image
            src="/about/Group 58.svg"
            alt="group decoration bottom right"
            width={819}
            height={213}
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Second Section - New Gradient */}
      <div
        style={{
          background: "linear-gradient(180deg, #87E7F7 0%, #EEFCFF 45.67%)",
          minHeight: "100vh",
        }}
        className="relative"
      >
        {/* Core Values Heading */}
        <div
          className="w-80 h-40 pointer-events-auto relative"
          style={{
            left: "clamp(100px, 15vw, 200px)",
            top: "clamp(100px, 15vh, 250px)",
          }}
        >
          <div className="left-0 top-0 absolute justify-start text-custom-biru-SAI-950 text-6xl font-medium font-formata leading-[66.12px] whitespace-nowrap">
            Core Values
          </div>
          <div className="left-0 top-[87px] absolute justify-start">
            <span className="text-custom-biru-SAI-950 text-6xl font-medium font-formata leading-[66.12px]">(</span>
            <motion.span
              key={imanText}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className={`${imanColor} text-6xl font-medium font-formata leading-[66.12px]`}
            >
              {imanText}
            </motion.span>
            <span className="text-custom-biru-SAI-950 text-6xl font-medium font-formata leading-[66.12px]">)</span>
          </div>
        </div>

        {/* Cards Container with Carousel */}
        <AnimatePresence mode="wait">
          <motion.div key={`text-${imanText}`}>
          {!showNewCards ? (
            <motion.div
              key="new-cards"
              initial={{ x: 600 }}
              animate={{ x: 0 }}
              exit={{ x: -2200 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="absolute w-full"
            >
              {/* Influential Card */}
              <div
                className="absolute size-auto inline-flex flex-col justify-start items-end pointer-events-auto"
                style={{
                  right: "clamp(150px, 35vw, 500px)",
                  top: "clamp(-50px, 0vh, 50px)",
                  gap: "clamp(8px, 1.5vw, 12px)",
                }}
              >
                <div className="w-[502px] inline-flex flex-col justify-start items-end gap-1">
                  <div className="self-stretch text-right justify-start text-custom-hijau-SAI-600 text-3xl font-medium font-formata leading-[48.84px]">
                    Influential
                  </div>
                  <div className="self-stretch text-right justify-start text-neutral-600 text-2xl font-normal font-formata leading-7">
                    Memiliki kekuatan untuk mempengaruhi orang lain
                  </div>
                </div>
              </div>

              {/* Humble Card */}
              <div
                className="absolute size-auto inline-flex flex-col justify-start items-end pointer-events-auto"
                style={{
                  right: "clamp(60px, 35vw, 590px)",
                  top: "clamp(100px, 18vh, 250px)",
                  gap: "clamp(8px, 1.5vw, 12px)",
                }}
              >
                <div className="w-[502px] inline-flex flex-col justify-start items-end gap-1">
                  <div className="self-stretch text-right justify-start text-custom-hijau-SAI-600 text-3xl font-medium font-formata leading-[48.84px]">
                    Humble
                  </div>
                  <div className="self-stretch text-right justify-start text-neutral-600 text-2xl font-normal font-formata leading-7">
                    Rendah hati dan memuliakan orang lain
                  </div>
                </div>
              </div>

              {/* Sociopreneurial Card */}
              <div
                className="absolute size-auto inline-flex flex-col justify-start items-end pointer-events-auto"
                style={{
                  right: "clamp(150px, 43vw, 730px)",
                  top: "clamp(180px, 30vh, 380px)",
                  gap: "clamp(8px, 1.5vw, 12px)",
                }}
              >
                <div className="w-[502px] inline-flex flex-col justify-start items-end gap-1">
                  <div className="self-stretch text-right justify-start text-custom-hijau-SAI-600 text-3xl font-medium font-formata leading-[48.84px]">
                    Sociopreneurial
                  </div>
                  <div className="self-stretch text-right justify-start text-neutral-600 text-2xl font-normal font-formata leading-7">
                    Berjiwa kewirausahaan yang berdampak sosial
                  </div>
                </div>
              </div>

              {/* Agile Card */}
              <div
                className="absolute size-auto inline-flex flex-col justify-start items-end pointer-events-auto"
                style={{
                  right: "clamp(170px, 48vw, 780px)",
                  top: "clamp(300px, 45vh, 500px)",
                  gap: "clamp(8px, 1.5vw, 12px)",
                }}
              >
                <div className="w-[502px] inline-flex flex-col justify-start items-end gap-1">
                  <div className="self-stretch text-right justify-start text-custom-hijau-SAI-600 text-3xl font-medium font-formata leading-[48.84px]">
                    Agile
                  </div>
                  <div className="self-stretch text-right justify-start text-neutral-600 text-2xl font-normal font-formata leading-7">
                    Tangkas menyesuaikan diri dalam menghadapi tantangan kehidupan nyata
                  </div>
                </div>
              </div>

              {/* Novelty Card */}
              <div
                className="absolute size-auto inline-flex flex-col justify-start items-end pointer-events-auto"
                style={{
                  right: "clamp(300px, 55vw, 800px)",
                  top: "clamp(460px, 62vh, 610px)",
                  gap: "clamp(8px, 1.5vw, 12px)",
                }}
              >
                <div className="w-[502px] inline-flex flex-col justify-start items-end gap-1">
                  <div className="self-stretch text-right justify-start text-custom-hijau-SAI-600 text-3xl font-medium font-formata leading-[48.84px]">
                    Novelty
                  </div>
                  <div className="self-stretch text-right justify-start text-neutral-600 text-2xl font-normal font-formata leading-7">
                    Kreatif dan inovatif dalam berpikir dan bertindak
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="original-cards"
              initial={{ x: 600 }}
              animate={{ x: 0 }}
              exit={{ x: -2200 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="absolute w-full"
            >
              {/* Integrity Card */}
              <div
                className="absolute size-auto inline-flex flex-col justify-start items-end pointer-events-auto"
                style={{
                  right: "clamp(150px, 35vw, 500px)",
                  top: "clamp(50px, 10vh, 150px)",
                  gap: "clamp(8px, 1.5vw, 12px)",
                }}
              >
                <div className="text-3xl font-medium font-formata" style={{
                  color: "#ea580c",
                }}>
                  Integrity
                </div>
                <div className="text-2xl text-right justify-start font-normal font-formata" style={{
                  color: "#525252",
                  maxWidth: "clamp(200px, 70vw, 450px)",
                }}>
                  Konsisten terhadap nilai-nilai kebenaran
                </div>
              </div>

              {/* Maturity Card */}
              <div
                className="absolute size-auto inline-flex flex-col justify-start items-end pointer-events-auto"
                style={{
                  right: "clamp(120px, 42vw, 670px)",
                  top: "clamp(200px, 28vh, 350px)",
                  gap: "clamp(8px, 1.5vw, 12px)",
                }}
              >
                <div className="text-3xl font-medium font-formata" style={{
                  color: "#ea580c",
                }}>
                  Maturity
                </div>
                <div className="text-2xl text-right justify-start font-normal font-formata" style={{
                  color: "#525252",
                  maxWidth: "clamp(200px, 70vw, 450px)",
                }}>
                  Menunjukan kematangan secara mental, emosional, sosial dan spiritual
                </div>
              </div>

              {/* Accountability Card */}
              <div
                className="absolute size-auto inline-flex flex-col justify-start items-end pointer-events-auto"
                style={{
                  right: "clamp(220px, 55vw, 800px)",
                  top: "clamp(380px, 50vh, 580px)",
                  gap: "clamp(8px, 1.5vw, 12px)",
                }}
              >
                <div className="text-3xl font-medium font-formata" style={{
                  color: "#ea580c",
                }}>
                  Accountability
                </div>
                <div className="text-2xl text-right justify-start font-normal font-formata" style={{
                  color: "#525252",
                  maxWidth: "clamp(200px, 70vw, 450px)",
                }}>
                  Bertanggung jawab dan profesional dalam setiap aktivitas
                </div>
              </div>

              {/* Nature-Savvy Card */}
              <div
                className="absolute size-auto inline-flex flex-col justify-start items-end pointer-events-auto"
                style={{
                  right: "clamp(240px, 60vw, 850px)",
                  top: "clamp(550px, 70vh, 750px)",
                  gap: "clamp(8px, 1.5vw, 12px)",
                }}
              >
                <div className="text-3xl font-medium font-formata" style={{
                  color: "#ea580c",
                }}>
                  Nature-Savvy
                </div>
                <div className="text-2xl text-right justify-start font-normal font-formata" style={{
                  color: "#525252",
                  maxWidth: "clamp(200px, 70vw, 450px)",
                }}>
                  Peka dan peduli terhadap alam semesta
                </div>
              </div>
            </motion.div>
          )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Third Section - Mountain2 Full Screen */}
      <div
        style={{
          minHeight: "100vh",
        }}
        className="relative overflow-hidden"
      >
        {/* Mountain 2 SVG - Full Screen Background */}
        <motion.div
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{
            opacity: useTransform(scrollY, [1600, 1700], [0, 1]),
            scale: mountain2Scale,
          }}
        >
          <Image
            src="/about/mountain2.svg"
            alt="mountain 2"
            width={3923}
            height={3364}
            className="w-full h-full object-cover scale-500"
          />
        </motion.div>
        
        {/* Milestone Heading */}
        <div
          className="absolute w-96 h-40 pointer-events-auto"
          style={{
            left: "clamp(100px, 15vw, 200px)",
            top: "clamp(120px, 15vh, 200px)",
            zIndex: 20,
          }}
        >
          <div className="left-0 top-0 absolute justify-start text-white text-6xl font-medium font-formata leading-[66.12px]">
            Milestone
          </div>
        </div>

        {/* Timeline Image - Scrollable Horizontally */}
        {/* Timeline Scroll Container */}
        <div className="absolute inset-0 w-full h-full overflow-x-auto overflow-y-auto pointer-events-auto pt-48 pl-48" ref={timelineScrollRef} style={{ zIndex: 20 }}>
          <div className="inline-block scale-100 origin-left min-w-max">
            <Image
              src="/about/Frame 140.png"
              alt="timeline"
              width={3391}
              height={729}
              className="h-auto w-auto object-contain"
            />
          </div>
        </div>

        {/* Left Scroll Button */}
        <button
          onClick={scrollTimelineLeft}
          className="absolute left-8 top-1/2 -translate-y-1/2 z-50 size-12 sm:size-16 flex-shrink-0 bg-white/70 rounded-full inline-flex justify-center items-center cursor-pointer hover:bg-white transition-colors shadow-md pointer-events-auto"
        >
          <div className="flex justify-center items-center">
            <svg
              width="24"
              height="24"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 sm:w-8 sm:h-8 rotate-180"
            >
              <path
                d="M24 48L40 32L24 16"
                stroke="#07294A"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </button>

        {/* Right Scroll Button */}
        <button
          onClick={scrollTimelineRight}
          className="absolute right-8 top-1/2 -translate-y-1/2 z-50 size-12 sm:size-16 flex-shrink-0 bg-white/70 rounded-full inline-flex justify-center items-center cursor-pointer hover:bg-white transition-colors shadow-md pointer-events-auto"
        >
          <div className="flex justify-center items-center">
            <svg
              width="24"
              height="24"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 sm:w-8 sm:h-8"
            >
              <path
                d="M24 48L40 32L24 16"
                stroke="#07294A"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </button>
      </div>

      {/* Fourth Section - Dark Background */}
      <div
        style={{
          background: "#053750",
          minHeight: "100vh",
        }}
        className="relative flex justify-center items-start py-11"
      >
        <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col justify-start items-start gap-11">
          <div className="self-stretch justify-start text-custom-biru-SAI-50 text-6xl font-medium font-formata leading-[66.12px]">Leaders</div>
          <div className="self-stretch flex flex-col justify-start items-start gap-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
              <div className="flex flex-col justify-start items-start gap-3.5">
                <Image width={1400} height={1400} alt="Profile" className="w-full h-60 rounded-2xl object-cover object-top bg-white" src="/about/profile/1.png" />
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Tri Puji Hindarsih<br/>(Bu Cache)</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">President Director of Sekolah Alam Indonesia</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Pemimpin dan penjaga nilai arah organisasi SAI</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <Image width={1400} height={1400} alt="Profile" className="w-full h-60 rounded-2xl object-cover object-center" src="/about/profile/2.jpg" />
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Ludfiono</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Education and People Vice President</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Berperan strategis mengenai Pendidikan dan People di SAI</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <Image width={1400} height={1400} alt="Profile" className="w-full h-60 rounded-2xl object-cover object-top" src="/about/profile/3.jpg" />
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Hudori Az</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Finance Assets Social Enterprise Vice President</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Berperan strategis mengenai keuangan dan aset SAI</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="w-full h-60 overflow-hidden rounded-2xl">
                  <Image
                    width={1400}
                    height={1400}
                    alt="Profile"
                    src="/about/profile/4.jpg"
                    className="w-full h-full object-cover object-bottom scale-175"
                  />
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Gumilar Ramdani</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Direktur SAIEduAcademy/Principal SAI Studio Alam</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Mengorganisasi jasa training, consulting dan advisory pendidikan SAI</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
              <div className="flex flex-col justify-start items-start gap-3.5">
                <Image width={1400} height={1400} alt="Profile" className="w-full h-60 rounded-2xl object-cover object-center" src="/about/profile/5.jpg" />
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Ainun Nurul Fitriyah</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Direktur Research Center</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Fokus pada penguatan dan pengembangan pendidikan serta organisasi SAI</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <Image width={1400} height={1400} alt="Profile" className="w-full h-60 rounded-2xl object-cover object-[center_37%]" src="/about/profile/6.jpg" />
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Esti Suhesti</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Direktur Koperasi SAI</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Berperan untuk meningkatkan kesejahteraan guru SAI dan menyebarkan produk buatan SAI</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <Image width={1400} height={1400} alt="Profile" className="w-full h-60 rounded-2xl object-cover object-center" src="/about/profile/7.png" />
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Endah Mawarti</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Direktur Finance dan Aset/Principal SAI Cipedak</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Bersama FASE VP menjaga dan mengembangkan aset dan tata kelola keuangan SAI</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <Image width={1400} height={1400} alt="Profile" className="w-full h-60 rounded-2xl object-cover object-center" src="/about/profile/8.jpg" />
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Kharis Saefudin</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Direktur WAZIS SAI</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Pemberdayaan keuangan umat melalui SAI</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
              <div className="flex flex-col justify-start items-start gap-3.5">
                <Image width={1400} height={1400} alt="Profile" className="w-full h-60 rounded-2xl object-cover object-center" src="/about/profile/9.jpg" />
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Aditya Widi Nugraha</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Direktur Community Empowerment/Principal SAI Meruyung</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Penjaga, pemersatu, pengokoh, dan pengembangan Komunitas SAI</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <Image width={1400} height={1400} alt="Profile" className="w-full h-60 rounded-2xl object-cover object-center" src="/about/profile/10.jpg" />
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Fadhilah Isnaini</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Direktur People Development</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Fokus pada penjagaan kualitas, career path, dan well being Leader dan Guru SAI</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <Image width={1400} height={1400} alt="Profile" className="w-full h-60 rounded-2xl object-cover object-[center_37%]" src="/about/profile/11.jpg" />
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Mohamad Fauzi Akbar</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Corporate Secretary/Principal SAI Cibinong</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Pengelola manajerial dan keorganisasian SAI</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="w-full h-60 overflow-hidden rounded-2xl">
                  <Image
                    width={1400}
                    height={1400}
                    alt="Profile"
                    src="/about/profile/12.jpg"
                    className="w-full h-full object-cover object-[center_77%] scale-125"
                  />
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Joko Siswanto</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Principal SAI Palembang</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Pemimpin dan penjaga nilai arah SAI Palembang</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="w-full h-60 overflow-hidden rounded-2xl">
                  <Image
                    width={1400}
                    height={1400}
                    alt="Profile"
                    src="/about/profile/13.jpg"
                    className="w-full h-full object-cover object-right scale-125"
                  />
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Aghus Taifur</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Principal SAI Bengkulu</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Pemimpin dan penjaga nilai arah SAI Bengkulu</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="w-full h-60 overflow-hidden rounded-2xl">
                  <Image
                    width={1400}
                    height={1400}
                    alt="Profile"
                    src="/about/profile/14.jpg"
                    className="w-full h-full object-cover object-bottom scale-300"
                  />
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Zulheri Adha</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Principal SAI Pekanbaru</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Pemimpin dan penjaga nilai arah SAI Pekanbaru</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <Image width={1400} height={1400} alt="Profile" className="w-full h-60 rounded-2xl object-cover object-center" src="/about/profile/15.jpg" />
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Siti Hadijah</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Principal SAI Rangkasbitung</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Pemimpin dan penjaga nilai arah SAI Rangkasbitung</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <Image width={1400} height={1400} alt="Profile" className="w-full h-60 rounded-2xl object-cover object-center" src="/about/profile/leader.jpeg" />
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Rahmat Taufik</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Principal SAI Sukabumi</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Pemimpin dan penjaga nilai arah SAI Sukabumi</div>
                </div>
              </div>
            </div>
          </div>
          <div className="self-stretch justify-start text-custom-biru-SAI-50 text-6xl font-medium font-formata leading-[66.12px]">Dekom & Mentor</div>
          <div className="self-stretch flex flex-col justify-start items-start gap-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Fathurrahman</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Ketua Dewan Komunitas Sekolah Alam Indonesia</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Berpengalaman di bidang dakwah pendidikan dan pemberdayaan umat</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Tri Puji Hindarsih</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Anggota Dewan Komunitas Sekolah Alam Indonesia</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Nadi dan darah SAI</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Wendy Isnandar</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Anggota Dewan Komunitas Sekolah Alam Indonesia</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Berpengalaman di bidang Management, Finance, & Community Development</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Tri Sakti Budi Utomo</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Anggota Dewan Komunitas Sekolah Alam Indonesia</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Berpengalaman di bidang IT & Management Consulting</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">David Andal Jaya</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Anggota Dewan Komunitas Sekolah Alam Indonesia</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Berpengalaman di bidang Management, Finance, & Communication</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Nazrur Bustamar</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Anggota Dewan Komunitas Sekolah Alam Indonesia</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Berpengalaman di bidang Management, Finance, & Community Development</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">A. Santos Sudarman</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Anggota Dewan Komunitas Sekolah Alam Indonesia</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Berpengalaman di bidang Management, Finance, & Community Development</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Samsuri</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Anggota Dewan Komunitas Sekolah Alam Indonesia</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Berpengalaman di bidang Management, Finance, & Community Development</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Tabah Sulistyo</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Anggota Dewan Komunitas Sekolah Alam Indonesia</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Berpengalaman di bidang hukum</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Fitrianto Sukiyat</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Mentor</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Penggiat Marketing & Branding</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Eva Yuliana Ari Wardhani</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Mentor</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">HR Professional Perusahaan Swasta</div>
                </div>
              </div>
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Rifani, S.Si., M.B.A</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Mentor</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Business Lecturer - BINUS</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
              <div className="flex flex-col justify-start items-start gap-3.5">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="self-stretch justify-start text-custom-biru-SAI-300 text-2xl font-medium font-formata leading-7">Dr. Tania Utami</div>
                  <div className="self-stretch justify-start text-neutral-200 text-base font-normal font-formata leading-6">Mentor</div>
                  <div className="self-stretch justify-start text-neutral-200 text-xs font-light font-formata leading-3">Dosen dengan Tridharma</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
