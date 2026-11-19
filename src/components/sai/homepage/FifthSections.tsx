import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { FifthCarousel } from "#/components/sai/homepage/FifthCarousel";
import { useMotionSafeGSAP } from "#/hooks/useMotionSafeGSAP";

gsap.registerPlugin(ScrollTrigger);

export function FifthSections() {
  const fifthSectionsRef = useRef(null);

  useMotionSafeGSAP(() => {
    ScrollTrigger.create({
      trigger: fifthSectionsRef.current,
      start: "top top",
      endTrigger: "[data-bg-section='ocean']",
      end: "top top",
      pin: fifthSectionsRef.current,
      pinSpacing: false,
      invalidateOnRefresh: true,
    });
  });

  return (
    <div ref={fifthSectionsRef} data-bg-section="brown" className="relative z-10 aspect-[1440/1024] w-full overflow-visible @container">
      <img className="absolute w-full object-cover scale-115 top-[10.9%]" src="/fifth-section-ground.svg" alt="" />
      <img className="absolute w-full top-0" src="/fifth-section-green.svg" alt="" />
      <img className="absolute top-[11.72%] right-[5.56%] w-[13.06%]" src="/fifth-section-worm.svg" alt="" />
      <img className="absolute top-[11.72%] left-[36.11%] w-[12.71%]" src="/fifth-section-worm-2.svg" alt="" />
      <div className="absolute top-[22%] flex flex-col left-[9.72%] gap-[1.4cqw]">
        <div className="flex flex-row gap-[3cqw]">
          <img
            src="/fifth-section-logo.png"
            width={176}
            height={176}
            className="h-auto w-[12.22cqw] shrink-0 object-contain"
            alt=""
          />
      
          <h1 className="leading-none w-fit font-triplex text-white font-bold text-[4cqw]">
            SAI <br /><span className="text-[9cqw]">IN</span><br /> NUMBERS
          </h1>
        </div>
      
        <p className="font-formata text-white text-[1.5cqw] max-w-[31cqw]">
          Sekolah Alam Indonesia dalam angka adalah jejak nyata generasi yang
          menuliskan kepeduliannya lewat aksi menjaga alam hari ini demi masa depan,
          menumbuhkan kesadaran, dan merawat semesta sebagai warisan berharga bagi
          peradaban yang mulia.
        </p>
      </div>
      <FifthCarousel
        groups={[
          {
            items: [
              { src: "/fifth-carousel/carousel-lagu.svg", width: 315, height: 327, className: "absolute top-0 right-[28%] w-[21.88%]" },
              { src: "/fifth-carousel/carousel-pantai.svg", width: 326, height: 291, className: "absolute top-[27.34%] right-[33.33%] w-[22.64%]" },
              { src: "/fifth-carousel/carousel-desa.svg", width: 319, height: 283, className: "absolute top-[27.34%] right-[14.5%] w-[22.15%]" },
            ],
          },
          {
            items: [
              { src: "/fifth-carousel/carousel-penelitian.svg", width: 389, height: 281, className: "absolute top-[2.78%] right-[32%] w-[27.01%]" },
              { src: "/fifth-carousel/carousel-minyak.svg", width: 400, height: 327, className: "absolute top-[15.62%] right-[6.94%] w-[27.77%]" },
              { src: "/fifth-carousel/carousel-bibit.svg", width: 376, height: 300, className: "absolute top-[27.34%] right-[33%] w-[26.11%]" },
            ],
          },
          {
            items: [
              { src: "/fifth-carousel/carousel-lahan.svg", width: 285, height: 306, className: "absolute top-0 right-[29%] w-[19.79%]" },
              { src: "/fifth-carousel/carousel-plastik.svg", width: 341, height: 291, className: "absolute top-[6.16%] right-[8.20%] w-[23.68%]" },
              { src: "/fifth-carousel/carousel-coral.svg", width: 418, height: 300, className: "absolute top-[25%] right-[29%] w-[29.02%]" },
              { src: "/fifth-carousel/carousel-tukik.svg", width: 403, height: 300, className: "absolute top-[30%] right-[4.16%] w-[27.98%]" },
            ],
          },
        ]}
      />
    </div>
  );
}
