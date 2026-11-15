import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import Navbar from "#/components/sai/Navbar";
import PageHeader from "#/components/sai/PageHeader";
import ProgramContent, {
	type ProgramPost,
} from "#/components/sai/ProgramContent";
import { sanityClient } from "#/lib/sanity/client";

const getPrograms = createServerFn({ method: "GET" }).handler(() =>
	sanityClient.fetch<ProgramPost[]>(PROGRAMS_QUERY),
);

export const Route = createFileRoute("/_sai/impactful-actions/program")({
	head: () => ({
		meta: [{ title: "Program | Sekolah Alam Indonesia" }],
	}),
	loader: () => getPrograms(),
	component: ProgramPage,
});

const PROGRAMS_QUERY = `*[_type == "program"] | order(_createdAt asc){
  _id,
  name,
  title,
  description,
  "gallery": gallery[]{
    "url": image.asset->url,
    alt
  }
}`;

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
