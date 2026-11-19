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

export const navItems: NavItem[] = [
	{ name: "About", href: "/about" },
	{
		name: "Belief & Thinking",
		href: "",
		title: "Belief & Thinking",
		description:
			"Sekolah Alam Indonesia percaya bahwa setiap anak adalah pribadi unik dengan potensi luar biasa. Di sinilah fondasi berpikir dan filosofi pendidikan SAI tumbuh—menjadi panduan dalam setiap langkah pembelajaran.",
			dropdownItems: [
			{
				label: "Fundamental Concept",
				href: "/belief-&-thinking/fundamental-concept",
				subItemSelection: {
					storageKey: "fundamentalConceptSection",
					values: {
						"Konsep Dasar": "konsep-dasar",
						Prinsip: "prinsip",
					Pendekatan: "pendekatan",
						Model: "model",
						"Sinergi Guru & Orang Tua": "sinergi",
					},
				},
				subItems: [
					"Konsep Dasar",
					"Prinsip",
					"Pendekatan",
					"Model",
					"Sinergi Guru & Orang Tua",
				],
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
		description:
			"Sekolah bukan sekadar ruang kelas, tapi tempat anak belajar menjalani hidup. Di sini mereka menemukan kemandirian, karakter, dan kreativitas melalui pengalaman nyata yang penuh makna.",
		dropdownItems: [
			{ label: "PSB", href: "/school-of-life/psb" },
			{
				label: "Sekolah",
				href: "/school-of-life/sekolah",
				subItemHrefs: {
					"SAI Cipedak": "https://www.sai-cipedak.sch.id/",
					"SAI Cibinong": "https://saicibinong.org/",
					"SAI Studio Alam": "https://www.saistudioalam.sch.id/",
					"SAI Meruyung": "https://www.saimeruyung.sch.id/en",
					"SAI Sukabumi": "https://saisukabumi.sch.id/",
					"SAI Palembang": null,
					"SAI Bengkulu": null,
					"SAI Pekanbaru": "https://saipekanbaru.id/",
					"SAI Edusport Rangkasbitung": "https://saiedusport.org/",
				},
				subItems: [
					"SAI Cipedak",
					"SAI Cibinong",
					"SAI Studio Alam",
					"SAI Meruyung",
					"SAI Sukabumi",
					"SAI Palembang",
					"SAI Bengkulu",
					"SAI Pekanbaru",
					"SAI Edusport Rangkasbitung",
				],
			},
		],
	},
	{
		name: "Impactful Action",
		href: "",
		title: "Impactful Action",
		description:
			"Wadah bagi berbagai program, kegiatan, dan karya nyata Sekolah Alam Indonesia dalam menciptakan perubahan positif. Melalui aksi nyata di bidang pendidikan, lingkungan, dan kemanusiaan, Sekolah Alam Indonesia menumbuhkan generasi yang peduli, bertanggung jawab, dan berdampak bagi sesama serta alam.",
		dropdownItems: [
			{ label: "Program", href: "/impactful-actions/program" },
			{ label: "Kegiatan", href: "/impactful-actions/kegiatan" },
			{ label: "Karya", href: "/impactful-actions/karya" },
			{ label: "Wakaf", href: "https://www.wakafsai.org/", target: "_blank" },
		],
	},
	{
		name: "Insight & Solution",
		href: "",
		title: "Insight & Solution",
		description:
			"Ruang berbagi gagasan dan solusi seputar pendidikan berbasis alam, karakter, dan kehidupan. Temukan inspirasi, metode belajar, serta praktik nyata untuk menumbuhkan anak yang bahagia, mandiri, dan selaras dengan alam.",
		dropdownItems: [
			{
				label: "Inspirasi",
				href: "/insight-&-solution/inspirasi",
				subItemSelection: {
					storageKey: "activeTab",
					values: {
					Berita: "Berita",
					Artikel: "Artikel",
					Opini: "Opini",
					Blog: "Blog",
					},
				},
				subItems: ["Berita", "Artikel", "Opini", "Blog"],
			},
			{
				label: "Layanan",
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
		description:
			"Di Sekolah Alam Indonesia, kolaborasi bukan sekadar kerja sama—tapi perjalanan bersama untuk menebar manfaat. Kami membangun ekosistem yang saling menguatkan demi tumbuhnya pendidikan yang bermakna.",
		dropdownItems: [
			{ label: "Lokus SAI", href: "/collaborations/lokus-sai" },
			{ label: "Sahabat SAI", href: "/collaborations/sahabat-sai" },
			{ label: "Alumni", href: "/collaborations/alumni" },
			{ label: "Unit Usaha", href: "/collaborations/unit-usaha" },
		],
	},
	{
		name: "Let’s Jump",
		href: "",
		title: "Let’s Jump",
		description:
			"Sekolah Alam Indonesia percaya bahwa pendidikan tidak bisa berjalan sendiri. Let’s Jump mengajak setiap hati yang peduli—guru, orang tua, relawan, dan siapa pun—untuk melangkah bersama membangun masa depan yang lebih inklusif dan manusiawi.",
		dropdownItems: [
			{
				label: "Guru yang Menginspirasi",
				href: "/lets-jump/guru-yang-menginspirasi",
			},
			// { label: "Orang Tua Peduli", href: "/lets-jump/orang-tua-peduli" },
			// { label: "Inklusi Pendidikan", href: "/lets-jump/inklusi-pendidikan" },
			// { label: "Relawan", href: "/lets-jump/relawan" },
		],
	},
];
