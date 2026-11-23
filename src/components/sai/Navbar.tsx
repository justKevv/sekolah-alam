import { useEffect, useMemo, useRef, useState } from "react";
import SiteLink from "#/components/sai/SiteLink";
import {
	getNavItems,
	type NavItem,
	type SchoolNavItem,
} from "#/data/navigation";
import { dispatchNavSubitemSelection } from "#/lib/navigationSubitem";
import { sanityClient } from "#/lib/sanity/client";
import * as m from "#/paraglide/messages";
import { getLocale, setLocale } from "#/paraglide/runtime";
import LanguageSwitcher from "./LanguageSwitcher";

const hasDropdown = (item?: NavItem) => Boolean(item?.dropdownItems?.length);

const SubItemsRenderer = ({
	subItems,
	parentHref,
	subItemHrefs,
	selection,
}: {
	subItems: string[];
	parentHref: string;
	subItemHrefs?: Record<string, string | null>;
	selection?: NonNullable<NavItem["dropdownItems"]>[number]["subItemSelection"];
}) => (
	<ul
		className={`${subItems.length > 5 ? "grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-flow-col sm:grid-rows-5 sm:grid-cols-none sm:auto-cols-max" : "flex flex-col gap-2"}`}
	>
		{subItems.map((subItem) => {
			const hasSubItemHref = Object.hasOwn(subItemHrefs ?? {}, subItem);
			const href = hasSubItemHref ? subItemHrefs?.[subItem] : parentHref;
			const isExternal = Boolean(href && /^https?:\/\//i.test(href));

			return (
				<li
					key={subItem}
					className="text-sm font-normal font-formata whitespace-normal sm:whitespace-nowrap"
				>
					{href && href !== "#" ? (
						<SiteLink
							href={href}
							target={isExternal ? "_blank" : undefined}
							rel={isExternal ? "noopener noreferrer" : undefined}
							className="text-neutral-700 transition-colors duration-200 hover:text-custom-jingga-SAI-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-custom-jingga-SAI-500"
							onClick={() => {
								const value = selection?.values[subItem];
								if (!isExternal && selection && value) {
									dispatchNavSubitemSelection({
										storageKey: selection.storageKey,
										value,
									});
								}
							}}
						>
							{subItem}
						</SiteLink>
					) : (
						<span className="text-neutral-500">{subItem}</span>
					)}
				</li>
			);
		})}
	</ul>
);

interface DropdownMenuProps {
	title?: string;
	description?: string;
	dropdownItems: NonNullable<NavItem["dropdownItems"]>;
	href: string;
	isOpen: boolean;
	top: number;
	onMouseEnter: () => void;
	onMouseLeave: () => void;
}

const DropdownMenu = ({
	title,
	description,
	dropdownItems,
	href,
	isOpen,
	top,
	onMouseEnter,
	onMouseLeave,
}: DropdownMenuProps) => (
	<div
		className={`dropdown-menu fixed left-0 right-0 z-20 transition-all duration-200 ${
			isOpen
				? "visible opacity-100 pointer-events-auto"
				: "invisible opacity-0 pointer-events-none"
		}`}
		style={{ top: `${top}px` }}
		onMouseEnter={onMouseEnter}
		onMouseLeave={onMouseLeave}
	>
		<div className="bg-white shadow-2xl rounded-b-lg py-6">
			<div
				className="flex justify-center"
				style={{
					width: "100vw",
					marginLeft: "calc(-50vw + 50%)",
				}}
			>
				<div className="flex justify-start w-full max-w-360 px-8 gap-16">
					{title && (
						<div className="w-80 inline-flex flex-col justify-center items-start gap-4 shrink-0">
							<div className="justify-center text-neutral-800 text-3xl font-normal font-formata leading-10">
								{title}
							</div>
							{description && (
								<div className="self-stretch justify-start text-custom-gray-description text-base font-normal font-formata leading-normal whitespace-pre-wrap">
									{description}
								</div>
							)}
						</div>
					)}
					<div className="flex flex-row gap-6 items-start px-4 flex-wrap lg:flex-nowrap">
						{dropdownItems.map((dropdownItem) => (
							<div
								key={dropdownItem.label}
								className="flex flex-col gap-2 shrink-0"
							>
								<SiteLink
									href={dropdownItem.href}
									target={dropdownItem.target}
									className="py-2 text-sm text-neutral-700 font-formata transition-colors duration-200 hover:text-custom-jingga-SAI-500 flex items-center font-medium"
								>
									{dropdownItem.label}
									<span className="ml-1">&rarr;</span>
								</SiteLink>
								{dropdownItem.subItems && (
									<SubItemsRenderer
										subItems={dropdownItem.subItems}
										parentHref={dropdownItem.href || href}
										subItemHrefs={dropdownItem.subItemHrefs}
										selection={dropdownItem.subItemSelection}
									/>
								)}
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	</div>
);

interface NavbarProps {
	color?: string;
	opacity?: number;
	textColor?: string;
	activeTextColor?: string;
	svgStrokeColor?: string;
	svgStrokeColorActive?: string;
}

export default function Navbar({
	color = "bg-custom-navbar-grey",
	opacity = 60,
	textColor = "text-neutral-900",
	activeTextColor = "text-white",
	svgStrokeColor = "white",
	svgStrokeColorActive = "#404040",
}: NavbarProps) {
	const lang = getLocale() === "en" ? "EN" : "ID";
	const [schools, setSchools] = useState<SchoolNavItem[]>([]);
	useEffect(() => {
		let active = true;
		sanityClient
			.fetch<{ name?: string; website?: string | null }[] | null>(
				`*[_type == "sekolah" && _id == "sekolahContent"][0].schools[]{name, "website": website}`,
			)
			.then((result) => {
				if (!active) return;
				const items = (result ?? [])
					.filter(
						(school): school is { name: string; website?: string | null } =>
							Boolean(school?.name),
					)
					.map((school) => ({
						name: school.name,
						website: school.website ?? null,
					}));
				setSchools(items);
			})
			.catch(() => {
				// Keep the fallback list from navigation.ts.
			});
		return () => {
			active = false;
		};
	}, []);
	const navItems = useMemo(() => getNavItems(schools), [schools]);
	const [hoveredItem, setHoveredItem] = useState<number | null>(null);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [expandedMobileItem, setExpandedMobileItem] = useState<number | null>(
		null,
	);

	const leaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const navRef = useRef<HTMLElement | null>(null);
	const [navbarHeight, setNavbarHeight] = useState(88);

	const hasActiveDropdown =
		hoveredItem !== null && hasDropdown(navItems[hoveredItem]);

	const cancelClose = () => {
		if (leaveTimeoutRef.current) clearTimeout(leaveTimeoutRef.current);
	};

	const closeMenu = () => {
		cancelClose();
		leaveTimeoutRef.current = setTimeout(() => setHoveredItem(null), 150);
	};

	const handleMouseEnter = (index: number) => {
		cancelClose();
		setHoveredItem(index);
	};

	const handleMouseLeave = (e: React.MouseEvent) => {
		if (!(e.relatedTarget as HTMLElement)?.closest(".dropdown-menu")) {
			closeMenu();
		}
	};

	useEffect(() => {
		const measure = () => {
			if (navRef.current) {
				setNavbarHeight(navRef.current.getBoundingClientRect().height);
			}
		};
		measure();
		window.addEventListener("resize", measure);
		return () => window.removeEventListener("resize", measure);
	}, []);

	return (
		<nav ref={navRef} className="w-full fixed top-0 left-0 right-0 z-50">
			<div
				className="w-full flex justify-center backdrop-filter backdrop-blur-xs bg-clip-padding transition-colors duration-300"
				style={{
					backgroundColor:
						hasActiveDropdown || mobileMenuOpen
							? "white"
							: `color-mix(in srgb, var(--color-${color.replace("bg-", "")}) ${opacity}%, transparent)`,
				}}
			>
				<div className="w-full max-w-360 px-4 sm:px-6 py-2.5 lg:py-3.5 flex items-center justify-between relative overflow-visible group/navbar">
					<SiteLink
						href="/"
						className="flex h-[42px] w-[140px] items-center overflow-hidden shrink-0 sm:h-12 sm:w-40 lg:h-14 lg:w-[189px]"
					>
						<img
							width={492}
							height={94}
							draggable={false}
							src="/logo.gif"
							alt="Logo"
							className="object-cover object-center h-full w-full"
						/>
					</SiteLink>

					<nav className="hidden xl:flex flex-1 items-center justify-center min-w-0 relative h-full">
						{navItems.map((item, index) => {
							const itemHasDropdown = hasDropdown(item);
							const isHovered = hoveredItem === index;

							return (
								<div
									key={index}
									className="relative select-none w-auto whitespace-nowrap group h-full flex flex-col justify-center items-center"
									onMouseEnter={() => handleMouseEnter(index)}
									onMouseLeave={handleMouseLeave}
								>
									<SiteLink
										href={item.href}
										className={`flex items-center justify-center gap-1 font-formata font-normal transition-colors duration-200 px-6 py-2 rounded-full hover:bg-transparent w-full h-full text-base ${
											hasActiveDropdown || (isHovered && itemHasDropdown)
												? textColor
												: activeTextColor
										} hover:text-custom-jingga-SAI-500`}
										aria-expanded={isHovered && itemHasDropdown}
									>
										<span className="relative">{item.name}</span>
										{itemHasDropdown ? (
											<svg
												className={`w-4 h-4 transition-transform duration-200 ${
													isHovered ? "rotate-180" : ""
												}`}
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth={2}
													d="M19 9l-7 7-7-7"
												/>
											</svg>
										) : null}
									</SiteLink>
									<span
										className="absolute left-0 w-0 h-1.5 rounded-full bg-custom-jingga-SAI-500 transition-all duration-300 group-hover:w-full"
										style={{ bottom: "-18px" }}
									></span>

									{item.dropdownItems?.length ? (
										<DropdownMenu
											title={item.title}
											description={item.description}
											dropdownItems={item.dropdownItems}
											href={item.href}
											isOpen={isHovered}
											top={navbarHeight}
											onMouseEnter={() => handleMouseEnter(index)}
											onMouseLeave={closeMenu}
										/>
									) : null}
								</div>
							);
						})}
					</nav>
					<LanguageSwitcher
						language={lang}
						active={hasActiveDropdown || mobileMenuOpen}
						textColor={textColor}
						activeTextColor={activeTextColor}
						svgStrokeColor={svgStrokeColor}
						svgStrokeColorActive={svgStrokeColorActive}
						onToggle={() => setLocale(lang === "ID" ? "en" : "id")}
					/>
					<button
						type="button"
						className={`ml-3 inline-flex size-10 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current xl:hidden ${mobileMenuOpen || hasActiveDropdown ? "text-neutral-800 hover:bg-neutral-100" : "text-white hover:bg-white/10"}`}
						aria-label={
							mobileMenuOpen
								? m.close_navigation_menu()
								: m.open_navigation_menu()
						}
						aria-expanded={mobileMenuOpen}
						aria-controls="mobile-navigation"
						onClick={() => setMobileMenuOpen((open) => !open)}
					>
						<svg
							className="size-6"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							aria-hidden="true"
						>
							{mobileMenuOpen ? (
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M6 6l12 12M18 6L6 18"
								/>
							) : (
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M4 6h16M4 12h16M4 18h16"
								/>
							)}
						</svg>
					</button>
				</div>
				<div
					id="mobile-navigation"
					className={`${mobileMenuOpen ? "block" : "hidden"} absolute left-0 right-0 top-full border-t border-neutral-100 bg-white shadow-xl xl:hidden`}
				>
					<div className="max-h-[calc(100dvh-4rem)] overflow-y-auto px-4 py-3">
						{navItems.map((item, index) => {
							const itemHasDropdown = hasDropdown(item);
							const isExpanded = expandedMobileItem === index;

							return (
								<div
									key={item.name}
									className="border-b border-neutral-100 last:border-b-0"
								>
									{itemHasDropdown ? (
										<button
											type="button"
											className="flex w-full items-center justify-between py-3 text-left font-formata text-base text-neutral-800"
											aria-expanded={isExpanded}
											aria-controls={`mobile-nav-item-${index}`}
											onClick={() =>
												setExpandedMobileItem(isExpanded ? null : index)
											}
										>
											{item.name}
											<svg
												className={`size-4 transition-transform ${isExpanded ? "rotate-180" : ""}`}
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												aria-hidden="true"
											>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth="2"
													d="M19 9l-7 7-7-7"
												/>
											</svg>
										</button>
									) : (
										<SiteLink
											href={item.href}
											className="block py-3 font-formata text-base text-neutral-800"
											onClick={() => setMobileMenuOpen(false)}
										>
											{item.name}
										</SiteLink>
									)}
									{itemHasDropdown && isExpanded && (
										<div
											id={`mobile-nav-item-${index}`}
											className="space-y-3 pb-4 pl-3"
										>
											{item.dropdownItems?.map((dropdownItem) => (
												<div key={dropdownItem.label}>
													<SiteLink
														href={dropdownItem.href}
														target={dropdownItem.target}
														className="block py-2 font-formata text-sm font-medium text-neutral-700"
														onClick={() => setMobileMenuOpen(false)}
													>
														{dropdownItem.label}
													</SiteLink>
													{dropdownItem.subItems && (
														<SubItemsRenderer
															subItems={dropdownItem.subItems}
															parentHref={dropdownItem.href || item.href}
															subItemHrefs={dropdownItem.subItemHrefs}
															selection={dropdownItem.subItemSelection}
														/>
													)}
												</div>
											))}
										</div>
									)}
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</nav>
	);
}
