import { PortableText } from "@portabletext/react";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import type { ComponentProps } from "react";
import ContentDetailLayout from "#/components/sai/ContentDetailLayout";
import MediaEmbed from "#/components/sai/MediaEmbed";
import Navbar from "#/components/sai/Navbar";
import NotFoundMessage from "#/components/sai/NotFoundMessage";
import { formatDateTime } from "#/lib/format";
import { sanityClient } from "#/lib/sanity/client";
import type { Locale } from "#/lib/sanity/localization";
import {
	translatedDocumentByIdParams,
	translatedDocumentByIdQuery,
	translatedDocumentBySlugParams,
	translatedDocumentBySlugQuery,
} from "#/lib/sanity/queries";
import * as m from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

type PortableTextValue = NonNullable<
	ComponentProps<typeof PortableText>["value"]
>;

type KaryaPost = {
	_id?: string;
	slug?: string;
	title?: string;
	dateAdded?: string;
	description?: PortableTextValue;
	imageUrl?: string;
	image?: { alt?: string };
	karyas?: Array<{
		_key: string;
		title?: string;
		link?: string;
	}>;
};

const FALLBACK_IMAGE = "/empty-image.png";

const getKaryaDetail = createServerFn({ method: "GET" })
	.validator((data: { slug: string; locale: Locale }) => data)
	.handler(async ({ data }) => {
		const locale = data.locale;
		const post = await sanityClient.fetch<KaryaPost | null>(
			translatedDocumentBySlugQuery("karya"),
			translatedDocumentBySlugParams("karya", locale, data.slug),
		);

		if (post) return { post, isLegacy: false };

		const legacyPost = await sanityClient.fetch<KaryaPost | null>(
			translatedDocumentByIdQuery("karya"),
			translatedDocumentByIdParams("karya", locale, data.slug),
		);

		return { post: legacyPost, isLegacy: Boolean(legacyPost) };
	});

export const Route = createFileRoute("/_sai/impactful-actions/karya/$slug")({
	loader: async ({ params }) => {
		const result = await getKaryaDetail({
			data: { slug: params.slug, locale: getLocale() },
		});

		if (!result.post) {
			throw notFound();
		}

		if (result.isLegacy && result.post.slug) {
			throw redirect({
				to: "/impactful-actions/karya/$slug",
				params: { slug: result.post.slug },
				replace: true,
			});
		}

		return result.post;
	},
	head: ({ loaderData }) => ({
		meta: [
			{
				title: `${loaderData?.title ?? m.nav_karya()} | Sekolah Alam Indonesia`,
			},
		],
	}),
	notFoundComponent: () => (
		<NotFoundMessage
			message={m.karya_not_found()}
			backHref="/impactful-actions/karya"
			backLabel={m.karya_back_to_list()}
		/>
	),
	component: KaryaDetailPage,
});

function KaryaDetailPage() {
	const post = Route.useLoaderData();
	const title = post.title || m.karya_untitled();
	const description = post.description;

	return (
		<div className="w-full min-h-screen flex flex-col">
			<Navbar />

			<ContentDetailLayout
				title={title}
				date={formatDateTime(post.dateAdded)}
				backLabel={m.karya_back_to_list()}
			>
				<div className="w-full flex flex-col gap-12">
					<div className="flex flex-row gap-6">
						<img
							width={1600}
							height={1200}
							src={post.imageUrl || FALLBACK_IMAGE}
							alt={post.image?.alt || title}
							className="w-auto max-w-full h-auto max-h-[456px] object-contain rounded-lg"
						/>
						{description && (
							<div className="w-full text-neutral-600 text-sm sm:text-base md:text-md font-normal font-formata leading-relaxed">
								<PortableText
									value={description}
									components={{
										block: {
											normal: ({ children }) => (
												<p className="mb-6 last:mb-0">{children}</p>
											),
										},
									}}
								/>
							</div>
						)}
					</div>

					{post.karyas && post.karyas.length > 0 && (
						<div className="w-full flex flex-col gap-4 text-neutral-700 font-formata">
							{post.karyas.map((karya, index) => (
								<div key={karya._key} className="flex flex-col gap-2">
									{karya.title && (
										<p className="text-base sm:text-lg font-medium">
											{index + 1}. {karya.title}
										</p>
									)}
									{karya.link && <MediaEmbed link={karya.link} />}
								</div>
							))}
						</div>
					)}
				</div>
			</ContentDetailLayout>
		</div>
	);
}
