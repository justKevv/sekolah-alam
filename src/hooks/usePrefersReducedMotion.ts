import { useEffect, useState } from "react";

export function usePrefersReducedMotion() {
  // Start in the safe state during SSR and until the client preference is read.
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(preference.matches);

    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return prefersReducedMotion;
}
