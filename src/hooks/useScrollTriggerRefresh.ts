import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

let refreshTimer = 0;
let refreshFrame = 0;

export function scheduleScrollTriggerRefresh() {
	window.clearTimeout(refreshTimer);
	window.cancelAnimationFrame(refreshFrame);
	refreshTimer = window.setTimeout(() => {
		refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
	}, 100);
}

export function useScrollTriggerRefresh() {
	useEffect(() => {
		let isMounted = true;

		document.addEventListener("load", scheduleScrollTriggerRefresh, true);
		void document.fonts.ready.then(() => {
			if (isMounted) scheduleScrollTriggerRefresh();
		});

		return () => {
			isMounted = false;
			document.removeEventListener("load", scheduleScrollTriggerRefresh, true);
		};
	}, []);
}
