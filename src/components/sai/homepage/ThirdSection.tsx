import CustomButton from "#/components/sai/CustomButton";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParallaxProvider } from "react-scroll-parallax";
import { scheduleScrollTriggerRefresh } from "#/hooks/useScrollTriggerRefresh";
import { useMotionSafeGSAP } from "#/hooks/useMotionSafeGSAP";

gsap.registerPlugin(ScrollTrigger);

/**
 * Layout model: the orange section is a 1440x1024 canvas (aspect-[1440/1024]).
 * - Positions are % of the canvas (x: px/1440, y: px/1024).
 * - Image widths are natural width / 1440.
 * - GSAP offsets use px(n): n design pixels scaled to the current width.
 */
const DESIGN_WIDTH = 1440;
const px = (n: number) => () => (window.innerWidth * n) / DESIGN_WIDTH;

export function ThirdSection() {
  const thirdSunRef = useRef<HTMLImageElement>(null);
  const cloud1Ref = useRef(null);
  const cloud2Ref = useRef(null);

  const forestRef = useRef(null);

  const boyRef = useRef(null);

  const mountainRef = useRef(null);
  const ground2Ref = useRef(null);

  useMotionSafeGSAP(() => {
    const thirdSun = thirdSunRef.current;
    const sun = document.getElementById("sun");
    if (!sun || !thirdSun) return;

    // The original sun (sun.svg) travels to the third sun's resting spot
    // and scales up to its size. Near the end it fades out while the third
    // sun fades in, so the swap is seamless.
    const docCenter = (el: HTMLElement) => {
      const parent = el.offsetParent as HTMLElement;
      const rect = parent.getBoundingClientRect();
      return {
        x: rect.left + window.scrollX + el.offsetLeft + el.offsetWidth / 2,
        y: rect.top + window.scrollY + el.offsetTop + el.offsetHeight / 2,
      };
    };

    // Images are 0px wide until loaded; guard against NaN/Infinity.
    const getTarget = () => {
      if (
        !sun.offsetWidth ||
        !thirdSun.offsetWidth ||
        !sun.offsetParent ||
        !thirdSun.offsetParent
      ) {
        return { x: 0, y: 0, scale: 1 };
      }
      const from = docCenter(sun);
      const to = docCenter(thirdSun);
      return {
        x: to.x - from.x,
        y: to.y - from.y,
        scale: thirdSun.offsetWidth / sun.offsetWidth,
      };
    };

    [sun, thirdSun].forEach((img) => {
      if (img instanceof HTMLImageElement && !img.complete) {
        img.addEventListener("load", scheduleScrollTriggerRefresh, { once: true });
      }
    });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: "[data-bg-section='orange']",
        start: "top bottom",
        end: "top 20%",
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    // Both suns follow the exact same path and apparent size throughout, and
    // crossfade while they travel together.
    tl.fromTo(
      sun,
      { x: 0, y: 0, scale: 1, opacity: 1 },
      {
        x: () => getTarget().x,
        y: () => getTarget().y,
        scale: () => getTarget().scale,
        opacity: 0,
        duration: 1,
      },
      0,
    ).fromTo(
      thirdSun,
      {
        x: () => -getTarget().x,
        y: () => -getTarget().y,
        scale: () => 1 / getTarget().scale,
        opacity: 0,
      },
      { x: 0, y: 0, scale: 1, opacity: 1, duration: 1 },
      0,
    );

    gsap.fromTo(
      cloud1Ref.current,
      { x: px(-200) },
      {
        x: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='orange']",
          start: "top center",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );
    gsap.fromTo(
      cloud2Ref.current,
      { x: px(200) },
      {
        x: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='orange']",
          start: "top center",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );
    gsap.fromTo(
      forestRef.current,
      { y: px(-120) },
      {
        y: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='orange']",
          start: "top 60%",
          end: "top 30%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );

    gsap.fromTo(
      forestRef.current,
      { y: 0 },
      {
        y: px(200),
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='green']",
          start: "top bottom",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );

    gsap.fromTo(
      thirdSunRef.current,
      { y: 0 },
      {
        y: px(360),
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='green']",
          start: "top 90%",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );

    gsap.fromTo(
      mountainRef.current,
      { y: 0 },
      {
        y: px(280),
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='green']",
          start: "top bottom",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
          // markers: true,
        },
      }
    );

    gsap.fromTo(
      ground2Ref.current,
      { y: 0 },
      {
        y: px(120),
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='green']",
          start: "top bottom",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
          // markers: true,
        },
      }
    );

    gsap
      .timeline({
        scrollTrigger: {
          trigger: "[data-bg-section='orange']",
          start: "bottom bottom",
          endTrigger: "[data-bg-section='green']",
          end: "bottom bottom",
          pin: boyRef.current,
          pinSpacing: false,
          scrub: 1,
          // markers: true,
          invalidateOnRefresh: true,
        },
      })
      .to(boyRef.current, {
        x: px(500),
        ease: "none",
      });

    return () => {
      [sun, thirdSun].forEach((img) => {
        img.removeEventListener("load", scheduleScrollTriggerRefresh);
      });
    };
  });

  return (
    <ParallaxProvider>
      {/* 1440x1024 design canvas. [container-type:inline-size] lets the text use cqw units. */}
      <div
        data-bg-section="orange"
        className="relative aspect-[1440/1024] w-full overflow-hidden [container-type:inline-size]"
      >
        <img className="w-full absolute z-6 bottom-0" src="/third-section-ground.svg" alt="" />
        <img ref={ground2Ref} className="w-full absolute z-5 bottom-0" src="/third-section-ground-2.svg" alt="" />
        <img ref={forestRef} className="w-full absolute z-4 scale-105 -bottom-[19.51%] -right-[2.8%]" src="/third-section-forest.webp" alt="" />
        <img ref={mountainRef} className="w-full absolute z-3 bottom-0" src="/third-section-mountain.webp" alt="" />
        <img ref={thirdSunRef} className="w-[38.26%] z-2 left-[33.3%] bottom-[2.89%] absolute" src="/third-section-sun.svg" alt="" />
        <img ref={cloud1Ref} className="left-[19.4%] bottom-[42.98%] w-[26.81%] absolute" src="/third-section-cloud-1.svg" alt="" />
        <img ref={cloud2Ref} className="right-[16.7%] bottom-[31.29%] w-[38.68%] absolute" src="/third-section-cloud-2.svg" alt="" />
        <img className="right-[8.3%] bottom-[46.85%] w-[58.19%] absolute" src="/third-section-cloud-3.svg" alt="" />
        <img className="-right-[5.6%] z-7 -bottom-[31.29%] absolute w-full scale-12" src="/third-section-camper.svg" alt="" />
        <img ref={boyRef} className="right-[11.1%] z-20 -bottom-[2.72%] w-[13.68%] absolute" src="/third-section-boy.svg" alt="" />

        {/*
          Text: the old scale-75 is baked into the sizes (cqw = 1% of section width).
          scale-75 shrank around the centre, so left/top/width are the *visual* box,
          estimated from a 1240px-wide unscaled box. Tweak left/top to taste.
        */}
        <div className="flex flex-row z-10 text-white absolute top-[16.6%] left-[24.65%] w-[54.9%] gap-[0.88cqw] justify-start items-start">
          <h1 className="font-triplex max-w-[25.5cqw] leading-[4.43cqw] text-[3.05cqw] font-bold">
            Learning <span className="text-[6.33cqw]">JOURNEY</span>
          </h1>
          <div className="flex flex-col font-formata gap-[0.71cqw]">
            <p className="font-bold text-[1.77cqw]">“Real Life Experience”</p>
            <p className="text-[1.33cqw] max-w-[39.67cqw]">
              Kami tidak sekadar mengenalkan angka dan huruf, tapi juga nilai dan makna. Di Sekolah Alam Indonesia, kami menyiapkan anak-anak menjadi{" "}
              <span className="font-bold">pemimpin masa depan yang peduli, tangguh, dan siap menghadapi dunia.</span>
            </p>
            <CustomButton href="/belief-&-thinking/school-curriculum" className="w-fit" color="var(--color-custom-biru-SAI-500)">
              Selengkapnya
            </CustomButton>
          </div>
        </div>
      </div>
    </ParallaxProvider>
  )
}
