import { useEffect, useMemo, useState } from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import Image from "next/image";
import CustomButton from "../CustomButton";

type SecondProps = {
  secondSectionY: MotionValue<number>;
  secondSectionOpacity: MotionValue<number>;
  kidsY: MotionValue<number>;
  leftPhotoAnim: {
    springY: MotionValue<number>;
    springX?: MotionValue<number>;
    exitScale?: MotionValue<number>;
  };
  rightPhotoAnim: {
    springY: MotionValue<number>;
    springX?: MotionValue<number>;
    exitScale?: MotionValue<number>;
  };
  sunY: MotionValue<number>;
  sunX: MotionValue<number>;
  sunScale: MotionValue<number>;
  sunPrimaryOpacity: MotionValue<number>;
  sunSecondaryOpacity: MotionValue<number>;
  cloud1Anim: {
    springY: MotionValue<number>;
    springX: MotionValue<number>;
    exitScale: MotionValue<number>;
  };
  cloudInitialOpacity: MotionValue<number>;
};

export default function Second({
  secondSectionY,
  secondSectionOpacity,
  kidsY,
  leftPhotoAnim,
  rightPhotoAnim,
  sunY,
  sunX,
  sunScale,
  sunPrimaryOpacity,
  sunSecondaryOpacity,
  cloud1Anim,
  cloudInitialOpacity,
}: SecondProps) {
  const [viewportWidth, setViewportWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 1280,
  );
  const [viewportHeight, setViewportHeight] = useState<number>(
    typeof window !== "undefined" ? window.innerHeight : 720,
  );

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
      setViewportHeight(window.innerHeight);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isDesktop = viewportWidth >= 1024;
  const sunTop = isDesktop ? "4%" : "12%";
  const sunRight = isDesktop ? "320px" : "8%";

  const sunYMultiplier = useMemo(() => {
    const clamp = (value: number, min: number, max: number) =>
      Math.min(Math.max(value, min), max);

    const heightFactor = clamp(viewportHeight / 900, 0.7, 1.1);
    const widthFactor = clamp(viewportWidth / 1280, 0.7, 1.05);
    const mobileAdjustment =
      viewportWidth < 640
        ? 0.82
        : viewportWidth < 768
          ? 0.9
          : viewportWidth < 1024
            ? 0.96
            : 1;

    const blended = 0.58 * heightFactor * widthFactor * mobileAdjustment + 0.42;

    return clamp(blended, 0.68, 1.02);
  }, [viewportHeight, viewportWidth]);

  const responsiveSunY = useTransform(sunY, (value) => value * sunYMultiplier);

  useEffect(() => {
    responsiveSunY.set(sunY.get() * sunYMultiplier);
  }, [responsiveSunY, sunY, sunYMultiplier]);

  return (
    <motion.div
      className="relative z-0 min-h-screen -mt-48  select-none"
      data-section="second"
      style={{
        y: secondSectionY,
        opacity: secondSectionOpacity,
      }}
    >
      <motion.div
        className="absolute z-30 left-24 bottom-0 md:left-40 opacity-100 select-none"
        style={{ y: kidsY }}
      >
        <Image
          src="/figma/second/group_67_kids.png"
          alt="kids"
          width={360}
          height={300}
          draggable={false}
        />
      </motion.div>
      {/* Background gradient from Figma */}
      {/* <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(37,149,254,1) 11%, rgba(135,231,247,1) 100%)",
        }}
      /> */}

      {/* Decorative assets from Figma */}
      {/* <div className="absolute -top-40 -left-72 opacity-50 pointer-events-none select-none">
        <Image
          src="/figma/second/group_49_blur.png"
          alt="blur decor left"
          width={1200}
          height={540}
          draggable={false}
        />
      </div> */}
      {/* <div className="absolute -top-28 -right-96 opacity-55 pointer-events-none select-none">
        <Image
          src="/figma/second/group_48_blur.png"
          alt="blur decor right"
          width={1200}
          height={680}
          draggable={false}
        />
      </div> */}

      <div className="absolute -top-20 right-32 pointer-events-none select-none z-1">
        <Image
          src="/Group 57.png"
          alt="decor top right"
          width={420}
          height={320}
          draggable={false}
          priority={false}
        />
      </div>
      <div className="absolute top-0 left-0 pointer-events-none select-none z-5">
        <div className="pl-32 pt-8 sm:pl-48 sm:pt-12 md:pl-64 md:pt-16 lg:pl-[22rem] lg:pt-20 xl:pl-[26rem]">
          <Image
            src="/Group 35.png"
            alt="decor top left"
            width={648 / 4}
            height={364 / 4}
            draggable={false}
            className="w-full max-w-[240px] sm:max-w-[300px] md:max-w-[360px] lg:max-w-[420px] h-auto"
            priority={false}
          />
        </div>
      </div>
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none -z-10"
        style={{
          y: cloud1Anim.springY,
          x: cloud1Anim.springX,
          scale: cloud1Anim.exitScale,
          opacity: cloudInitialOpacity,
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
      <div className="absolute bottom-10 right-10 pointer-events-none select-none z-5">
        <Image
          src="/figma/second/group_51_blur.png"
          alt="blur decor bottom-right"
          width={560}
          height={360}
          draggable={false}
        />
      </div>
      <div className="absolute -bottom-50 left-10 pointer-events-none select-none z-5">
        <Image
          src="/Group 52.svg"
          alt="blur decor bottom-left"
          width={869}
          height={391}
          draggable={false}
        />
      </div>

      <div className="absolute bottom-0 right-0 pointer-events-none select-none z-5">
        <div className="pr-16 pb-20 sm:pr-24 sm:pb-24 md:pr-32 md:pb-32 lg:pr-44 lg:pb-40">
          <Image
            src="/Group 59.png"
            alt="decor bottom left"
            width={472 / 4}
            height={264 / 4}
            draggable={false}
            className="w-full max-w-[320px] sm:max-w-[380px] md:max-w-[460px] h-auto"
            priority={false}
          />
        </div>
      </div>

      <motion.div
        className="absolute pointer-events-none select-none isolate z-1"
        style={{
          y: responsiveSunY,
          x: sunX,
          scale: sunScale,
          transformOrigin: "center",
          willChange: "transform",
          top: sunTop,
          right: sunRight,
        }}
      >
        <div className="relative" style={{ width: "165px", height: "165px" }}>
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
            style={{ opacity: sunSecondaryOpacity }}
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

      <motion.div
        className="absolute -left-95 top-1/4 hidden lg:block -z-1 select-none"
        style={{
          y: leftPhotoAnim.springY,
          x: leftPhotoAnim.springX ?? 0,
          scale: leftPhotoAnim.exitScale ?? 1,
        }}
      >
        <Image
          src="/figma/second/image_1309.png"
          alt="photo left"
          width={4928 / 4}
          height={3224 / 4}
          draggable={false}
        />
      </motion.div>

      <motion.div
        className="absolute z-10 right-0 top-1/4 hidden lg:block select-none"
        style={{
          y: rightPhotoAnim.springY,
          x: rightPhotoAnim.springX ?? 0,
          scale: rightPhotoAnim.exitScale ?? 1,
        }}
      >
        <Image
          src="/figma/second/image_1321.png"
          alt="photo right"
          width={248}
          height={193}
          draggable={false}
        />
      </motion.div>

      {/* Kids composition and supporting blur */}

      {/* <div className="absolute left-20 bottom-16 opacity-60 pointer-events-none select-none">
        <Image
          src="/figma/second/group_77_blur.png"
          alt="kids blur"
          width={300}
          height={200}
          draggable={false}
        />
      </div> */}

      <div className="relative container mx-auto px-6 md:px-10 py-24 md:py-36 flex flex-col gap-10">
        <div className="w-full flex flex-col items-center gap-8">
          <div className="relative w-full max-w-[920px] md:max-w-[1120px] aspect-[3/1] transform translate-y-32 translate-x-16">
            <Image
              src="/Group 153.png"
              alt="Why SAI heading"
              fill
              className="object-contain"
              priority={false}
              sizes="(min-width: 1024px) 1120px, (min-width: 768px) 920px, 94vw"
            />
          </div>
          <div className="transform mr-110 translate-y-32">
            <CustomButton
              text="Selengkapnya"
              color="var(--color-custom-jingga-SAI-500)"
              href="/"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
