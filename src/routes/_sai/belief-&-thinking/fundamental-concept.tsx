import { createFileRoute } from "@tanstack/react-router";
import type { JSX } from "react";
import { useEffect, useState } from "react";
import Navbar from "#/components/sai/Navbar";
import PageHeader from "#/components/sai/PageHeader";
import {
	getNavSubitemSelection,
	NAV_SUBITEM_EVENT,
} from "#/lib/navigationSubitem";
import * as m from "#/paraglide/messages";

export const Route = createFileRoute(
	"/_sai/belief-&-thinking/fundamental-concept",
)({
	head: () => ({
		meta: [{ title: `${m.fc_page_title()} | Sekolah Alam Indonesia` }],
	}),
	component: FundamentalConceptPage,
});

const PAGE_TITLE = m.fc_page_title();
const SECTION_IDS = ["konsep-dasar", "prinsip", "pendekatan", "model", "sinergi"];

function getMenuItems() {
	return [
		{ id: "konsep-dasar", label: m.nav_konsep_dasar() },
		{ id: "prinsip", label: m.nav_prinsip() },
		{ id: "pendekatan", label: m.nav_pendekatan() },
		{ id: "model", label: "Model" },
		{ id: "sinergi", label: m.nav_sinergi() },
	];
}

const ALIGNED_SPAN =
	"text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7";

