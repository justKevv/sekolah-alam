import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const DESIGN_WIDTH = 1440;
const px = (n: number) => () => (window.innerWidth * n) / DESIGN_WIDTH;
const START_DELAY = 0.5;
const HOLD_DELAY = 3.5;

export type CarouselItem = {
  src: string;
  className: string;
  width: number;
  height: number;
};
export type CarouselGroup = { items: CarouselItem[] };

type FifthCarouselProps = {
  groups: CarouselGroup[];
};

export function FifthCarousel({ groups }: FifthCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: reduce)", () => {
        groups.forEach((_, i) => {
          const items = gsap.utils.toArray<HTMLElement>(
            `[data-group="${i}"]`,
            containerRef.current,
          );
          // Keep one complete carousel state visible without moving content.
          gsap.set(items, { x: 0, autoAlpha: i === 0 ? 1 : 0 });
        });
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ repeat: -1, paused: true });
        tl.to({}, { duration: START_DELAY });

        groups.forEach((_, i) => {
          const items = gsap.utils.toArray<HTMLElement>(
            `[data-group="${i}"]`,
            containerRef.current,
          );

          const exit = {
            x: px(-900),
            stagger: 0.09,
            ease: "power2.inOut",
            duration: 1,
          };

          gsap.set(items, { x: px(900) });
          tl.fromTo(
            items,
            { x: px(900) },
            { x: 0, stagger: 0.09, ease: "power2.out", duration: 1.2 },
          );
          tl.to({}, { duration: HOLD_DELAY });
          tl.to(items, exit);
        });

        const trigger = ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom top",
          invalidateOnRefresh: true,
          onToggle: (self) => {
            if (self.isActive) tl.play();
            else tl.pause();
          },
        });

        if (trigger.isActive) tl.play();

        return () => {
          tl.kill();
          trigger.kill();
        };
      });

      return () => media.revert();
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="absolute top-[22.43%] right-[-4%] w-full h-full overflow-hidden [mask-image:linear-gradient(to_right,transparent_40%,black_44%)] [-webkit-mask-image:linear-gradient(to_right,transparent_40%,black_44%)]"
    >
      {groups.map((group, i) =>
        group.items.map((item) => (
          <div key={item.src} data-group={i} className={item.className}>
            <img
              className="block w-full h-auto"
              src={item.src}
              width={item.width}
              height={item.height}
              alt=""
            />
          </div>
        )),
      )}
    </div>
  );
}
