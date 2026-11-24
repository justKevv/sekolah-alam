import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import Navbar from "#/components/sai/Navbar";
import PageHeader from "#/components/sai/PageHeader";
import ProgramContent, {
	type ProgramPost,
} from "#/components/sai/ProgramContent";
import { sanityClient } from "#/lib/sanity/client";
import type { Locale } from "#/lib/sanity/localization";
import {
	translatedDocumentListParams,
	translatedDocumentListQuery,
} from "#/lib/sanity/queries";
import { getLocale } from "#/paraglide/runtime";

const getPrograms = createServerFn({ method: "GET" })
	.validator((data: { locale: Locale }) => data)
	.handler(({ data }) =>
		sanityClient.fetch<ProgramPost[]>(
			translatedDocumentListQuery("program"),
			translatedDocumentListParams("program", data.locale),
		),
	);

export const Route = createFileRoute("/_sai/impactful-actions/program")({
	head: () => ({
		meta: [{ title: "Program | Sekolah Alam Indonesia" }],
	}),
	loader: () => getPrograms({ data: { locale: getLocale() } }),
	component: ProgramPage,
});

function ProgramPage() {
	const posts = Route.useLoaderData();

	return (
		<div className="w-full min-h-screen flex flex-col">
			<Navbar
				color="bg-custom-navbar-white"
				opacity={40}
				activeTextColor="text-custom-navbar-text-grey"
				svgStrokeColor="#5B5B5B"
			/>

			<PageHeader
				title="Program"
				backgroundColor="bg-custom-biru-SAI-500"
				decorationColor="custom-biru-SAI-400"
			/>

			<ProgramContent posts={posts ?? []} />
		</div>
	);
}
