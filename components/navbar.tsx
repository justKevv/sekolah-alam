"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/data/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

const SubItemsRenderer = ({ subItems }: { subItems: string[] }) => (
  <ul
    className={`${subItems.length > 5 ? "grid grid-flow-col grid-rows-5 gap-x-8 gap-y-2 auto-cols-max" : "flex flex-col gap-2"}`}
  >
    {subItems.map((subItem) => (
      <li
        key={subItem}
        className="text-sm text-custom-gray-2 font-normal font-formata whitespace-nowrap"
      >
        {subItem}
      </li>
    ))}
  </ul>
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
  svgStrokeColorActive = "#0f172a",
}: NavbarProps) {
  const [lang, setLang] = useState("ID");
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);

  const leaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const [navbarHeight, setNavbarHeight] = useState(88);

  const hasActiveDropdown =
    hoveredItem !== null && Boolean(navItems[hoveredItem]?.dropdownItems?.length);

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
          backgroundColor: hasActiveDropdown
            ? "white"
            : `color-mix(in srgb, var(--color-${color.replace("bg-", "")}) ${opacity}%, transparent)`,
        }}
      >
        <div className="w-full max-w-[1440px] px-6 py-4 flex items-center justify-between relative overflow-visible group/navbar">
          <Link
            href="/"
            className="flex items-center overflow-hidden shrink-0"
            style={{ width: "189px", height: "56px" }}
          >
            <Image
              width={492}
              height={94}
              draggable={false}
              unoptimized
              priority
              src="/logo.gif"
              alt="Logo"
              className="object-cover object-center h-full w-full"
            />
          </Link>

          <nav className="flex-1 flex items-center justify-center min-w-0 relative h-full">
            {navItems.map((item, index) => (
              <div
                key={index}
                className="relative select-none w-auto whitespace-nowrap group h-full flex flex-col justify-center items-center"
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href={item.href}
                  className={`flex items-center justify-center gap-1 font-formata font-normal transition-colors duration-200 px-6 py-2 rounded-full hover:bg-transparent w-full h-full text-base ${
                    hasActiveDropdown || (hoveredItem === index && item.dropdownItems?.length) ? textColor : activeTextColor
                  } hover:text-custom-jingga-SAI-500`}
                  aria-expanded={
                    hoveredItem === index && !!item.dropdownItems?.length
                  }
                >
                  <span className="relative">
                    {item.name}
                  </span>
                  {item.dropdownItems?.length ? (
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        hoveredItem === index ? "rotate-180" : ""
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
                </Link>
                <span className="absolute left-0 w-0 h-1.5 rounded-full bg-custom-jingga-SAI-500 transition-all duration-300 group-hover:w-full" style={{ bottom: "-18px" }}></span>

                {item.dropdownItems?.length ? (
                  <div
                    className={`dropdown-menu fixed left-0 right-0 z-20 transition-all duration-200 ${
                      hoveredItem === index
                        ? "visible opacity-100 pointer-events-auto"
                        : "invisible opacity-0 pointer-events-none"
                    }`}
                    style={{ top: `${navbarHeight}px` }}
                    onMouseEnter={() => handleMouseEnter(index)}
                    onMouseLeave={closeMenu}
                  >
                    <div className="bg-white shadow-2xl rounded-b-lg py-6">
                      <div
                        className="flex justify-center"
                        style={{
                          width: "100vw",
                          marginLeft: "calc(-50vw + 50%)",
                        }}
                      >
                        <div className="flex justify-start w-full max-w-[1440px] px-8 gap-16">
                          {item.title && (
                            <div className="w-80 inline-flex flex-col justify-center items-start gap-4 shrink-0">
                              <div className="justify-center text-custom-biru-SAI-500 text-3xl font-normal font-formata leading-10">
                                {item.title}
                              </div>
                              {item.description && (
                                <div className="self-stretch justify-start text-custom-gray-description text-base font-normal font-formata leading-normal whitespace-pre-wrap">
                                  {item.description}
                                </div>
                              )}
                            </div>
                          )}
                          <div className="flex flex-row gap-6 items-start px-4 flex-wrap lg:flex-nowrap">
                            {item.dropdownItems.map((dropdownItem) => (
                              <div
                                key={dropdownItem.label}
                                className="flex flex-col gap-2 shrink-0"
                              >
                                <Link
                                  href={dropdownItem.href}
                                  target={dropdownItem.target}
                                  className="py-2 text-sm text-neutral-700 font-formata transition-colors duration-200 hover:text-custom-jingga-SAI-500 flex items-center font-medium"
                                >
                                  {dropdownItem.label}
                                  <span className="ml-1">&rarr;</span>
                                </Link>
                                {dropdownItem.subItems && (
                                  <SubItemsRenderer
                                    subItems={dropdownItem.subItems}
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </nav>
          <LanguageSwitcher
            language={lang}
            active={hasActiveDropdown}
            textColor={textColor}
            activeTextColor={activeTextColor}
            svgStrokeColor={svgStrokeColor}
            svgStrokeColorActive={svgStrokeColorActive}
            onToggle={() => setLang(lang === "ID" ? "EN" : "ID")}
          />
        </div>
      </div>
    </nav>
  );
}