function getSectionContent(): Record<string, JSX.Element> {
	return {
		"konsep-dasar": (
			<div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
				<div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
					{m.fc_konsep_title()}
				</div>
				<div className="px-3 sm:px-4 md:px-5 lg:px-6 flex flex-col gap-2">
					<div className="p-4 sm:p-5 md:p-6 bg-neutral-100 rounded-xl sm:rounded-2xl flex flex-col gap-4 sm:gap-5 md:gap-6">
						<div className="text-right text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
							اِذْ قَالَ رَبُّكَ لِلْمَلٰۤىِٕكَةِ ِانِّيْ جَاعِلٌ فِى الْاَرْضِ خَلِيْفَةًۗ
							قَالُوْٓا اَتَجْعَلُ فِيْهَا مَنْ يُّفْسِدُ فِيْهَا وَيَسْفِكُ الدِّمَاۤءَۚ وَنَحْنُ
							نُسَبِّحُ بِحَمْدِكَ وَنُقَدِّسُ لَكَۗ قَالَ اِنِّيْٓ اَعْلَمُ مَا لَا تَعْلَمُوْنَ
						</div>
						<div>
							<span className={ALIGNED_SPAN}>
								{m.fc_quran_30()}
								<br />
								<br />
							</span>
							<span className="text-neutral-600 text-sm sm:text-base md:text-lg font-medium font-formata leading-5 sm:leading-6">
								(QS. Al Baqarah: 30)
							</span>
						</div>
					</div>
				</div>
				<div className="px-3 sm:px-4 md:px-5 lg:px-6 flex flex-col gap-2">
					<div className="p-4 sm:p-5 md:p-6 bg-neutral-100 rounded-xl sm:rounded-2xl flex flex-col gap-4 sm:gap-5 md:gap-6">
						<div className="text-right text-neutral-600 text-sm sm:text-base md:text-lg font-normal font-formata leading-6 sm:leading-7">
							الَّذِيْنَ يَذْكُرُوْنَ اللّٰهَ قِيَامًا وَّقُعُوْدًا وَّعَلٰى جُنُوْبِهِمْ
							وَيَتَفَكَّرُوْنَ فِيْ خَلْقِ السَّمٰوٰتِ وَالْاَرْضِۚ رَبَّنَا مَا خَلَقْتَ هٰذَا
							بَاطِلًاۚ سُبْحٰنَكَ فَقِنَا عَذَابَ النَّارِ
						</div>
						<div>
							<span className={ALIGNED_SPAN}>
								{m.fc_quran_191()}
								<br />
								<br />
							</span>
							<span className="text-neutral-600 text-sm sm:text-base md:text-lg font-medium font-formata leading-5 sm:leading-6">
								(QS. Ali Imran: 191)
							</span>
						</div>
					</div>
				</div>
				<div className={ALIGNED_SPAN}>
					{m.fc_child_p1()}
					<br />
					<br />
					{m.fc_child_p2()}
					<br />
					<br />
					{m.fc_child_p3()}
					<br />
					<br />
					{m.fc_child_p4()}
				</div>
				<div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
					{m.fc_community_heading()}
				</div>
				<div className={ALIGNED_SPAN}>
					{m.fc_community_body()} <i>&rdquo;It takes a village to raise a child.&rdquo;</i>
				</div>
				<div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
					{m.fc_core_heading()}
				</div>
				<div className="relative w-full max-w-2xl mx-auto">
					<img
						alt={m.fc_triangle_alt()}
						width={1920}
						height={1080}
						className="w-full h-auto"
						src="/Segitiga rev.png"
					/>
				</div>
				<div className={ALIGNED_SPAN}>
					{m.fc_core_p1()}
					<br />
					<br />
					{m.fc_core_p2()}
				</div>
			</div>
		),
		prinsip: (
			<div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
				<div className="relative w-full">
					<img
						alt="7 Green Principles"
						width={1013}
						height={714}
						className="w-full h-auto"
						src="/image 1340.png"
					/>
				</div>
				<div className={ALIGNED_SPAN}>
					{m.fc_prinsip_p1()}
					<br />
					<br />
					{m.fc_prinsip_p2()}
					<br />
					<br />
					{m.fc_prinsip_p3()}
					<br />
					<br />
					{m.fc_prinsip_p4()}
				</div>
			</div>
		),
		pendekatan: (
			<div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
				<div className={ALIGNED_SPAN}>
					{m.fc_pendekatan_p1()}
					<br />
					{m.fc_pendekatan_p2()}
					<br />
					<br />
					{m.fc_dare_intro()}
					<br />
					<br />
					<span className="font-medium">D</span> – {m.fc_dare_d()}
					<br />
					<span className="font-medium">A</span> – {m.fc_dare_a()}
					<br />
					<span className="font-medium">R</span> – {m.fc_dare_r()}
					<br />
					<span className="font-medium">E</span> – {m.fc_dare_e()}
					<br />
					<br />
					{m.fc_dare_closing()}
				</div>

				<div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
					{m.fc_mekar_heading()}
				</div>

				<div className={ALIGNED_SPAN}>
					{m.fc_mekar_intro()}
					<br />
					<br />
					{m.fc_mekar_acronym()}
					<br />
					<br />
					<span className="font-medium">Menyapa</span> – {m.fc_mekar_menyapa()}
					<br />
					<span className="font-medium">Eksplorasi</span> – {m.fc_mekar_eksplorasi()}
					<br />
					<span className="font-medium">Ketahui</span> – {m.fc_mekar_ketahui()}
					<br />
					<span className="font-medium">Aksi</span> – {m.fc_mekar_aksi()}
					<br />
					<span className="font-medium">Refleksi</span> – {m.fc_mekar_refleksi()}
					<br />
					{m.fc_mekar_closing()}
				</div>

				<div className="px-3 sm:px-4 md:px-5 lg:px-6">
					<div className="p-4 sm:p-5 md:p-6 bg-neutral-100 rounded-xl sm:rounded-2xl">
						<div className={ALIGNED_SPAN}>
							&ldquo;Deep learning is not about knowing more, but growing
							deeper.&rdquo;
							<br />
							<br />
							<span className="font-medium">- Michael Fullan</span>
						</div>
					</div>
				</div>
			</div>
		),
		model: (
			<div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
				<div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
					PROJECT BASED LEARNING (PjBL): STUDENT VOICE, STUDENT CHOICE
				</div>
				<div className={ALIGNED_SPAN}>
					{m.fc_model_p1()}
					<br />
					<br />
					{m.fc_model_p2()}
					<br />
					<br />
					{m.fc_model_p3()}
					<br />
					<br />
					{m.fc_model_p4()}
					<br />
					<br />
					{m.fc_model_p5()}
				</div>
			</div>
		),
		sinergi: (
			<div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
				<div className="relative w-full">
					<img
						alt="Sinergi Guru dan Orang Tua"
						width={927}
						height={658}
						className="w-full h-auto"
						src="/image 1341.png"
					/>
				</div>
				<div className={ALIGNED_SPAN}>
					{m.fc_sinergi_p1()}
					<br />
					<br />
					{m.fc_sinergi_p2()}
					<br />
					<br />
					{m.fc_sinergi_p3()}
					<br />
					<br />
					<span className="font-medium">&ldquo;Anakmu anakku&rdquo;</span>,{" "}
					{m.fc_sinergi_p4()}
					<br />
					<br />
					{m.fc_sinergi_p5()}
				</div>

				<div className="text-neutral-600 text-base sm:text-lg md:text-xl lg:text-2xl font-medium font-formata leading-6 sm:leading-7">
					{m.fc_journey_heading()}
				</div>

				<div className={ALIGNED_SPAN}>
					{m.fc_journey_body()}
					<br />
					<br />
					{m.fc_parent_role()}
				</div>
			</div>
		),
	};
}

