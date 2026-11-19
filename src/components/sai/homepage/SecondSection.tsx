import { useRef } from "react";
import { gsap } from "gsap";
import CustomButton from "#/components/sai/CustomButton";
import { ParallaxProvider } from "react-scroll-parallax";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StableParallax from "#/components/sai/StableParallax";
import { useMotionSafeGSAP } from "#/hooks/useMotionSafeGSAP";

gsap.registerPlugin(ScrollTrigger);

/**
 * Layout model: the blue section is a 1440x1024 canvas (aspect-[1440/1024]).
 * - Every position is a % of that canvas (x/left/right: px/1440, y/top/bottom: px/1024).
 * - Every image width is its natural width / 1440, so the scene scales as one picture.
 * - GSAP offsets use px(n): n design pixels, scaled to the current width.
 */
const DESIGN_WIDTH = 1440;
const px = (n: number) => () => (window.innerWidth * n) / DESIGN_WIDTH;

export function SecondSection() {
  const islandRef = useRef(null);
  const branchRef = useRef(null);
  const cloud7Ref = useRef(null);
  const cloud8Ref = useRef(null);
  const cloud9Ref = useRef(null);
  const cloud6Ref = useRef(null);

  const transitionCloud1Ref = useRef(null);
  const transitionCloud2Ref = useRef(null);

  const cloudStickRef = useRef(null);

  useMotionSafeGSAP(() => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "[data-bg-section='blue']",
          start: "top top",
          endTrigger: "[data-bg-section='orange']",
          end: "top top",
          pin: cloudStickRef.current,
          pinSpacing: false,
          scrub: 1,
        },
      })
      .to(".cloud-stick", {
        opacity: 0.6,
        ease: "none",
      });

    gsap.fromTo(
      transitionCloud1Ref.current,
      { x: 0, y: 0, scale: 1 },
      {
        x: px(-50),
        y: px(-800),
        scale: 2,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='light-blue']",
          start: "top 80%",
          end: "top 20%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );
    gsap.fromTo(
      transitionCloud2Ref.current,
      { x: 0, y: 0, scale: 1 },
      {
        x: px(50),
        y: px(-800),
        scale: 1.3,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='light-blue']",
          start: "top 75%",
          end: "top 20%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );

    gsap.fromTo(
      branchRef.current,
      { y: px(-700), scale: 1.2 },
      {
        y: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='blue']",
          start: "top 110%",
          end: "top center",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );

    gsap.fromTo(
      branchRef.current,
      { y: 0, scale: 1 },
      {
        y: px(700),
        scale: 1.7,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: "[data-bg-section='orange']",
          start: "top 95%",
          end: "top 40%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );
    gsap.fromTo(
      cloud7Ref.current,
      { x: px(300), y: px(-700), scale: 1.7 },
      {
        x: 0,
        y: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='blue']",
          start: "top 105%",
          end: "top center",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );

    gsap.fromTo(
      cloud7Ref.current,
      { y: 0, scale: 1 },
      {
        y: 0,
        scale: 1.7,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: "[data-bg-section='orange']",
          start: "top 110%",
          end: "top center",
          scrub: 1,
        },
      }
    );
    gsap.fromTo(
      cloud8Ref.current,
      { x: px(-70), scale: 1.2 },
      {
        x: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='blue']",
          start: "top 40%",
          end: "top 20%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );
    gsap.fromTo(
      cloud8Ref.current,
      { x: 0, y: 0, scale: 1 },
      {
        x: px(-400),
        y: px(-300),
        scale: 1.3,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: "[data-bg-section='orange']",
          start: "top 70%",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );
    gsap.fromTo(
      islandRef.current,
      { y: px(-780), scale: 1.7 },
      {
        y: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='blue']",
          start: "top 95%",
          end: "top center",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );
    gsap.fromTo(
      cloud9Ref.current,
      { x: 0, y: 0, scale: 1 },
      {
        x: px(500),
        y: px(-600),
        scale: 2,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='orange']",
          start: "top 70%",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );
    gsap.fromTo(
      cloud6Ref.current,
      { x: 0, scale: 1 },
      {
        x: px(50),
        scale: 2,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='orange']",
          start: "top 80%",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );
  });

  return (
    <>
      <ParallaxProvider>
        {/* 1440x200 design strip */}
        <div data-bg-section="light-blue" className="relative aspect-1440/200 overflow-visible w-full">
          <img ref={transitionCloud1Ref} className="bottom-[80%] z-7 right-0 absolute w-[37.57%]" src="/transition-cloud-1.svg" alt="" />
          <img ref={transitionCloud2Ref} className="bottom-[40%] z-7 left-[-13.89%] absolute w-[74.1%]" src="/transition-cloud-2.svg" alt="" fetchPriority="high" />
        </div>

        {/* 1440x1024 design canvas. [container-type:inline-size] lets the text use cqw units. */}
        <div
          data-bg-section="blue"
          className="relative aspect-1440/1024 w-full overflow-visible @container"
        >
          {/* Background anchored top-right */}
          <img src="/bg-sun.svg" alt="" className="absolute top-0 right-0 w-[33.06%]" />

          <div ref={cloudStickRef} className="absolute top-0 left-0 w-full h-full pointer-events-none z-[-1]">
            <img src="/second-section-cloud-1.svg" className="cloud-stick absolute top-[1.95%] right-0 w-[36.67%]" alt="" />
            <img src="/second-section-cloud-2.svg" className="cloud-stick absolute top-0 left-[1.67%] w-[29.1%]" alt="" />
            <img src="/second-section-cloud-3.svg" className="cloud-stick absolute top-[15.63%] -right-[8.33%] w-[30.83%]" alt="" />
            <img src="/second-section-cloud-4.svg" className="cloud-stick absolute top-[31.25%] -left-[8.33%] w-[37.64%]" alt="" />
          </div>

          <StableParallax speed={2} className="absolute top-[15.63%] z-5 left-[7.78%] w-[11.25%]">
            <img src="/second-section-bird.svg" alt="" width={162} height={91} className="w-full" />
          </StableParallax>

          <img
            ref={cloud7Ref}
            src="/second-section-cloud-7.svg"
            alt=""
            className="absolute top-[19.53%] z-4 left-[-20.83%] w-[43.89%]"
          />

          <img
            src="/second-section-cloud-7-little.svg"
            alt=""
            className="absolute top-[20.31%] left-[5.83%] w-[16.32%]"
          />

          <img
            ref={branchRef}
            src="/second-section-branch.webp"
            alt=""
            className="absolute top-[25.39%] z-10 right-0 w-[17.22%]"
          />

          <StableParallax speed={5} className="absolute bottom-0 right-0 w-[58.19%]">
            <img src="/second-section-cloud-5.svg" alt="" width={838} height={221} className="w-full" />
          </StableParallax>

          <StableParallax speed={3} className="absolute bottom-[17.58%] z-1 right-[19.44%] w-[8.19%]">
            <img src="/second-section-bird-2.svg" alt="" width={118} height={66} className="w-full" />
          </StableParallax>

          <img
            ref={cloud6Ref}
            src="/second-section-cloud-6.svg"
            alt=""
            className="absolute bottom-[15.63%] z-10 left-[27.78%] w-[21.32%]"
          />
          <StableParallax speed={10} className="absolute bottom-[9.77%] z-8 -left-[11.11%] w-[53.89%]">
            <img ref={islandRef} src="/second-section-island.webp" alt="" width={776} height={508} className="w-full" />
          </StableParallax>

          <img
            ref={cloud8Ref}
            src="/second-section-cloud-8.svg"
            alt=""
            className="absolute bottom-[13.67%] -right-[12.5%] w-[38.68%]"
          />

          <img
            src="/second-section-cloud-8-little.svg"
            alt=""
            className="absolute bottom-[35.16%] right-[11.11%] w-[1.67%]"
          />
          <StableParallax speed={10} className="absolute bottom-[37.89%] z-9 left-[2.22%] w-[37.85%]">
            <img src="/second-section-kids.webp" alt="" width={545} height={199} className="w-full" />
          </StableParallax>

          <img
            ref={cloud9Ref}
            src="/second-section-cloud-9.svg"
            alt=""
            className="absolute -bottom-[1.95%] z-10 -left-[23.61%] w-[60.28%]"
          />

          {/*
            Text: the old scale-75 is baked into the sizes, expressed in cqw (1cqw = 1% of the
            section width). Box was 896px * 0.75 = 672px = 46.67cqw. The old scale-75 shrank
            around the centre, so right/top are the *visual* position, tweak to taste.
          */}
          <StableParallax speed={3} className="absolute top-[28%] right-[9%] w-[39.67%]">
            <div className="flex flex-col gap-[0.71cqw] font-triplex text-white">
              <h1 className="text-[3.63cqw] leading-[1.2] font-bold">
                why <span className="text-[6.33cqw]">SAI?</span>
              </h1>
              <p className="font-formata text-[1.77cqw] font-bold">“It takes a village to raise a child”</p>
              <p className="font-formata text-[1.33cqw] max-w-[85.7%]">
                Kami percaya bahwa tumbuh kembang anak secara optimal hanya mungkin terjadi{" "}
                <span className="font-bold">
                  ketika ada ekosistem kebaikan yang dibangun dan dijaga bersama—oleh sekolah, rumah, dan komunitas.
                </span>
              </p>
              <CustomButton href="/about" className="w-fit" color="var(--color-custom-jingga-SAI-500)">
                Selengkapnya
              </CustomButton>
            </div>
          </StableParallax>

          {/* Animated from the homepage route (src/routes/_sai/index.tsx): travels to the third-section sun, then crossfades into it. */}
          <img
            id="sun"
            src="/sun.svg"
            alt=""
            className="absolute top-[15.63%] right-[15.28%] w-[11.46%]"
          />
        </div>
      </ParallaxProvider>
    </>
  )
}
