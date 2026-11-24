import { PortableText } from "@portabletext/react";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import type { ComponentProps } from "react";
import GalleryCarousel, {
	type GalleryImage,
} from "#/components/sai/GalleryCarousel";
import Navbar from "#/components/sai/Navbar";
import PageHeader from "#/components/sai/PageHeader";
import { sanityClient } from "#/lib/sanity/client";
import { type Locale, localeParams } from "#/lib/sanity/localization";
import { lokusSaiQuery } from "#/lib/sanity/queries";
import * as m from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

const getLokusSai = createServerFn({ method: "GET" })
	.validator((data: { locale: Locale }) => data)
	.handler(({ data }) =>
		sanityClient.fetch<LokusSaiContent | null>(
			lokusSaiQuery,
			localeParams(data.locale),
		),
	);

export const Route = createFileRoute("/_sai/collaborations/lokus-sai")({
	head: () => ({
		meta: [{ title: `${m.lokus_sai_title()} | Sekolah Alam Indonesia` }],
	}),
	loader: () => getLokusSai({ data: { locale: getLocale() } }),
	component: LokusSaiPage,
});

type PortableTextValue = NonNullable<
	ComponentProps<typeof PortableText>["value"]
>;

type LokusSaiContent = {
	description?: PortableTextValue;
	gallery?: GalleryImage[];
};

function LokusSaiPage() {
	const content = Route.useLoaderData();

	const description = content?.description;
	const gallery = content?.gallery?.filter((image) => image.url) ?? [];

	return (
		<div className="w-full min-h-screen flex flex-col">
			<Navbar />

			<PageHeader
				title={m.lokus_sai_title()}
				backgroundColor="bg-custom-merah-SAI-3"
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
				</div>
			</div>
		</div>
	);
}
