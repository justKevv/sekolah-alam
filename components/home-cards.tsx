"use client"

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';
import CustomButton from './CustomButton';

export default function HomeCardsSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);
    
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Create parallax transforms for different cards - moving upward on scroll
    const y1 = useTransform(scrollYProgress, [0, 1], [100, -200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [150, -250]);
    const y3 = useTransform(scrollYProgress, [0, 1], [200, -300]);
    const y4 = useTransform(scrollYProgress, [0, 1], [150, -250]);
    const y5 = useTransform(scrollYProgress, [0, 1], [100, -200]);

    // Scale and opacity transforms
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.7]);

    const cardData = [
        { src: "/home_card/1.png", alt: "Card 1", transform: y1 },
        { src: "/home_card/2.png", alt: "Card 2", transform: y2 },
        { src: "/home_card/3.png", alt: "Card 3", transform: y3 },
        { src: "/home_card/4.png", alt: "Card 4", transform: y4 },
        { src: "/home_card/5.png", alt: "Card 5", transform: y5 },
    ];

    return (
        <div 
            ref={containerRef}
            className="relative w-full h-screen overflow-hidden select-none"
        >
            <motion.div 
                className="flex flex-col justify-center items-center h-full gap-0 px-8"
                style={{ opacity }}
            >
                <div className="flex justify-center items-center gap-12">
                    {cardData.map((card, index) => (
                        <motion.div
                            key={index}
                            className="flex-shrink-0 relative"
                            style={{ y: card.transform }}
                            whileHover={{
                                scale: 1.05,
                                transition: { duration: 0.3 }
                            }}
                            onHoverStart={() => setHoveredCard(index)}
                            onHoverEnd={() => setHoveredCard(null)}
                        >
                            {/* Base image */}
                            <Image
                                src={card.src}
                                alt={card.alt}
                                width={686/3}
                                height={1277/3}
                                className="rounded-lg transition-shadow duration-300"
                                draggable={false}
                            />
                            
                            {/* Hover image with smooth bottom-to-top reveal and fade */}
                            <motion.div
                                className="absolute inset-0 overflow-hidden rounded-lg"
                                initial={{ 
                                    clipPath: "inset(100% 0 0 0)",
                                    opacity: 0
                                }}
                                animate={{
                                    clipPath: hoveredCard === index 
                                        ? "inset(0% 0 0 0)" 
                                        : "inset(100% 0 0 0)",
                                    opacity: hoveredCard === index ? 1 : 0
                                }}
                                transition={{
                                    duration: 0.25,
                                    ease: "easeInOut"
                                }}
                            >
                                <Image
                                    src={`/home_card/hover_${index + 1}.png`}
                                    alt={`${card.alt} hover`}
                                    width={686/3}
                                    height={1277/3}
                                    className="rounded-lg"
                                    draggable={false}
                                />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
                
                <CustomButton 
                    text="Selengkapnya"
                    className='-mt-2'
                    color="var(--color-custom-hijau-SAI-500)"
                    href="/"
                />
            </motion.div>
        </div>
    );
}
