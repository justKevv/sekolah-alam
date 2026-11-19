import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

type Setup = () => undefined | (() => void);
type Config = Parameters<typeof useGSAP>[1];

/** Creates GSAP animations only when the user has not requested reduced motion. */
export function useMotionSafeGSAP(setup: Setup, config?: Config) {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", setup);
    return () => media.revert();
  }, config);
}
