"use client"

import Navbar from "@/components/navbar";
import HomeCardsSection from "@/components/home-cards";
import useSmoothScroll from "@/components/useSmoothScroll";
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Image from "next/image";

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

    // Second section parallax transforms - moved up for better transition
    const secondSectionY = useTransform(smoothScrollY, [200, 500], [50, -100]);
    const secondSectionOpacity = useTransform(smoothScrollY, [500, 800], [0, 1]);
    const secondSectionScale = useTransform(smoothScrollY, [500, 900], [0.95, 1]);

    return (
        <div className="min-h-screen overflow-x-hidden relative">
            {/* Background video behind navbar */}
            <div className="absolute inset-0 w-full h-screen" data-section="hero">
                <video
                    src="https://ik.imagekit.io/1qy6epne0l/sekolah-alam/landing-page/video.mp4?updatedAt=1757884995678"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="w-full h-full object-cover"
                    style={{
                        clipPath: 'ellipse(100% 90% at 50% 0%)'
                    }}
                />
                
                {/* Mute/Unmute Button */}
                <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="absolute bottom-48 right-8 z-30 backdrop-filter backdrop-blur-xs bg-custom-gray bg-opacity-60 border-white/13 border-1 hover:bg-opacity-80 rounded-full p-3 transition-all duration-200 group"
                    style={{
                        clipPath: 'none' // Ensure button is not clipped
                    }}
                >
                    {isMuted ? (
                        // Muted icon (speaker with X)
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                            <path d="M16.5 12C16.5 10.23 15.5 8.71 14 7.97V9.18L16.45 11.63C16.47 11.76 16.5 11.88 16.5 12ZM19 12C19 12.94 18.8 13.82 18.46 14.64L19.64 15.82C20.22 14.69 20.5 13.39 20.5 12C20.5 7.72 18 4.14 14.5 3.23V4.79C17.09 5.65 19 8.61 19 12ZM4.27 3L3 4.27L7.73 9H3V15H7L12 20V13.27L16.25 17.52C15.58 18.04 14.83 18.46 14 18.7V20.21C15.38 19.86 16.63 19.2 17.69 18.35L19.73 20.39L21 19.12L12 10.12L4.27 3ZM12 4L9.91 6.09L12 8.18V4Z" fill="currentColor"/>
                        </svg>
                    ) : (
                        // Unmuted icon (speaker with sound waves)
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                            <path d="M3 9V15H7L12 20V4L7 9H3ZM16.5 12C16.5 10.23 15.5 8.71 14 7.97V16.02C15.5 15.29 16.5 13.77 16.5 12ZM14 3.23V4.79C17.09 5.65 19 8.61 19 12S17.09 18.35 14 19.21V20.77C18.01 19.86 21 16.28 21 12S18.01 4.14 14 3.23Z" fill="currentColor"/>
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

            {/* Navbar fixed at top of the screen */}
            <div className="fixed top-0 left-0 right-0 z-50">
                <Navbar />
            </div>

            {/* Home Cards Section with Parallax - positioned below the hero section */}
            <div className="relative z-10 pt-94" data-section="cards">
                <HomeCardsSection />
            </div>


            {/* Second Parallax Section - positioned to transition smoothly */}
            <motion.div 
                className="relative z-5 min-h-screen bg-blue-400 -mt-48"
                data-section="second"
                style={{
                    y: secondSectionY,
                    opacity: secondSectionOpacity,
                }}
            >
                <div className="container mx-auto px-4 py-20">
                    <h2 className="text-6xl font-bold text-center mb-8">Second Section</h2>
                    <p className="text-xl text-center text-gray-600">
                        This section appears behind the first one with parallax effects
                    </p>
                    {/* Add your second section content here */}
                </div>
            </motion.div>
        </div>
    );
}