function FundamentalConceptPage() {
	const menuItems = getMenuItems();
	const sectionContent = getSectionContent();
	const [activeSection, setActiveSection] = useState("konsep-dasar");
	useEffect(() => {
		const selectSection = (sectionId: string) => {
			if (SECTION_IDS.includes(sectionId)) {
				setActiveSection(sectionId);
			}
		};
		const storedSection = localStorage.getItem("fundamentalConceptSection");
		if (storedSection) {
			selectSection(storedSection);
			localStorage.removeItem("fundamentalConceptSection");
		}

		const handleNavSubitem = (event: Event) => {
			const { storageKey, value } = getNavSubitemSelection(event);
			if (storageKey !== "fundamentalConceptSection") return;
			selectSection(value);
			localStorage.removeItem(storageKey);
		};
		window.addEventListener(NAV_SUBITEM_EVENT, handleNavSubitem);
		return () => window.removeEventListener(NAV_SUBITEM_EVENT, handleNavSubitem);
	}, []);

	return (
		<div className="w-full min-h-screen flex flex-col">
			<Navbar
				color="bg-custom-navbar-white"
				opacity={40}
				activeTextColor="text-custom-navbar-text-grey"
				svgStrokeColor="#5B5B5B"
			/>

			<PageHeader title={PAGE_TITLE} />

			<div className="w-full flex justify-center px-4 sm:px-6 md:px-8 lg:px-20">
				<div className="max-w-360 w-full mx-auto flex flex-col lg:flex-row justify-center pt-6 sm:pt-8 md:pt-10 pb-12 sm:pb-16 md:pb-20">
					{/* Sidebar Menu - Responsive */}
					<div className="px-4 sm:px-6 pb-6 sm:pb-8 md:pl-10 md:pr-15 md:pb-6 lg:sticky lg:top-24 lg:self-start">
						<div className="w-full lg:w-52 px-3 sm:px-4 py-4 sm:py-5 md:py-6 bg-[#EFF1EE] rounded-xl sm:rounded-2xl flex flex-col justify-start items-start gap-3 sm:gap-4 md:gap-6">
							<div className="self-stretch flex flex-col justify-start items-start gap-2 md:gap-3">
								{menuItems.map((item) => (
									<button
										key={item.id}
										onClick={() => setActiveSection(item.id)}
										className={`w-full p-2 sm:p-3 rounded-lg inline-flex justify-start items-center gap-2 sm:gap-2.5 transition-colors cursor-pointer hover:bg-custom-hijau-SAI-400/20 ${
											activeSection === item.id
												? "bg-custom-hijau-SAI-400"
												: "bg-transparent"
										}`}
									>
										<div
											className={`flex-1 text-left text-xs sm:text-sm md:text-base font-formata leading-4 sm:leading-5 ${
												activeSection === item.id
													? "text-custom-hijau-SAI-950 font-medium"
													: "text-[#61715B] font-normal"
											}`}
										>
											{item.label}
										</div>
										{activeSection === item.id && (
											<div data-svg-wrapper className="relative shrink-0">
												<svg
													width="14"
													height="14"
													viewBox="0 0 14 14"
													fill="none"
													xmlns="http://www.w3.org/2000/svg"
												>
													<g clipPath="url(#clip0_40000001_1108)">
														<path
															d="M3.84961 0.5L9.99961 6.65C10.0474 6.69489 10.0856 6.74911 10.1116 6.80931C10.1377 6.8695 10.1511 6.9344 10.1511 7C10.1511 7.0656 10.1377 7.1305 10.1116 7.19069C10.0856 7.25089 10.0474 7.30511 9.99961 7.35L3.84961 13.5"
															stroke="#000001"
															strokeWidth="2"
															strokeLinecap="round"
															strokeLinejoin="round"
														/>
													</g>
													<defs>
														<clipPath id="clip0_40000001_1108">
															<rect width="14" height="14" fill="white" />
														</clipPath>
													</defs>
												</svg>
											</div>
										)}
									</button>
								))}
							</div>
						</div>
					</div>

					{/* Content Area - Responsive */}
					<div className="px-4 sm:px-6 md:pr-20 w-full lg:flex-1">
						<div className="flex flex-col justify-start items-start">
							<div className="text-neutral-400 text-xs sm:text-sm md:text-base lg:text-lg font-medium font-formata leading-5 sm:leading-6 mb-4 sm:mb-5 md:mb-6 lg:mb-8">
								{menuItems.find((item) => item.id === activeSection)?.label}
							</div>

							{sectionContent[activeSection]}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
