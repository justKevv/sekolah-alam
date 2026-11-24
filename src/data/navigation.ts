import * as m from "#/paraglide/messages";

export type SchoolNavItem = {
	name: string;
	website?: string | null;
};

export type DropdownItem = {
	label: string;
	href: string;
	target?: string;
	subItems?: string[];
	subItemHrefs?: Record<string, string | null>;
	subItemSelection?: {
		storageKey: string;
		values: Record<string, string>;
	};
};

export type NavItem = {
	name: string;
	href: string;
	dropdownItems?: DropdownItem[];
	title?: string;
	description?: string;
};

export function getNavItems(schools?: SchoolNavItem[]): NavItem[] {
	const konsepDasar = m.nav_konsep_dasar();
	const prinsip = m.nav_prinsip();
	const pendekatan = m.nav_pendekatan();
	const sinergi = m.nav_sinergi();
	const sekolah = m.nav_sekolah();
	const kegiatan = m.nav_kegiatan();
	const karya = m.nav_karya();
	const wakaf = m.nav_wakaf();
	const layanan = m.nav_layanan();
	const inspirasi = m.nav_inspirasi();
	const berita = m.nav_berita();
	const artikel = m.nav_artikel();
	const opini = m.nav_opini();
	const unitUsaha = m.nav_unit_usaha();
	const guruMenginspirasi = m.nav_guru_menginspirasi();
	const lokusSai = m.lokus_sai_title();
	const sahabatSai = m.sahabat_sai_title();

	return [
		{ name: "About", href: "/about" },
		{
			name: "Belief & Thinking",
			href: "",
			title: "Belief & Thinking",
			description: m.nav_desc_belief(),
			dropdownItems: [
				{
					label: "Fundamental Concept",
					href: "/belief-&-thinking/fundamental-concept",
					subItemSelection: {
						storageKey: "fundamentalConceptSection",
						values: {
							[konsepDasar]: "konsep-dasar",
							[prinsip]: "prinsip",
							[pendekatan]: "pendekatan",
							Model: "model",
							[sinergi]: "sinergi",
						},
					},
					subItems: [konsepDasar, prinsip, pendekatan, "Model", sinergi],
				},
				{
					label: "School Curriculum",
					href: "/belief-&-thinking/school-curriculum",
					subItemSelection: {
						storageKey: "selectedTab",
						values: {
							"SAI KBTK": "kbtk",
							"SAI SD": "elementary",
							"SAI SL": "secondary",
							"SAI BLESS": "saibless",
							"SAI IST": "inclusive",
						},
					},
					subItems: ["SAI KBTK", "SAI SD", "SAI SL", "SAI BLESS", "SAI IST"],
				},
				{
					label: "Quality Standard",
					href: "/belief-&-thinking/quality-standard",
				},
			],
		},
		{
			name: "School of Life",
			href: "",
			title: "School of Life",
			description: m.nav_desc_school_of_life(),
			dropdownItems: [
				{ label: "PSB", href: "/school-of-life/psb" },
				(() => {
					const fallbackNames = [
						"SAI Cipedak",
						"SAI Cibinong",
						"SAI Studio Alam",
						"SAI Meruyung",
						"SAI Sukabumi",
						"SAI Palembang",
						"SAI Bengkulu",
						"SAI Pekanbaru",
						"SAI Edusport Rangkasbitung",
					];
					const fallbackHrefs = {
						"SAI Cipedak": "https://www.sai-cipedak.sch.id/",
						"SAI Cibinong": "https://saicibinong.org/",
						"SAI Studio Alam": "https://www.saistudioalam.sch.id/",
						"SAI Meruyung": "https://www.saimeruyung.sch.id/en",
						"SAI Sukabumi": "https://saisukabumi.sch.id/",
						"SAI Palembang": null,
						"SAI Bengkulu": null,
						"SAI Pekanbaru": "https://saipekanbaru.id/",
						"SAI Edusport Rangkasbitung": "https://saiedusport.org/",
					};
					const useSchools = Boolean(schools && schools.length);
					const names = useSchools
						? (schools ?? []).map((school) => school.name)
						: fallbackNames;
					const hrefs = useSchools
						? Object.fromEntries(
								(schools ?? []).map((school) => [
									school.name,
									school.website ?? null,
								]),
							)
						: fallbackHrefs;
					return {
						label: sekolah,
						href: "/school-of-life/sekolah",
						subItemHrefs: hrefs,
						subItems: names,
					};
				})(),
			],
		},
		{
			name: "Impactful Action",
			href: "",
			title: "Impactful Action",
			description: m.nav_desc_impactful(),
			dropdownItems: [
				{ label: "Program", href: "/impactful-actions/program" },
				{ label: kegiatan, href: "/impactful-actions/kegiatan" },
				{ label: karya, href: "/impactful-actions/karya" },
				{ label: wakaf, href: "https://www.wakafsai.org/", target: "_blank" },
			],
		},
		{
			name: "Insight & Solution",
			href: "",
			title: "Insight & Solution",
			description: m.nav_desc_insight(),
			dropdownItems: [
				{
					label: inspirasi,
					href: "/insight-&-solution/inspirasi",
					subItemSelection: {
						storageKey: "activeTab",
						values: {
							[berita]: "berita",
							[artikel]: "artikel",
							[opini]: "opini",
							Blog: "blog",
						},
					},
					subItems: [berita, artikel, opini, "Blog"],
				},
				{
					label: layanan,
					href: "#",
					subItems: [
						"SAI EDU",
						"SAI CREATIVE",
						"SAI PUBLISHING",
						"SAI MART",
						"SAI “HEALTHY FOOD”",
						"SAI TRANS",
						"SAI FARM",
						"SAI WASTE MANAGEMENT",
						"SAI WAREHOUSE",
						"SAI CARBON TRADE",
						"SAI RESEARCH CENTER",
					],
				},
			],
		},
		{
			name: "Collaborations",
			href: "",
			title: "Collaboration",
			description: m.nav_desc_collaborations(),
			dropdownItems: [
				{ label: lokusSai, href: "/collaborations/lokus-sai" },
				{ label: sahabatSai, href: "/collaborations/sahabat-sai" },
				{ label: "Alumni", href: "/collaborations/alumni" },
				{ label: unitUsaha, href: "/collaborations/unit-usaha" },
			],
		},
		{
			name: "Let’s Jump",
			href: "",
			title: "Let’s Jump",
			description: m.nav_desc_lets_jump(),
			dropdownItems: [
				{
					label: guruMenginspirasi,
					href: "/lets-jump/guru-yang-menginspirasi",
				},
				// { label: "Orang Tua Peduli", href: "/lets-jump/orang-tua-peduli" },
				// { label: "Inklusi Pendidikan", href: "/lets-jump/inklusi-pendidikan" },
				// { label: "Relawan", href: "/lets-jump/relawan" },
			],
		},
	];
}
