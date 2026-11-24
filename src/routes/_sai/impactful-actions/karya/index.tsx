import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import Navbar from "#/components/sai/Navbar";
import PageHeader from "#/components/sai/PageHeader";
import SiteLink from "#/components/sai/SiteLink";
import { formatDateTime } from "#/lib/format";
import { sanityClient } from "#/lib/sanity/client";
import type { Locale } from "#/lib/sanity/localization";
import {
	translatedDocumentListParams,
	translatedDocumentListQuery,
} from "#/lib/sanity/queries";
import * as m from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

const getKarya = createServerFn({ method: "GET" })
	.validator((data: { locale: Locale }) => data)
	.handler(({ data }) =>
		sanityClient.fetch<KaryaPost[]>(
			translatedDocumentListQuery("karya"),
			translatedDocumentListParams("karya", data.locale),
		),
	);

export const Route = createFileRoute("/_sai/impactful-actions/karya/")({
	head: () => ({
		meta: [{ title: `${m.nav_karya()} | Sekolah Alam Indonesia` }],
	}),
	loader: () => getKarya({ data: { locale: getLocale() } }),
	component: KaryaPage,
});

type KaryaPost = {
	_id: string;
	slug?: string;
	title?: string;
	dateAdded?: string;
	imageUrl?: string;
	image?: { alt?: string };
	karyas?: Array<{
		title?: string;
		link?: string;
	}>;
};

const FALLBACK_IMAGE = "/empty-image.png";

function KaryaPage() {
	const posts = Route.useLoaderData();

	return (
		<div className="w-full min-h-fit flex flex-col">
			<Navbar />

			<PageHeader
				title={m.nav_karya()}
				textColor="text-custom-biru-SAI-950"
				backgroundColor="bg-custom-biru-SAI-300"
				decorationColor="custom-biru-SAI-400"
			/>

			<div className="w-full flex justify-center px-4 sm:px-6 md:px-8 lg:px-20">
				<div className="max-w-360 w-full mx-auto px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20 inline-flex flex-col justify-center items-start gap-4 sm:gap-5 md:gap-6">
					{posts.length > 0 ? (
						<div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
							{posts.map((post) => {
								const title = post.title || m.karya_untitled();
								const href = `/impactful-actions/karya/${post.slug || "untitled-karya"}`;

								return (
									<SiteLink
										key={post._id}
										href={href}
										className="w-full h-80 px-2.5 pt-2.5 pb-4 bg-white rounded-2xl outline-1 -outline-offset-1 outline-stone-300 hover:outline-custom-biru-SAI-400 transition-all inline-flex flex-col justify-start items-start gap-1"
									>
										<img
											width={262}
											height={179}
											src={post.imageUrl || FALLBACK_IMAGE}
											alt={post.image?.alt || title}
											className="w-full h-44 rounded-lg object-cover"
										/>
										<div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
											<div className="w-full text-neutral-700 text-base sm:text-lg font-medium font-formata leading-5 sm:leading-6 line-clamp-2">
												{title}
											</div>
											{post.dateAdded && (
												<div className="text-neutral-700 text-xs sm:text-sm font-normal font-formata leading-5">
													{formatDateTime(post.dateAdded)}
												</div>
											)}
										</div>
									</SiteLink>
								);
							})}
						</div>
					) : (
						<div className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-6 py-10 text-center text-neutral-500 font-formata">
							{m.karya_empty()}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
