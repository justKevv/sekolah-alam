import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

export default function Fifth() {
    return (
        <div
            className="relative min-h-[140vh] md:min-h-[160vh] w-full flex flex-col items-center justify-center overflow-hidden z-0"
            data-section="fifth"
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
                style={{ top: '13rem', scale: '1.48', left: '8rem' }}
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