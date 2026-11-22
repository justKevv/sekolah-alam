import { gsap } from "gsap";
import { useRef } from "react";
import CustomButton from "#/components/sai/CustomButton";
import { useMotionSafeGSAP } from "#/hooks/useMotionSafeGSAP";
import * as m from "#/paraglide/messages";

const DESIGN_WIDTH = 1440;
const px = (n: number) => () => (window.innerWidth * n) / DESIGN_WIDTH;

const CARD_COUNT = 5;
const CARD_WIDTH = 16.32;
const CARD_SPACING = 19;
const CARD_BASE = 11;
const CARD_LIFT = 1.1;
const CARD_TILT = 3.5;

const SAI_CARDS = Array.from({ length: CARD_COUNT }, (_, i) => {
  const offset = i - (CARD_COUNT - 1) / 2;
  return {
    left: 50 + offset * CARD_SPACING - CARD_WIDTH / 2,
    bottom: CARD_BASE + CARD_LIFT * offset * offset,
    rotate: -CARD_TILT * offset,
  };
});

export function SixthSection({ communityImages }: { communityImages: string[] }) {
  const wave1Ref = useRef(null);

  useMotionSafeGSAP(() => {
    gsap.fromTo(
      wave1Ref.current,
      {
        scale: 1,
        y: px(200),
        transformOrigin: "100% 100%",
      },
      {
        scale: 2.5,
        y: px(0),
        ease: "none",
        scrollTrigger: {
          trigger: "[data-bg-section='ocean']",
          start: "top bottom",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }
    );
  });

  return (
    <div data-bg-section="ocean" className="relative z-10 aspect-[1440/1024] w-full overflow-visible @container">
      <div className="absolute bottom-0 w-full">
        <img
          src="/sixth-section-bg.webp"
          width={1440}
          height={979}
          className="relative z-1 block w-full"
          alt=""
        />
        <div className="absolute top-[19.5%] left-0 z-4 flex w-full flex-col items-center justify-center gap-[2cqw] text-center text-white">
          <h1 className="max-w-[53.33cqw] leading-[6.94cqw] font-triplex text-[4.79cqw] font-bold">
            THE <span className="text-[9.93cqw]">COMMUNITY</span>
          </h1>
          <p className="font-formata text-[1.319cqw] max-w-[71.11cqw]">Ruang tumbuh bersama bagi anak, orang tua, guru, dan alam. Setiap langkah adalah kolaborasi, setiap kegiatan adalah pengalaman, dan setiap interaksi menumbuhkan kepedulian. Kami percaya pendidikan sejati lahir dari kebersamaan, dari tangan-tangan yang saling menguatkan, hingga terwujud generasi yang berkarakter, peduli, dan siap memberi arti.</p>
          <CustomButton
            text={m.selengkapnya()}
            className="z-4"
            color="var(--color-custom-purple)"
            href="/collaborations/lokus-sai"
          />
        </div>
      </div>
      <img src="/sixth-section-grass.svg" className="w-full z-3 absolute bottom-0" alt="" />
      <img src="/sixth-section-rope.svg" className="z-2 w-full select-none absolute bottom-[32%]" alt="" />
      <img ref={wave1Ref} src="/sixth-section-wave-1.webp" className="absolute bottom-0 z-0 w-full" alt="" />
      {SAI_CARDS.map((card, i) => (
        <div
          key={card.left}
          className="absolute z-3 w-[16.32%] h-[20.02%]"
          style={{ left: `${card.left}%`, bottom: `${card.bottom}%`, transform: `rotate(${card.rotate}deg)` }}
        >
          <div className="group absolute inset-0 p-[0.69cqw] rounded-[1.67cqw] bg-white border-[0.14cqw] border-transparent hover:bg-custom-biru-SAI-50 hover:border-custom-biru-SAI-500 transition-colors duration-300">
            <div className="size-full rounded-[1.67cqw] overflow-hidden">
              <img src={communityImages[i] ?? "/empty-image.png"} className="size-full object-cover transition-transform duration-300 group-hover:scale-110" alt="" />
            </div>
          </div>
          <img src="/sixth-section-pin-photo.svg" className="absolute left-1/2 -translate-x-1/2 top-[-8%] w-[8.51%] h-auto" alt="" />
        </div>
      ))}
    </div>
  );
}
