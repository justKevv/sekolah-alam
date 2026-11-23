import { createFileRoute } from "@tanstack/react-router";
import { type ComponentType, useEffect, useState } from "react";
import Navbar from "#/components/sai/Navbar";
import CurriculumTabs, {
	type CurriculumTabId,
} from "#/components/sai/school-curriculum/CurriculumTabs";
import ElementaryCurriculum from "#/components/sai/school-curriculum/elementary";
import InclusiveCurriculum from "#/components/sai/school-curriculum/inclusive";
import KbtkCurriculum from "#/components/sai/school-curriculum/kbtk";
import SaiBlessCurriculum from "#/components/sai/school-curriculum/saibless";
import SecondaryCurriculum from "#/components/sai/school-curriculum/secondary";
import {
	getNavSubitemSelection,
	NAV_SUBITEM_EVENT,
} from "#/lib/navigationSubitem";
import * as m from "#/paraglide/messages";

export const Route = createFileRoute(
	"/_sai/belief-&-thinking/school-curriculum",
)({
	head: () => ({
		meta: [{ title: `${m.cur_page_title()} | Sekolah Alam Indonesia` }],
	}),
	component: SchoolCurriculumPage,
});

const curriculumContent: Record<CurriculumTabId, ComponentType> = {
	kbtk: KbtkCurriculum,
	elementary: ElementaryCurriculum,
	secondary: SecondaryCurriculum,
	saibless: SaiBlessCurriculum,
	inclusive: InclusiveCurriculum,
};

function SchoolCurriculumPage() {
	const [activeTab, setActiveTab] = useState<CurriculumTabId>("kbtk");

	useEffect(() => {
		const selectTab = (tab: string) => {
			if (tab in curriculumContent) setActiveTab(tab as CurriculumTabId);
		};
		const savedTab = localStorage.getItem("selectedTab");
		if (savedTab) {
			selectTab(savedTab);
			localStorage.removeItem("selectedTab");
		}

		const handleNavSubitem = (event: Event) => {
			const { storageKey, value } = getNavSubitemSelection(event);
			if (storageKey !== "selectedTab") return;
			selectTab(value);
			localStorage.removeItem(storageKey);
		};
		window.addEventListener(NAV_SUBITEM_EVENT, handleNavSubitem);
		return () => window.removeEventListener(NAV_SUBITEM_EVENT, handleNavSubitem);
	}, []);

	const ActiveCurriculum = curriculumContent[activeTab];

	return (
		<div>
			<Navbar />

			<ActiveCurriculum />

			<CurriculumTabs activeTab={activeTab} onChange={setActiveTab} />
		</div>
	);
}
