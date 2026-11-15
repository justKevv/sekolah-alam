import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import JourneyCardsCompleted from "#/components/sai/homepage/JourneyCardsCompleted";

gsap.registerPlugin(ScrollTrigger);

/**
 * Layout model: the green section is a 1440x1024 canvas (aspect-[1440/1024]).
 * Positions are % of the canvas, image widths are natural width / 1440,
 * GSAP offsets use px(n) (n design pixels scaled to the current width).
 */
const DESIGN_WIDTH = 1440;
const px = (n: number) => () => (window.innerWidth * n) / DESIGN_WIDTH;

export default function FourthSections() {
  const leafRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      leafRef.current,
      { y: px(300) },
      {
        y: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='green']",
          start: "top 120%",
          end: "top 30%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );
  });

  return (
    <div
      data-bg-section="green"
      className="relative aspect-[1440/1024] w-full overflow-visible @container"
    >
      <img src="/fourth-section-bg.svg" alt="" className="w-full absolute bottom-0" />
      <img src="/fourth-section-green.svg" alt="" className="absolute z-3 top-0 right-0 w-[44.31%]" />
      <img ref={leafRef} src="/fourth-section-leaf.svg" alt="" className="absolute z-10 -top-[15.63%] left-[19.44%] w-[42.85%]" />
      <img src="/fourth-section-grass-1.svg" alt="" className="absolute top-[19.53%] -right-[13.89%] w-[27.01%]" />
      <img src="/fourth-section-grass-2.svg" alt="" className="absolute bottom-0 z-2 -left-[27.78%] w-[60.76%]" />

      {/* Box was max-w-5xl (1024px) centred = 71.11% wide, starting at 14.44%. */}
      <div className="absolute left-[14.44%] top-1/2 z-5 flex h-fit w-[71.11%] -translate-y-1/2 flex-col items-center justify-center gap-[1.11cqw] text-white">
        <h1 className="text-center font-formata text-[1.32cqw]">
          Perjalanan pendidikan dirangkai secara utuh dan bermakna. Setiap
          jenjang pendidikan Sekolah Alam Indonesia adalah proses
          menumbuhkan generasi berkarakter, berdaya, dan siap menorehkan
          jejak bagi dunia. Mempersiapkan anak bukan hanya untuk hari ini,
          melainkan untuk masa depan yang penuh tantangan.
        </h1>
        <JourneyCardsCompleted />
      </div>
    </div>
  );
}
