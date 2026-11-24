import { PortableText } from "@portabletext/react";
import type { SanityImageObject } from "@sanity/image-url";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import type { ComponentProps } from "react";
import GalleryCarousel, {
	type GalleryImage,
} from "#/components/sai/GalleryCarousel";
import Navbar from "#/components/sai/Navbar";
import PageHeader from "#/components/sai/PageHeader";
import { sanityClient, urlFor } from "#/lib/sanity/client";
import { type Locale, localeParams } from "#/lib/sanity/localization";
import { sahabatSaiQuery } from "#/lib/sanity/queries";
import * as m from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

const getSahabatSai = createServerFn({ method: "GET" })
	.validator((data: { locale: Locale }) => data)
	.handler(({ data }) =>
		sanityClient.fetch<SahabatSaiContent | null>(
			sahabatSaiQuery,
			localeParams(data.locale),
		),
	);

export const Route = createFileRoute("/_sai/collaborations/sahabat-sai")({
	head: () => ({
		meta: [{ title: `${m.sahabat_sai_title()} | Sekolah Alam Indonesia` }],
	}),
	loader: () => getSahabatSai({ data: { locale: getLocale() } }),
	component: SahabatSaiPage,
});

type PortableTextValue = NonNullable<
	ComponentProps<typeof PortableText>["value"]
>;

type Partner = {
	_key: string;
	image?: {
		url?: string;
		alt?: string;
	};
};
type SahabatGalleryItem = {
	_key: string;
	alt?: string;
	image?: SanityImageObject & { alt?: string };
};

type SahabatSaiContent = {
	description?: PortableTextValue;
	gallery?: SahabatGalleryItem[];
	partners?: Partner[];
};

function SahabatSaiPage() {
	const content = Route.useLoaderData();

	const description = content?.description;
	const gallery: GalleryImage[] = (content?.gallery ?? []).flatMap((item) => {
		if (!item.image?.asset) return [];

		return [
			{
				url: urlFor(item.image)
					.width(972)
					.height(644)
					.fit("crop")
					.auto("format")
					.url(),
				alt: item.alt || item.image.alt,
			},
		];
	});
	const partners =
		content?.partners?.filter((partner) => partner.image?.url) ?? [];

	return (
		<div className="w-full min-h-screen flex flex-col">
			<Navbar />

			<PageHeader
				title={m.sahabat_sai_title()}
				backgroundColor="bg-custom-merah-SAI-5"
				decorationColor="custom-merah-SAI-4"
			/>

			<div className="w-full flex justify-center items-start px-4 sm:px-6 md:px-8 lg:px-20">
				<div className="w-full max-w-360 px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20 flex flex-col justify-start items-start gap-4 sm:gap-5 md:gap-6">
					{description && (
						<div className="w-full text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-relaxed">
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

					{gallery.length > 0 && <GalleryCarousel images={gallery} />}

					{partners.length > 0 && (
						<div className="w-full pt-4 sm:pt-6 md:pt-8 pb-8 sm:pb-12 md:pb-16 flex flex-col justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-16">
							<div className="w-full text-neutral-600 text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium font-formata leading-7 sm:leading-8 text-start">
								{m.collaboration_partners()}
							</div>
							<div className="w-full flex flex-col sm:flex-row justify-center items-center flex-wrap gap-4 sm:gap-6 md:gap-8">
								{partners.map((partner, index) => (
									<img
										key={partner._key}
										width={400}
										height={140}
										className="w-40 sm:w-48 md:w-64 lg:w-80 h-auto object-contain"
										src={partner.image?.url}
										alt={partner.image?.alt || `Partner ${index + 1}`}
									/>
								))}
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
