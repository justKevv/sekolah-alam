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
import { guruYangMenginspirasiQuery } from "#/lib/sanity/queries";
import * as m from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

const getGuruContent = createServerFn({ method: "GET" })
	.validator((data: { locale: Locale }) => data)
	.handler(({ data }) =>
		sanityClient.fetch<GuruContent | null>(
			guruYangMenginspirasiQuery,
			localeParams(data.locale),
		),
	);

export const Route = createFileRoute("/_sai/lets-jump/guru-yang-menginspirasi")(
	{
		head: () => ({
			meta: [
				{
					title: `${m.nav_guru_menginspirasi()} | Sekolah Alam Indonesia`,
				},
			],
		}),
		loader: () => getGuruContent({ data: { locale: getLocale() } }),
		component: GuruYangMenginspirasiPage,
	},
);

type PortableTextValue = NonNullable<
	ComponentProps<typeof PortableText>["value"]
>;

type GuruContent = {
	description?: PortableTextValue;
	gallery?: GalleryImage[];
};

function GuruYangMenginspirasiPage() {
	const content = Route.useLoaderData();

	const description = content?.description ?? "";
	const gallery = content?.gallery ?? [];
	return (
		<div className="w-full min-h-screen flex flex-col">
			<Navbar />

			<PageHeader
				title={m.nav_guru_menginspirasi()}
				backgroundColor="bg-custom-purple-2"
				decorationColor="custom-purple-3"
			/>

			<div className="w-full flex justify-center px-4 sm:px-6 md:px-12 lg:px-20">
				<div className="w-full max-w-360 px-4 sm:px-6 md:px-8 lg:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20 flex flex-col justify-start items-start gap-4 sm:gap-5 md:gap-6">
					{description && (
						<div className="w-full text-neutral-600 text-base sm:text-lg font-normal font-formata leading-7">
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
