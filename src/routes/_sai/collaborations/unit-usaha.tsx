import { PortableText } from "@portabletext/react";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import type { ComponentProps } from "react";
import Navbar from "#/components/sai/Navbar";
import PageHeader from "#/components/sai/PageHeader";
import { sanityClient } from "#/lib/sanity/client";
import { type Locale, localeParams } from "#/lib/sanity/localization";
import { unitUsahaQuery } from "#/lib/sanity/queries";
import * as m from "#/paraglide/messages";
import { getLocale } from "#/paraglide/runtime";

const getUnitUsaha = createServerFn({ method: "GET" })
	.validator((data: { locale: Locale }) => data)
	.handler(({ data }) =>
		sanityClient.fetch<UnitUsahaContent | null>(
			unitUsahaQuery,
			localeParams(data.locale),
		),
	);

export const Route = createFileRoute("/_sai/collaborations/unit-usaha")({
	head: () => ({
		meta: [{ title: `${m.nav_unit_usaha()} | Sekolah Alam Indonesia` }],
	}),
	loader: () => getUnitUsaha({ data: { locale: getLocale() } }),
	component: UnitUsahaPage,
});

type PortableTextValue = NonNullable<
	ComponentProps<typeof PortableText>["value"]
>;

type UnitUsaha = {
	_key: string;
	name?: string;
	image?: {
		url?: string;
		alt?: string;
	};
};

type UnitUsahaContent = {
	description?: PortableTextValue;
	units?: UnitUsaha[];
};

const FALLBACK_IMAGE = "/empty-image.png";

function UnitUsahaPage() {
	const content = Route.useLoaderData();

	const units = content?.units ?? [];

	return (
		<div className="w-full min-h-screen flex flex-col">
			<Navbar
				color="bg-custom-navbar-white"
				activeTextColor="text-custom-navbar-text-grey"
				svgStrokeColor="#5B5B5B"
			/>

			<PageHeader
				title={m.nav_unit_usaha()}
				textColor="text-[#04262A]"
				backgroundColor="bg-custom-pink-SAI-4"
				decorationColor="custom-pink-SAI-5"
			/>

			<div className="w-full flex justify-center px-4 sm:px-6 md:px-8 lg:px-20">
				<div className="w-full max-w-360 px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20 flex flex-col justify-start items-start gap-4 sm:gap-5 md:gap-6 overflow-hidden">
					{content?.description && (
						<div className="w-full text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-6 md:leading-7">
							<PortableText
								value={content.description}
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

					{units.length > 0 ? (
						<div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
							{units.map((unit) => (
								<div
									key={unit._key}
									className="px-2.5 pt-2.5 pb-4 bg-white rounded-xl sm:rounded-2xl outline outline-offset-1 outline-stone-300 flex flex-col justify-start items-start gap-1"
								>
									<img
										width={262}
										height={179}
										src={unit.image?.url || FALLBACK_IMAGE}
										alt={
											unit.image?.alt ||
											unit.name ||
											m.business_unit_image_alt()
										}
										className="self-stretch w-full h-32 sm:h-40 md:h-44 rounded-lg object-cover"
									/>
									{unit.name && (
										<div className="self-stretch p-2.5 flex flex-col justify-center items-start gap-2.5">
											<div className="self-stretch justify-start text-neutral-700 text-sm sm:text-base md:text-lg font-medium font-formata leading-5 sm:leading-6">
												{unit.name}
											</div>
										</div>
									)}
								</div>
							))}
						</div>
					) : (
						<div className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-6 py-10 text-center text-neutral-500 font-formata">
							{m.business_units_empty()}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
