import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import KegiatanContent, {
	type KegiatanContentData,
} from "#/components/sai/KegiatanContent";
import Navbar from "#/components/sai/Navbar";
import PageHeader from "#/components/sai/PageHeader";
import { sanityClient } from "#/lib/sanity/client";
import * as m from "#/paraglide/messages";

const getKegiatan = createServerFn({ method: "GET" }).handler(() =>
	sanityClient.fetch<KegiatanContentData | null>(KEGIATAN_QUERY),
);

export const Route = createFileRoute("/_sai/impactful-actions/kegiatan")({
	head: () => ({
		meta: [{ title: `${m.nav_kegiatan()} | Sekolah Alam Indonesia` }],
	}),
	loader: () => getKegiatan(),
	component: KegiatanPage,
});

const KEGIATAN_QUERY = `*[_type == "kegiatan"][0]{
  "yangAkanDatang": yangAkanDatang{
    "images": images[]{
      "url": asset->url,
      alt
    }
  },
  "kegiatanTerlaksana": kegiatanTerlaksana[]{
    _key,
    dateAdded,
    title,
    description,
    "images": images[]{
      "url": asset->url,
      alt
    }
  }
}`;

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
