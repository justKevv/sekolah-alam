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

export const Route = createFileRoute(
	"/_sai/belief-&-thinking/school-curriculum",
)({
	head: () => ({
		meta: [{ title: "School Curriculum | Sekolah Alam Indonesia" }],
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
		// Check if there's a saved tab in localStorage
		const savedTab = localStorage.getItem("selectedTab");
		if (savedTab && savedTab in curriculumContent) {
			setActiveTab(savedTab as CurriculumTabId);
			localStorage.removeItem("selectedTab"); // Clear it after using
		}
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
