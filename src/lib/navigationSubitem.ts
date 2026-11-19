export const NAV_SUBITEM_EVENT = "sai:navigation-subitem";

export type NavSubitemSelection = {
	storageKey: string;
	value: string;
};

export function dispatchNavSubitemSelection(selection: NavSubitemSelection) {
	window.localStorage.setItem(selection.storageKey, selection.value);
	window.dispatchEvent(
		new CustomEvent<NavSubitemSelection>(NAV_SUBITEM_EVENT, {
			detail: selection,
		}),
	);
}

export function getNavSubitemSelection(event: Event) {
	return (event as CustomEvent<NavSubitemSelection>).detail;
}
