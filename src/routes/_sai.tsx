import { createFileRoute, Outlet, useMatches } from "@tanstack/react-router";
import Footer from "#/components/sai/Footer";
import WhatsAppButton from "#/components/sai/WhatsAppButton";

declare module "@tanstack/react-router" {
	interface StaticDataRouteOption {
		hideFooter?: boolean;
	}
}

export const Route = createFileRoute("/_sai")({
	component: SaiLayout,
});

function SaiLayout() {
	const hideFooter = useMatches({
		select: (matches) => matches.some((match) => match.staticData.hideFooter),
	});

	return (
		<div className="isolate flex min-h-screen w-full flex-col  bg-white font-[Arial,Helvetica,sans-serif] text-neutral-900">
			<Outlet />
			{!hideFooter && <Footer />}
			<WhatsAppButton />
		</div>
	);
}
