import { createFileRoute, Outlet, useMatches } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import Footer from "#/components/sai/Footer";
import WhatsAppButton from "#/components/sai/WhatsAppButton";
import { sanityClient } from "#/lib/sanity/client";
import {
	SOCIAL_SETTINGS_QUERY,
	type SocialSettings,
} from "#/lib/sanity/socialSettings";

const getSocialSettings = createServerFn({ method: "GET" }).handler(
	async () => {
		const settings = await sanityClient.fetch<SocialSettings | null>(
			SOCIAL_SETTINGS_QUERY,
		);

		return {
			address: settings?.address ?? "",
			email: settings?.email ?? "",
			phone: settings?.phone ?? "",
			emailUrl: settings?.emailUrl ?? "/",
			phoneUrl: settings?.phoneUrl ?? "/",
			whatsAppUrl: settings?.whatsAppUrl ?? "/",
			facebookUrl: settings?.facebookUrl ?? "/",
			youtubeUrl: settings?.youtubeUrl ?? "/",
			instagramUrl: settings?.instagramUrl ?? "/",
		};
	},
);

declare module "@tanstack/react-router" {
	interface StaticDataRouteOption {
		hideFooter?: boolean;
	}
}

export const Route = createFileRoute("/_sai")({
	loader: () => getSocialSettings(),
	component: SaiLayout,
});

function SaiLayout() {
	const socialSettings = Route.useLoaderData();
	const hideFooter = useMatches({
		select: (matches) => matches.some((match) => match.staticData.hideFooter),
	});

	return (
		<div className="isolate flex min-h-screen w-full flex-col  bg-white font-[Arial,Helvetica,sans-serif] text-neutral-900">
			<Outlet />
			{!hideFooter && <Footer settings={socialSettings} />}
			<WhatsAppButton settings={socialSettings} />
		</div>
	);
}
