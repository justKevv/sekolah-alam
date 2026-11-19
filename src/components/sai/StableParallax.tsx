import { type PropsWithChildren, useEffect, useState } from "react";
import { useParallax } from "react-scroll-parallax";
import { usePrefersReducedMotion } from "#/hooks/usePrefersReducedMotion";

type StableParallaxProps = PropsWithChildren<{
	speed: number;
	className?: string;
}>;

export default function StableParallax({
	children,
	speed,
	className,
}: StableParallaxProps) {
	const prefersReducedMotion = usePrefersReducedMotion();
	const { ref, element } = useParallax<HTMLDivElement>({
		speed: prefersReducedMotion ? 0 : speed,
	});
	const [ready, setReady] = useState(false);

	useEffect(() => {
		if (!element) return;

		const frame = window.requestAnimationFrame(() => setReady(true));
		return () => window.cancelAnimationFrame(frame);
	}, [element]);

	return (
		<div
			ref={ref}
			className={className}
			style={{
				visibility: ready ? "visible" : "hidden",
				opacity: ready ? 1 : 0,
				transition: "opacity 120ms ease-out",
			}}
		>
			{children}
		</div>
	);
}
