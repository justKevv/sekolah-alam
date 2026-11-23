import * as m from "#/paraglide/messages";

export type CurriculumTabId =
	| "kbtk"
	| "elementary"
	| "secondary"
	| "saibless"
	| "inclusive";

function getCurriculumTabs(): { id: CurriculumTabId; label: string }[] {
	return [
		{ id: "kbtk", label: m.cur_tab_kbtk() },
		{ id: "elementary", label: m.cur_tab_elementary() },
		{ id: "secondary", label: m.cur_tab_secondary() },
		{ id: "saibless", label: m.cur_tab_saibless() },
		{ id: "inclusive", label: m.cur_tab_inclusive() },
	];
}

interface CurriculumTabsProps {
	activeTab: CurriculumTabId;
	onChange: (id: CurriculumTabId) => void;
}

export default function CurriculumTabs({
	activeTab,
	onChange,
}: CurriculumTabsProps) {
	const curriculumTabs = getCurriculumTabs();

	return (
		<div className="fixed bottom-10 left-1/2 right-0 w-fit px-10 py-2 bg-white -translate-x-1/2 shadow-md shadow-[#52A441] rounded-2xl outline-1 -outline-offset-1 outline-zinc-400 flex justify-center items-center gap-20 overflow-hidden z-50">
			<div className="flex justify-center items-center gap-6">
				{curriculumTabs.map(({ id, label }) => (
					<div
						key={id}
						onClick={() => onChange(id)}
						className={`self-stretch ${activeTab === id ? "p-2" : "px-2 pt-2"} inline-flex flex-col justify-between items-center cursor-pointer transition-colors`}
					>
						<div className="self-stretch h-1 opacity-0 bg-custom-jingga-SAI-500 rounded-[20px]" />
						<div className="inline-flex justify-start items-center gap-2">
							<div
								className={`justify-center whitespace-nowrap text-base font-normal font-formata leading-6 ${activeTab === id ? "text-custom-jingga-SAI-500" : "text-zinc-600"}`}
							>
								{label}
							</div>
						</div>
						{activeTab === id ? (
							<svg
								width="6"
								height="6"
								viewBox="0 0 6 6"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<rect
									width="6"
									height="6"
									rx="3"
									fill="var(--custom-jingga-SAI-500, #F76418)"
								/>
							</svg>
						) : (
							<div className="w-1 h-1.5 opacity-0 bg-zinc-600" />
						)}
					</div>
				))}
			</div>
		</div>
	);
}
