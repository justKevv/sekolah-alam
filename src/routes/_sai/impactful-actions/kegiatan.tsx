import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import KegiatanContent, {
	type KegiatanContentData,
} from "#/components/sai/KegiatanContent";
import Navbar from "#/components/sai/Navbar";
import PageHeader from "#/components/sai/PageHeader";
import { sanityClient } from "#/lib/sanity/client";
import { type Locale, localeParams } from "#/lib/sanity/localization";
import { kegiatanQuery } from "#/lib/sanity/queries";
import * as m from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

const getKegiatan = createServerFn({ method: "GET" })
	.validator((data: { locale: Locale }) => data)
	.handler(({ data }) =>
		sanityClient.fetch<KegiatanContentData | null>(
			kegiatanQuery,
			localeParams(data.locale),
		),
	);

export const Route = createFileRoute("/_sai/impactful-actions/kegiatan")({
	head: () => ({
		meta: [{ title: `${m.nav_kegiatan()} | Sekolah Alam Indonesia` }],
	}),
	loader: () => getKegiatan({ data: { locale: getLocale() } }),
	component: KegiatanPage,
});

function KegiatanPage() {
	const content = Route.useLoaderData();

	return (
		<div className="w-full min-h-screen flex flex-col">
			<Navbar />

			<PageHeader
				title={m.nav_kegiatan()}
				backgroundColor="bg-custom-biru-SAI-700"
				decorationColor="custom-biru-SAI-600"
			/>

			<KegiatanContent content={content} />
		</div>
	);
}
