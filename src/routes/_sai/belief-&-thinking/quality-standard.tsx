import { createFileRoute } from "@tanstack/react-router";
import Navbar from "#/components/sai/Navbar";
import PageHeader from "#/components/sai/PageHeader";
import SiteLink from "#/components/sai/SiteLink";
import * as m from "#/paraglide/messages";

export const Route = createFileRoute(
	"/_sai/belief-&-thinking/quality-standard",
)({
	head: () => ({
		meta: [{ title: `${m.qs_page_title()} | Sekolah Alam Indonesia` }],
	}),
	component: QualityStandardPage,
});

const PAGE_TITLE = m.qs_page_title();

function QualityStandardPage() {
	return (
		<div className="w-full min-h-screen flex flex-col">
			<Navbar
				color="bg-custom-navbar-white"
				opacity={40}
				activeTextColor="text-custom-navbar-text-grey"
				svgStrokeColor="#5B5B5B"
			/>

			<PageHeader
				title={PAGE_TITLE}
				textColor="text-custom-hijau-SAI-800"
				backgroundColor="bg-custom-hijau-SAI-200"
				decorationColor="custom-hijau-SAI-400"
			/>

			<div className="w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-20 flex justify-center items-center gap-6 sm:gap-8 md:gap-14">
				<div className="max-w-360 px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20">
					<div className="flex-1 flex flex-col justify-start items-start gap-4 sm:gap-5 md:gap-6">
						<div className="self-stretch text-neutral-400 text-base sm:text-lg font-medium font-formata leading-6">
							{m.nav_konsep_dasar()}
						</div>
						<div className="self-stretch text-neutral-600 text-xl sm:text-2xl md:text-3xl font-medium font-formata leading-7 sm:leading-8">
							{m.qs_heading()}
						</div>
						<div className="self-stretch text-neutral-600 text-sm sm:text-base md:text-lg font-formata leading-6 sm:leading-7">
							<span className="font-medium">What</span>
							<br />
							{m.qs_what_p1()}
							<br />
							<br />
							<span className="whitespace-pre-line">{m.qs_what_list()}</span>
							<br />
							<br />
							{m.qs_levels_intro()}
							<br />
							<br />
							<span className="whitespace-pre-line">{m.qs_levels_list()}</span>
							<br />
							<br />
							<span className="font-medium">Why</span>
							<br />
							{m.qs_why()}
							<br />
							<br />
							<span className="font-medium">Where &amp; Who</span>
							<br />
							{m.qs_where_who()}{" "}
							<SiteLink
								href={"mailto:sekolahalamindonesia.globaledu@gmail.com"}
								className="underline"
							>
								sekolahalamindonesia.globaledu@gmail.com
							</SiteLink>
							<br />
							<br />
							<span className="font-medium">When</span>
							<br />
							{m.qs_when()}
							<br />
							<br />
							<span className="font-medium">How</span>
							<br />
							{m.qs_how()}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
