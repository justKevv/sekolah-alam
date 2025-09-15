"use client"

import Navbar from "@/components/navbar";
import HomeCardsSection from "@/components/home-cards";
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from "next/image";

export default function Home() {
    const { scrollY } = useScroll();

    const branchScale = useTransform(scrollY, [0, 500], [1, 2]);
    const branchBlur = useTransform(scrollY, [0, 500], ["blur(0px)", "blur(8px)"]);
    const branchRotate = useTransform(scrollY, [0, 500], [0, 60]);

    const leafScale = useTransform(scrollY, [0, 500], [1, 4]);
    const leafBlur = useTransform(scrollY, [0, 500], ["blur(0px)", "blur(6px)"]);
    const leafRotate = useTransform(scrollY, [0, 500], [0, 70]);

    const heroScale = useTransform(scrollY, [0, 300], [1, 0.85]);
    const heroBlur = useTransform(scrollY, [0, 300], ["blur(0px)", "blur(4px)"]);

    return (
        <div className="min-h-screen overflow-x-hidden relative">
            {/* Background video behind navbar */}
            <div className="absolute inset-0 w-full h-screen">
                <video
                    src="https://ik.imagekit.io/1qy6epne0l/sekolah-alam/landing-page/video.mp4?updatedAt=1757884995678"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    style={{
                        clipPath: 'ellipse(100% 90% at 50% 0%)'
                    }}
                />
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

                {/* <div className="absolute bottom-74 left-1/2 transform -translate-x-1/2 z-20 text-center select-none">
                </div> */}
            </div>

            {/* Decorative branch in top right corner with parallax */}
            <motion.div
                className="absolute -top-4 right-0 z-0 select-none"
                style={{
                    scale: branchScale,
                    filter: branchBlur,
                    rotateZ: branchRotate
                }}
            >
                <Image
                    src="/branch.png" // Add your branch image to public folder
                    alt="Decorative branch"
                    width={1060 / 4}
                    height={695 / 4}
                    className="w-auto h-auto"
                    draggable={false}
                />
            </motion.div>

            {/* Leaf decoration in top left with parallax */}
            <motion.div
                className="absolute top-0 left-0 z-5 select-none"
                style={{
                    scale: leafScale,
                    filter: leafBlur,
                    rotateZ: leafRotate
                }}
            >
                <Image
                    src="/leaf.png"
                    alt="Decorative leaf"
                    width={863 / 4}
                    height={1077 / 4}
                    className="w-auto h-auto"
                    draggable={false}
                />
            </motion.div>

            {/* Navbar fixed at top of the screen */}
            <div className="fixed top-0 left-0 right-0 z-50">
                <Navbar />
            </div>

            {/* Home Cards Section with Parallax - positioned below the hero section */}
            <div className="relative z-10 pt-94">
                <HomeCardsSection />
            </div>
        </div>
    );
}
