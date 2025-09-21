"use client"

import Navbar from "@/components/navbar";
import HomeCardsSection from "@/components/home-cards";
import useSmoothScroll from "@/components/useSmoothScroll";
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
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
        mass: 0.5
    });

    const branchScale = useTransform(smoothScrollY, [0, 500], [1, 2]);
    const branchBlur = useTransform(smoothScrollY, [0, 500], ["blur(0px)", "blur(8px)"]);
    const branchRotate = useTransform(smoothScrollY, [0, 500], [0, 60]);

    const leafScale = useTransform(smoothScrollY, [0, 500], [1, 4]);
    const leafBlur = useTransform(smoothScrollY, [0, 500], ["blur(0px)", "blur(6px)"]);
    const leafRotate = useTransform(smoothScrollY, [0, 500], [0, 80]);

    const heroScale = useTransform(smoothScrollY, [0, 300], [1, 0.85]);
    const heroBlur = useTransform(smoothScrollY, [0, 300], ["blur(0px)", "blur(4px)"]);

    // Section transitions
    const secondSectionY = useTransform(smoothScrollY, [200, 500], [50, -100], { clamp: true });
    const secondSectionOpacity = useTransform(smoothScrollY, [500, 800], [0, 1]);
    const backgroundOpacity = useTransform(smoothScrollY, [100, 150], [0, 1]);
    const gradientOpacity = useTransform(smoothScrollY, [200, 600], [0, 1]);
    const transitionGradientOpacity = useTransform(smoothScrollY, [600, 800], [0, 1]);

    // Opacity for clouds to prevent them from showing on page load
    const cloudInitialOpacity = useTransform(smoothScrollY, [150, 250], [0, 1]);

    // Parallax animations for clouds and images
    const cloud1Anim = useParallaxAnimation(smoothScrollY, {
        popYRange: [200, 700], popYValues: [340, -540],
        exitYRange: [800, 1200], exitYValues: [0, 100],
        exitScaleRange: [800, 1200], exitScaleValues: [1, 0.2],
        exitXRange: [800, 1200], exitXValues: [0, -600],
        baseX: -560
    });

    const cloud3Anim = useParallaxAnimation(smoothScrollY, {
        popYRange: [150, 700], popYValues: [400, -600],
        exitYRange: [800, 1200], exitYValues: [0, -1200],
        exitScaleRange: [800, 1200], exitScaleValues: [1.3, 1.7],
        exitXRange: [800, 1200], exitXValues: [0, 0],
        baseX: -500,
        springConfigOverride: { stiffness: 400, damping: 20, mass: 0.45 }
    });

    const cloud4Anim = useParallaxAnimation(smoothScrollY, {
        popYRange: [150, 700], popYValues: [300, -600],
        exitYRange: [800, 1200], exitYValues: [0, -1250],
        exitScaleRange: [400, 900], exitScaleValues: [0.7, 1.5],
        exitXRange: [800, 1200], exitXValues: [0, -500],
        baseX: 600,
        springConfigOverride: { stiffness: 400, damping: 21, mass: 0.44 }
    });

    const image1309Anim = useParallaxAnimation(smoothScrollY, {
        // Left photo behavior
        popYRange: [200, 600], popYValues: [640, -40],
        exitYRange: [600, 1200], exitYValues: [0, 950],
        exitScaleRange: [800, 1200], exitScaleValues: [0.7, 0.2],
        exitXRange: [800, 1200], exitXValues: [0, -830],
        baseX: 0
    });

    // Right photo mirrors left photo's vertical & scale behavior, but moves to the right
    const image1321Anim = useParallaxAnimation(smoothScrollY, {
        popYRange: [200, 600], popYValues: [640, -40], // same Y motion as left
        exitYRange: [600, 1200], exitYValues: [0, 1150], // same exit Y
        exitScaleRange: [800, 1200], exitScaleValues: [1, 1.7],
        exitXRange: [800, 1200], exitXValues: [0, -80],
        baseX: 0
    });

    // Kids image: simple upward motion only (no opacity/scale changes)
    // Starts lower (positive translateY) and settles at 0 in its current absolute position
    // Increased starting offset so it begins further down (larger positive translateY)
    const kidsYRaw = useTransform(smoothScrollY, [200, 780], [500, -440]);
    const kidsY = useSpring(kidsYRaw, { stiffness: 180, damping: 24, mass: 0.55 });


    return (
        <div className=" overflow-y-hidden relative">
            {/* Background video behind navbar */}
            <div className="absolute inset-0 w-full h-screen" data-section="hero">
                <video
                    src="https://ik.imagekit.io/1qy6epne0l/sekolah-alam/landing-page/video.mp4?updatedAt=1757884995678"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="w-full h-full object-cover z-5"
                    style={{
                        clipPath: 'ellipse(100% 90% at 50% 0%)'
                    }}
                />

                {/* Mute/Unmute Button */}
                <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="absolute bottom-56 right-8 z-30 backdrop-filter backdrop-blur-xs bg-custom-gray bg-opacity-60 border-white/13 border-1 hover:bg-opacity-80 rounded-full p-3 transition-all duration-200 group"
                    style={{
                        clipPath: 'none' // Ensure button is not clipped
                    }}
                >
                    {isMuted ? (
                        // Muted icon (speaker with X)
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                            <path d="M16.5 12C16.5 10.23 15.5 8.71 14 7.97V9.18L16.45 11.63C16.47 11.76 16.5 11.88 16.5 12ZM19 12C19 12.94 18.8 13.82 18.46 14.64L19.64 15.82C20.22 14.69 20.5 13.39 20.5 12C20.5 7.72 18 4.14 14.5 3.23V4.79C17.09 5.65 19 8.61 19 12ZM4.27 3L3 4.27L7.73 9H3V15H7L12 20V13.27L16.25 17.52C15.58 18.04 14.83 18.46 14 18.7V20.21C15.38 19.86 16.63 19.2 17.69 18.35L19.73 20.39L21 19.12L12 10.12L4.27 3ZM12 4L9.91 6.09L12 8.18V4Z" fill="currentColor" />
                        </svg>
                    ) : (
                        // Unmuted icon (speaker with sound waves)
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                            <path d="M3 9V15H7L12 20V4L7 9H3ZM16.5 12C16.5 10.23 15.5 8.71 14 7.97V16.02C15.5 15.29 16.5 13.77 16.5 12ZM14 3.23V4.79C17.09 5.65 19 8.61 19 12S17.09 18.35 14 19.21V20.77C18.01 19.86 21 16.28 21 12S18.01 4.14 14 3.23Z" fill="currentColor" />
                        </svg>
                    )}
                </button>

                {/* Dark overlay to darken the video */}
                <div
                    className="absolute inset-0 bg-black opacity-45"
                    style={{
                        clipPath: 'ellipse(100% 90% at 50% 0%)'
                    }}
                ></div>

                <motion.div
                    className="absolute bottom-74 left-1/2 transform -translate-x-1/2 z-20 text-center select-none"
                    style={{
                        scale: heroScale,
                        filter: heroBlur
                    }}>
                    <h1 className="font-bold font-triplex-bold text-143 flex gap-4 justify-center">
                        <span className="text-custom-jingga-SAI-400">SEKOLAH</span>
                        <span className="text-custom-hijau-SAI-400">IMPIANKU</span>
                    </h1>
                    <h3 className="font-formata text-4xl flex justify-center gap-7" style={{ letterSpacing: '0.3em' }}>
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
                    willChange: 'transform, filter'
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
                    willChange: 'transform, filter'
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


            <div className="fixed top-0 left-0 right-0 z-50">
                <Navbar />
            </div>

            {/* White background that appears behind content after hero section */}
            <motion.div
                className="fixed inset-0 bg-white"
                style={{
                    opacity: backgroundOpacity,
                    zIndex: -1
                }}
            />

            {/* Gradient background that transitions in after white */}
            <motion.div
                className="fixed inset-0"
                style={{
                    opacity: gradientOpacity,
                    background: 'linear-gradient(180deg, #98DAF9 0%, #AEF2F5 64%, #C1FFF6 100%)',
                    zIndex: -1
                }}
            />

            {/* Cloud that pops out from bottom when gradient appears */}
            <motion.div
                className="fixed bottom-0 left-1/2 transform -translate-x-1/2 pointer-events-none select-none"
                style={{
                    y: cloud1Anim.springY,
                    x: cloud1Anim.springX,
                    scale: cloud1Anim.exitScale,
                    opacity: cloudInitialOpacity,
                    zIndex: 1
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
                className="fixed bottom-0 left-1/2 transform -translate-x-1/2 pointer-events-none select-none"
                style={{
                    y: cloud3Anim.springY,
                    x: cloud3Anim.springX,
                    scale: cloud3Anim.exitScale,
                    opacity: cloudInitialOpacity,
                    filter: 'blur(5px)',
                    zIndex: 1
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
                className="fixed bottom-0 left-1/2 transform -translate-x-1/2 pointer-events-none select-none"
                style={{
                    y: cloud4Anim.springY,
                    x: cloud4Anim.springX,
                    scale: cloud4Anim.exitScale,
                    opacity: cloudInitialOpacity,
                    filter: 'blur(5px)',
                    zIndex: 1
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

            <motion.div
                className="absolute z-10 right-0 top-1/3 hidden lg:block select-none"
                style={{
                    y: image1321Anim.springY,
                    x: image1321Anim.springX,
                    scale: image1321Anim.exitScale
                }}
            >
                <Image src="/figma/second/image_1321.png" alt="photo right" width={248} height={193} draggable={false} />
            </motion.div>


            {/* Photo rectangles */}
            <motion.div
                className="absolute z-1 -left-24 top-1/3 hidden lg:block select-none"
                style={{
                    y: image1309Anim.springY,
                    x: image1309Anim.springX,
                    scale: image1309Anim.exitScale
                }}
            >
                <Image src="/figma/second/image_1309.png" alt="photo left" width={4928 / 4} height={3224 / 4} draggable={false} />
            </motion.div>

            <motion.div
                className="absolute z-10 left-24 bottom-0 md:left-40 opacity-100 select-none"
                style={{ y: kidsY }}
            >
                <Image src="/figma/second/group_67_kids.png" alt="kids" width={360} height={300} draggable={false} />
            </motion.div>

            {/* Home Cards Section with Parallax - positioned below the hero section */}
            <div className="relative z-10 pt-94" data-section="cards">
                <HomeCardsSection />
            </div>


            {/* Second Parallax Section - Why SAI? */}
            <motion.div
                className="relative z-0 min-h-screen -mt-48  select-none"
                data-section="second"
                style={{
                    y: secondSectionY,
                    opacity: secondSectionOpacity,
                }}
            >
                {/* Background gradient from Figma */}
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: "linear-gradient(180deg, rgba(37,149,254,1) 11%, rgba(135,231,247,1) 100%)"
                    }}
                />



                {/* Decorative assets from Figma
                {/* Large blurred groups */}
                {/* <div className="absolute -top-40 -left-72 opacity-50 pointer-events-none select-none">
                    <Image src="/figma/second/group_49_blur.png" alt="blur decor left" width={1200} height={540} draggable={false} />
                </div>
                <div className="absolute -top-28 -right-96 opacity-55 pointer-events-none select-none">
                    <Image src="/figma/second/group_48_blur.png" alt="blur decor right" width={1200} height={680} draggable={false} />
                </div>
                <div className="absolute bottom-10 right-10 opacity-70 pointer-events-none select-none">
                    <Image src="/figma/second/group_51_blur.png" alt="blur decor bottom-right" width={560} height={360} draggable={false} />
                </div>
                <div className="absolute bottom-0 right-24 opacity-70 pointer-events-none select-none">
                    <Image src="/figma/second/group_70_blur.png" alt="blur decor bottom-right-2" width={560} height={360} draggable={false} />
                </div> */}

                {/* Small intersect accent */}
                {/* <div className="absolute right-24 top-[46%] opacity-90 pointer-events-none select-none">
                    <Image src="/figma/second/intersect_small.svg" alt="accent" width={24} height={31} draggable={false} />
                </div> */}

                {/* Kids composition and supporting blur */}
                {/* 
                <div className="absolute left-20 bottom-16 opacity-60 pointer-events-none select-none">
                    <Image src="/figma/second/group_77_blur.png" alt="kids blur" width={300} height={200} draggable={false} />
                </div>  */}




                {/* <div className="relative container mx-auto px-6 md:px-10 py-24 md:py-36 flex flex-col gap-10">
                    <div className="w-full flex items-baseline justify-center gap-6 text-white">
                        <span className="font-triplex-bold leading-none" style={{ fontSize: 82 }}>
                            why
                        </span>
                        <span className="font-triplex-bold leading-none" style={{ fontSize: 143 }}>
                            SAI?
                        </span>
                    </div>

                    <div className="mx-auto max-w-[840px] text-white mt-10 md:mt-14">
                        <h3 className="font-formata font-medium text-[40px] leading-tight mb-6 text-left">
                            “It takes a village to raise a child”
                        </h3>
                        <p className="font-formata text-[23px] leading-snug text-left">
                            Kami percaya bahwa tumbuh kembang anak secara optimal hanya mungkin terjadi ketika ada ekosistem kebaikan yang dibangun dan dijaga bersama—oleh sekolah, rumah, dan komunitas.
                        </p>
                    </div>
                </div> */}
            </motion.div>

            {/* WhatsApp floating button */}
            <div className="fixed bottom-6 right-6 z-50">
                <a href="https://wa.me/XXXXXXXXXXX" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
                    <Image src="/whatsapp.gif" alt="WhatsApp" width={80} height={80} className=" drop-shadow-lg" priority={false} />
                </a>
            </div>
        </div>
    );
}
