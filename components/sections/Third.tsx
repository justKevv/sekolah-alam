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
                className="relative flex min-h-screen w-full items-center justify-center overflow-visible"
                data-section="fourth"
                style={{
                    top: "-2px"
                }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 1440 1024" fill="none">
                    <g filter="url(#filter0_n_556_59734)">
                        <rect width="100%" height="100%" fill="url(#paint0_linear_556_59734)" />
                    </g>
                    <defs>
                        <filter id="filter0_n_556_59734" x="0" y="0" width="100%" height="100%" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                            <feFlood floodOpacity={0} result="BackgroundImageFix" />
                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                            <feTurbulence type="fractalNoise" baseFrequency="0.3333333432674408 0.3333333432674408" stitchTiles="stitch" numOctaves="3" result="noise" seed="6696" />
                            <feComponentTransfer in="noise" result="coloredNoise1">
                                <feFuncR type="linear" slope="2" intercept="-0.5" />
                                <feFuncG type="linear" slope="2" intercept="-0.5" />
                                <feFuncB type="linear" slope="2" intercept="-0.5" />
                                <feFuncA type="discrete" tableValues="0 0 0 0 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
                            </feComponentTransfer>
                            <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
                            <feComponentTransfer in="noise1Clipped" result="color1">
                                <feFuncA type="table" tableValues="0 0.19" />
                            </feComponentTransfer>
                            <feMerge result="effect1_noise_556_59734">
                                <feMergeNode in="shape" />
                                <feMergeNode in="color1" />
                            </feMerge>
                        </filter>
                        <linearGradient id="paint0_linear_556_59734" x1="720" y1="1024" x2="720" y2="0" gradientUnits="userSpaceOnUse">
                            <stop stop-color="#BECC62" />
                            <stop offset="0.684714" stop-color="#559031" />
                        </linearGradient>
                    </defs>
                </svg>

                <div
                    className="absolute -top-20 left-0 z-10 pointer-events-none select-none"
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
                className="relative min-h-[100vh] md:min-h-[120vh] w-full flex flex-col items-center justify-center overflow-hidden z-0"
                data-section="fifth"
                style={{
                    top: "-2px"
                }}
            >
                <Image
                    src="/Group 78.svg"
                    alt="Background layer"
                    fill
                    className="absolute inset-0 left-20 w-full h-full object-cover z-0"
                    priority={false}
                />
                <div className="absolute top-0 left-0 w-full flex justify-center pointer-events-none select-none z-20">
                    <div data-svg-wrapper className="w-full">
                        <svg
                            className="w-full h-auto"
                            viewBox="0 0 1440 120"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            preserveAspectRatio="xMidYMin slice"
                        >
                            <g filter="url(#filter0_n_556_60294)">
                                <path d="M1440 15H1438.17C1434.38 24.9044 1427.71 33.1962 1427.7 33.207C1427.7 33.207 1417.45 25.1871 1411.68 15H1407.45C1403.86 19.7347 1400.72 22.8545 1400.68 22.8916C1400.68 22.8916 1397.71 19.7543 1394.34 15H1393.48C1393.59 19.1677 1393.37 22.0126 1393.37 22.0518C1393.3 22.0477 1385.02 21.5646 1376.36 18.7314C1373.45 17.7792 1370.5 16.5563 1367.8 15H1362.9C1362.96 18.2118 1362.83 20.2881 1362.83 20.2881C1362.8 20.2864 1350.78 19.5479 1340.42 15H1339.84C1334.87 25.9896 1325.01 35.2012 1325.01 35.2012C1324.98 35.1687 1316.45 25.8439 1312.12 15H1309.56C1302.55 22.1285 1291.08 26.0938 1285.71 27.6445C1280.44 38.8484 1272.46 47.917 1272.46 47.917C1272.39 47.8554 1261.24 37.8149 1254.77 25.4062C1242.61 37.0808 1218.61 39.5156 1218.61 39.5156C1218.61 39.4742 1217.7 32.1854 1218.21 23.1768C1214.77 32.8441 1208.88 40.9229 1208.88 40.9229C1208.85 40.8957 1203.88 37.224 1198.77 31.6738C1200.37 46.1839 1187.26 64.2266 1187.26 64.2266C1187.21 64.1912 1174.45 54.7768 1168.77 43.2451C1164.56 50.0246 1159.95 54.874 1159.95 54.874C1159.95 54.874 1156.21 51.2793 1152.22 45.9365C1152.63 50.7972 1152.51 54.2502 1152.51 54.2686C1152.51 54.2686 1144.08 54.0588 1135.19 51.4971C1130.2 50.0622 1125.09 47.8796 1121.24 44.5801C1121.7 49.7556 1121.57 53.4932 1121.57 53.4932C1121.54 53.4925 1109 53.1847 1098.4 48.665C1093.67 59.8071 1083.79 69.3003 1083.77 69.3193C1083.71 69.2572 1073.86 58.8972 1069.7 47.2822C1063.15 55.7802 1049.99 60.5064 1044.11 62.2793C1038.91 73.5529 1030.92 82.5956 1030.85 82.665C1030.85 82.665 1019.55 72.632 1013.05 60.1914C1000.82 71.7827 976.614 74.0723 976.614 74.0723C976.61 74.0309 975.786 66.7326 976.396 57.7236C972.867 67.3524 966.855 75.3486 966.821 75.3936C966.771 75.3559 961.843 71.6329 956.811 66.0283C957.507 73.2946 954.479 81.4013 951.267 87.6953C948.067 93.9596 944.655 98.3533 944.628 98.3877C944.628 98.3877 931.882 88.6559 926.455 76.9551C922.056 83.6265 917.274 88.3574 917.274 88.3574C917.234 88.3163 913.583 84.6423 909.755 79.2266C910.023 84.1137 909.797 87.5693 909.797 87.5693C909.748 87.5669 901.283 87.1358 892.477 84.3496C887.524 82.7623 882.482 80.4986 878.725 77.0107C879.009 82.1851 878.734 85.8987 878.732 85.9238C878.642 85.9176 866.051 85.0479 855.642 80.0742C850.429 90.9992 839.985 100.054 839.985 100.054C839.985 100.054 830.537 89.2614 826.968 77.4395C823.47 81.5325 818.374 84.6925 813.384 86.8848C808.385 89.0329 803.507 90.3514 800.5 91.0449C794.608 101.992 785.923 110.536 785.926 110.538C785.926 110.538 775.148 99.8063 769.474 86.9736C762.977 92.3839 753.624 95.4787 745.874 96.9023C738.151 98.2814 732.052 98.349 731.997 98.3496C731.995 98.3016 731.724 90.9652 733.012 82.0439C728.755 91.3686 722.065 98.8535 722.065 98.8535C722.065 98.8535 717.386 94.7221 712.789 88.6855C713.04 103.254 697.913 119.935 697.854 120C697.854 120 685.893 109.413 681.511 97.3135C676.516 103.501 671.265 107.717 671.265 107.717C671.239 107.685 667.914 103.65 664.58 97.8594C664.392 102.727 663.841 106.138 663.837 106.162C663.762 106.151 655.319 104.857 646.785 101.184C641.975 99.1189 637.16 96.2884 633.775 92.5146C633.525 97.6955 632.879 101.372 632.874 101.401C632.874 101.401 629.737 100.923 625.358 99.7061C620.98 98.463 615.373 96.6493 610.424 93.4414C604.062 103.661 592.574 111.381 592.574 111.381C592.545 111.339 584.321 99.4958 582.132 87.3428C574.243 94.6601 560.315 97.195 554.15 97.9805C550.544 103.161 546.311 107.637 542.969 110.643C539.635 113.699 537.195 115.51 537.182 115.52C537.145 115.472 527.734 103.353 523.766 89.8701C514.535 95.6556 501.098 96.6836 492.697 96.6836C488.042 96.6836 484.93 96.3691 484.93 96.3691C484.93 96.3691 485.672 89.0432 488.176 80.3105C485.425 84.6762 482.12 88.6023 479.512 91.2803C476.899 93.9419 474.974 95.5244 474.974 95.5244C474.974 95.5244 470.892 90.7006 467.193 84.0049C466.267 91.2417 461.486 98.4042 456.873 103.745C452.279 109.076 447.873 112.601 447.844 112.624C447.844 112.624 437.451 100.239 434.918 87.6357C429.021 93.1262 423.153 96.6377 423.153 96.6377C423.128 96.5963 420.42 92.1923 417.986 86.0537C417.053 90.8537 415.995 94.1571 415.99 94.1729C415.958 94.1641 413.895 93.6008 410.87 92.3838C407.834 91.0618 403.807 89.0887 399.86 86.5273C395.436 83.6474 391.121 80.0204 388.365 75.709C387.317 80.7787 386.106 84.3021 386.097 84.3281C386.097 84.3281 373.992 80.2517 365.16 72.749C357.246 81.9685 344.627 88.0137 344.627 88.0137C344.627 88.0137 343.012 84.8322 341.465 80.0254C339.896 75.2353 338.294 68.8953 338.139 62.7109C330.183 68.0814 318.172 68.9375 311.345 68.9375C310.544 68.9375 309.81 68.9246 309.168 68.9082C300.68 78.0129 290.253 84.1055 290.253 84.1055C290.244 84.0908 282.657 71.0107 280.343 57.166C274.086 60.1622 266.403 61.0449 259.521 61.0449C249.683 61.0449 241.493 59.2415 241.482 59.2393C241.482 59.2393 242.925 52.0215 246.268 43.6055C239.966 51.6963 231.83 57.4799 231.782 57.5137C231.782 57.5137 228.213 52.4428 225.118 45.5322C222.027 59.7981 203.796 72.7275 203.796 72.7275C203.76 72.6765 194.638 59.6924 192.942 46.959C186.773 52.0478 180.834 55.1699 180.834 55.1699C180.805 55.1146 178.431 50.5403 176.376 44.2471C175.196 48.9688 173.975 52.1993 173.961 52.2363C173.961 52.2363 166.025 49.3517 158.422 44.0957C154.169 41.1537 150.026 37.4538 147.438 33.1016C146.21 38.1558 144.884 41.6523 144.884 41.6523C144.797 41.6208 133.039 37.3422 124.481 29.709C116.412 38.7696 103.96 44.6123 103.96 44.6123C103.927 44.5413 97.9416 31.623 97.7451 19.3018C89.7389 24.6578 77.7185 25.5107 70.874 25.5107C70.0608 25.5107 69.3188 25.4979 68.6689 25.4814C60.0966 34.5716 49.5986 40.6484 49.5986 40.6484C49.5492 40.5622 42.5385 28.3159 40.1201 15H36.8604C31.2284 16.9908 24.8425 17.6182 19.0332 17.6182C17.5445 17.6182 16.0934 17.577 14.7012 17.5049C6.89886 17.0695 1.02256 15.613 1 15.6074C1 15.6074 1.04619 15.3946 1.1377 15H0V-134H1440V15Z" fill="url(#paint0_linear_556_60294)" />
                            </g>
                            <defs>
                                <filter id="filter0_n_556_60294" x="0" y="-134" width="1440" height="254" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                                    <feTurbulence type="fractalNoise" baseFrequency="0.3333333432674408 0.3333333432674408" stitchTiles="stitch" numOctaves="3" result="noise" seed="6696" />
                                    <feComponentTransfer in="noise" result="coloredNoise1">
                                        <feFuncR type="linear" slope="2" intercept="-0.5" />
                                        <feFuncG type="linear" slope="2" intercept="-0.5" />
                                        <feFuncB type="linear" slope="2" intercept="-0.5" />
                                        <feFuncA type="discrete" tableValues="0 0 0 0 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
                                    </feComponentTransfer>
                                    <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
                                    <feComponentTransfer in="noise1Clipped" result="color1">
                                        <feFuncA type="table" tableValues="0 0.19" />
                                    </feComponentTransfer>
                                    <feMerge result="effect1_noise_556_60294">
                                        <feMergeNode in="shape" />
                                        <feMergeNode in="color1" />
                                    </feMerge>
                                </filter>
                                <linearGradient id="paint0_linear_556_60294" x1="2040.5" y1="241.5" x2="2108.94" y2="-349.49" gradientUnits="userSpaceOnUse">
                                    <stop stop-color="#BECC62" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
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
    const pauseMs = 1000; // longer still time at center
    const exitMs = 1600; // smoother exit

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
        setX(70);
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
            }, 15)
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
            }, 50 + enterMs + pauseMs + exitMs)
        );
    };

    // inline styles for the animated image container
    const style: React.CSSProperties = {
        position: "absolute",
        top: "45%",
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
