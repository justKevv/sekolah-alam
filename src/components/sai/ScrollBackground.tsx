import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { scheduleScrollTriggerRefresh } from "#/hooks/useScrollTriggerRefresh";

gsap.registerPlugin(ScrollTrigger);

export type ScrollBackgroundSection = {
	/** CSS selector of the section element that drives this background */
	trigger: string;
	/** Any CSS background value: a color ("#2595FE") or a gradient ("linear-gradient(...)") */
	background: string;
	/** ScrollTrigger start, when the fade-in begins. Default: "top bottom" */
	start?: string;
	/** ScrollTrigger end, when the fade-in finishes. Default: "top top" */
	end?: string;
	/** Scrub smoothing, or true to follow the scrollbar exactly. Default: true */
	scrub?: boolean | number;
};

/**
 * Fixed background behind the page. The first section is the base layer.
 * Each following section fades in on top of the previous ones (opacity 0 -> 1)
 * as its trigger moves through its start/end range.
 */
export default function ScrollBackground({
	sections,
}: {
	sections: ScrollBackgroundSection[];
}) {
	const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

	useEffect(() => {
		// Keep the browser from restoring the previous scroll position on reload.
		// Use ScrollTrigger's API so its refreshes don't switch it back to "auto".
		ScrollTrigger.clearScrollMemory("manual");
		window.scrollTo(0, 0);

		const ctx = gsap.context(() => {
			sections.forEach((section, i) => {
				const layer = layerRefs.current[i];
				if (i === 0 || !layer) return;

				gsap.fromTo(
					layer,
					{ opacity: 0 },
					{
						opacity: 1,
						ease: "none",
						scrollTrigger: {
							trigger: section.trigger,
							start: section.start ?? "top bottom",
							end: section.end ?? "top top",
							scrub: section.scrub ?? true,
						},
					},
				);
			});
		});

		// Positions measured before images and the video load are stale on reload.
		// Positions go stale as images and the video change the page height after mount.
		const observer = new ResizeObserver(scheduleScrollTriggerRefresh);
		observer.observe(document.body);

		return () => {
			observer.disconnect();
			ctx.revert();
			ScrollTrigger.clearScrollMemory("auto");
		};
	}, [sections]);

	return (
		<div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
			{sections.map((section, i) => (
				<div
					key={`${section.trigger}-${i}`}
					ref={(el) => {
						layerRefs.current[i] = el;
					}}
					className="absolute inset-0"
					style={{ background: section.background, opacity: i === 0 ? 1 : 0 }}
				/>
			))}
		</div>
	);
}
