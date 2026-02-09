"use client";

import Image from "next/image";
import Link from "next/link";
import {
  JSX,
  useEffect,
  useRef,
  useState,
  useMemo,
  memo,
  useCallback,
} from "react";

// --- Types ---
type DropdownSubItem = {
  label: string;
};

type DropdownItem = {
  label: string;
  href: string;
  target?: string;
  subItems?: DropdownSubItem[];
};

type NavItem = {
  name: string;
  href: string;
  dropdownItems?: DropdownItem[];
  title?: string;
  description?: string;
};

// --- Static Data (Kept outside component to prevent recreation) ---
const navItems: NavItem[] = [
  { name: "About", href: "/about" },
  {
    name: "Belief & Thinking",
    href: "#",
    title: "Belief & Thinking",
    description:
      "Sekolah Alam Indonesia percaya bahwa setiap anak adalah pribadi unik dengan potensi luar biasa. Di sinilah fondasi berpikir dan filosofi pendidikan SAI tumbuh—menjadi panduan dalam setiap langkah pembelajaran.",
    dropdownItems: [
      {
        label: "Fundamental Concept",
        href: "/belief-&-thinking/fundamental-concept",
        subItems: [
          { label: "Konsep Dasar" },
          { label: "Prinsip" },
          { label: "Pendekatan" },
          { label: "Model" },
          { label: "Sinergi Guru & Orang Tua" },
        ],
      },
      {
        label: "School Curriculum",
        href: "/belief-&-thinking/school-curriculum",
        subItems: [
          { label: "SAI KBTK" },
          { label: "SAI SD" },
          { label: "SAI SL" },
          { label: "SAI BLESS" },
          { label: "SAI IST" },
        ],
      },
      {
        label: "Quality Standard",
        href: "/belief-&-thinking/quality-standard",
      },
    ],
  },
  {
    name: "School of Life",
    href: "#",
    title: "School of Life",
    description:
      "Sekolah bukan sekadar ruang kelas, tapi tempat anak belajar menjalani hidup. Di sini mereka menemukan kemandirian, karakter, dan kreativitas melalui pengalaman nyata yang penuh makna.",
    dropdownItems: [
      { label: "PSB", href: "/school-of-life/psb" },
      {
        label: "Sekolah",
        href: "/school-of-life/sekolah",
        subItems: [
          { label: "SAI Cipedak" },
          { label: "SAI Cibinong" },
          { label: "SAI Studio Alam" },
          { label: "SAI Meruyung" },
          { label: "SAI Sukabumi" },
          { label: "SAI Palembang" },
          { label: "SAI Bengkulu" },
          { label: "SAI Pekanbaru" },
          { label: "SAI Edusport Rangkasbitung" },
        ],
      },
    ],
  },
  {
    name: "Impactful Action",
    href: "#",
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
    href: "#",
    title: "Insight & Solution",
    description:
      "Ruang berbagi gagasan dan solusi seputar pendidikan berbasis alam, karakter, dan kehidupan. Temukan inspirasi, metode belajar, serta praktik nyata untuk menumbuhkan anak yang bahagia, mandiri, dan selaras dengan alam.",
    dropdownItems: [
      {
        label: "Inspirasi",
        href: "/insight-&-solution/inspirasi",
        subItems: [
          { label: "Berita" },
          { label: "Artikel" },
          { label: "Opini" },
          { label: "Blog" },
        ],
      },
      {
        label: "Layanan",
        href: "#",
        subItems: [
          { label: "SAI EDU" },
          { label: "SAI CREATIVE" },
          { label: "SAI PUBLISHING" },
          { label: "SAI MART" },
          { label: "SAI “HEALTHY FOOD”" },
          { label: "SAI TRANS" },
          { label: "SAI FARM" },
          { label: "SAI WASTE MANAGEMENT" },
          { label: "SAI WAREHOUSE" },
          { label: "SAI CARBON TRADE" },
          { label: "SAI RESEARCH CENTER" },
        ],
      },
    ],
  },
  {
    name: "Collaborations",
    href: "#",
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
    name: "Let's Jump",
    href: "#",
    title: "Let's Jump",
    description:
      "Sekolah Alam Indonesia percaya bahwa pendidikan tidak bisa berjalan sendiri. Let's Jump mengajak setiap hati yang peduli—guru, orang tua, relawan, dan siapa pun—untuk melangkah bersama membangun masa depan yang lebih inklusif dan manusiawi.",
    dropdownItems: [
      {
        label: "Guru yang Menginspirasi",
        href: "/lets-jump/guru-yang-menginspirasi",
      },
      { label: "Orang Tua Peduli", href: "/lets-jump/orang-tua-peduli" },
      { label: "Inklusi Pendidikan", href: "/lets-jump/inklusi-pendidikan" },
      { label: "Relawan", href: "/lets-jump/relawan" },
    ],
  },
];

// --- Utility Functions ---

function splitIntoColumns(
  items: DropdownSubItem[],
  itemsPerColumn: number = 5,
): DropdownSubItem[][] {
  if (items.length <= itemsPerColumn) {
    return [items];
  }
  const columns: DropdownSubItem[][] = [];
  const numColumns = Math.ceil(items.length / itemsPerColumn);
  for (let i = 0; i < numColumns; i++) {
    const start = i * itemsPerColumn;
    const end = start + itemsPerColumn;
    columns.push(items.slice(start, end));
  }
  return columns;
}

// --- Components ---

// Memoized SubItemsRenderer: Only re-renders if the `subItems` array actually changes
const SubItemsRenderer = memo(function SubItemsRenderer({
  subItems,
}: {
  subItems: DropdownSubItem[];
}): JSX.Element {
  // Memoize column splitting so it doesn't run on every parent render
  const columns = useMemo(() => splitIntoColumns(subItems, 5), [subItems]);
  const isMultiColumn = columns.length > 1;

  if (!isMultiColumn) {
    return (
      <ul className="flex flex-col gap-2">
        {subItems.map((subItem) => (
          <li key={subItem.label} className="flex items-start">
            <div className="text-sm text-custom-gray-2 font-normal font-formata whitespace-nowrap">
              {subItem.label}
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="grid gap-8 auto-cols-max grid-flow-col">
      {columns.map((column, columnIndex) => (
        <ul key={columnIndex} className="flex flex-col gap-2">
          {column.map((subItem) => (
            <li key={subItem.label} className="flex items-start">
              <div className="text-sm text-custom-gray-2 font-normal font-formata whitespace-nowrap">
                {subItem.label}
              </div>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
});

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
  svgStrokeColorActive = "#0f172a"
}: NavbarProps) {
  const [lang, setLang] = useState("ID");
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [dropdownLeft, setDropdownLeft] = useState(0);

  const navItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const leaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Derived state: inexpensive check
  const hasActiveDropdown = useMemo(() => {
    return (
      hoveredItem !== null &&
      Boolean(navItems[hoveredItem]?.dropdownItems?.length)
    );
  }, [hoveredItem]);

  // Optimization: Calculate position specifically on Enter, not via useEffect observation.
  const handleMouseEnter = useCallback((index: number) => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
    }
    setHoveredItem(index);
    const current = navItemRefs.current[index];
    if (current) {
      const rect = current.getBoundingClientRect();
      setDropdownLeft(rect.left);
    }
  }, []);

  const handleMouseLeave = useCallback((e: React.MouseEvent) => {
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (!relatedTarget?.closest(".dropdown-menu")) {
      if (leaveTimeoutRef.current) {
        clearTimeout(leaveTimeoutRef.current);
      }
      leaveTimeoutRef.current = setTimeout(() => {
        setHoveredItem(null);
      }, 150);
    }
  }, []);

  // Optimization: Debounce resize listener to prevent layout thrashing
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        if (hoveredItem !== null && navItemRefs.current[hoveredItem]) {
          const rect =
            navItemRefs.current[hoveredItem]!.getBoundingClientRect();
          setDropdownLeft(rect.left);
        }
      }, 100); // 100ms debounce
    };

    window.addEventListener("resize", handleResize);

    // NOTE: Scroll listener removed. Since the navbar is `fixed`,
    // the horizontal position relative to viewport does not change on scroll.

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timeoutId);
    };
  }, [hoveredItem]);

  return (
    <nav className="w-full fixed top-0 left-0 right-0 z-50">
      <div
        className="w-full flex justify-center backdrop-filter backdrop-blur-xs bg-clip-padding transition-colors duration-300"
        style={{
          backgroundColor: hasActiveDropdown ? "white" : `color-mix(in srgb, var(--color-${color.replace("bg-", "")}) ${opacity}%, transparent)`,
        }}
      >
        <div className="w-full max-w-[1440px] px-6 py-4 flex items-center justify-between relative overflow-visible group/navbar">
          <Link
            href={"/"}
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
                ref={(element) => {
                  navItemRefs.current[index] = element;
                }}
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
                  <>
                    <div
                      className={`dropdown-menu fixed left-0 right-0 z-20 transition-all duration-200 ${
                        hoveredItem === index
                          ? "visible opacity-100 pointer-events-auto"
                          : "invisible opacity-0 pointer-events-none"
                      }`}
                      style={
                        {
                          top: "calc(100% - 4px)",
                          height: "20px",
                        } as React.CSSProperties
                      }
                      onMouseEnter={() => {
                        if (leaveTimeoutRef.current) {
                          clearTimeout(leaveTimeoutRef.current);
                        }
                        setHoveredItem(index);
                      }}
                      onMouseLeave={() => {
                        if (leaveTimeoutRef.current) {
                          clearTimeout(leaveTimeoutRef.current);
                        }
                        leaveTimeoutRef.current = setTimeout(() => {
                          setHoveredItem(null);
                        }, 150);
                      }}
                    />
                    <div
                      className={`dropdown-menu fixed left-0 right-0 z-20 bg-white shadow-2xl rounded-b-lg transition-all duration-200 ${
                        hoveredItem === index
                          ? "visible opacity-100 pointer-events-auto"
                          : "invisible opacity-0 pointer-events-none"
                      }`}
                      style={
                        {
                          top: "calc(100% + 0.2px)",
                          paddingTop: "1.5rem",
                          paddingBottom: "1.5rem",
                        } as React.CSSProperties
                      }
                      onMouseEnter={() => {
                        if (leaveTimeoutRef.current) {
                          clearTimeout(leaveTimeoutRef.current);
                        }
                        setHoveredItem(index);
                      }}
                      onMouseLeave={() => {
                        if (leaveTimeoutRef.current) {
                          clearTimeout(leaveTimeoutRef.current);
                        }
                        leaveTimeoutRef.current = setTimeout(() => {
                          setHoveredItem(null);
                        }, 150);
                      }}
                    >
                    <div
                      className="flex justify-center w-screen"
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
                                <span className="ml-1">→</span>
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
                  </>
                ) : null}
              </div>
            ))}
          </nav>
          <button
            type="button"
            data-state="Default"
            data-trailing-icon="false"
            className="h-10 inline-flex items-center gap-2 cursor-pointer focus:outline-none transition-colors duration-300"
            onClick={() => setLang(lang === "ID" ? "EN" : "ID")}
            aria-pressed={lang === "EN"}
          >
            {/* SVG Content Remains Unchanged */}
            <div className="self-stretch h-1 opacity-0 bg-Primary-Jingga-SAI-Jingga-SAI-500 rounded-[20px]" />
            <div className="inline-flex justify-start items-center gap-2">
              <div data-svg-wrapper="true" className="relative">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_40000001_1617)">
                    <path
                      d="M7 13.5C10.5899 13.5 13.5 10.5899 13.5 7C13.5 3.41015 10.5899 0.5 7 0.5C3.41015 0.5 0.5 3.41015 0.5 7C0.5 10.5899 3.41015 13.5 7 13.5Z"
                      stroke={hasActiveDropdown ? svgStrokeColorActive : svgStrokeColor}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M0.5 7H13.5"
                      stroke={hasActiveDropdown ? svgStrokeColorActive : svgStrokeColor}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.5 7C9.3772 9.37699 8.50168 11.6533 7 13.5C5.49832 11.6533 4.6228 9.37699 4.5 7C4.6228 4.62301 5.49832 2.34665 7 0.5C8.50168 2.34665 9.3772 4.62301 9.5 7V7Z"
                      stroke={hasActiveDropdown ? svgStrokeColorActive : svgStrokeColor}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_40000001_1617">
                      <rect width="14" height="14" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div
                className={`text-base font-normal font-formata leading-normal transition-colors duration-300 ${hasActiveDropdown ? textColor : activeTextColor}`}
              >
                {lang}
              </div>
            </div>
            <div className="w-1 h-1.5 opacity-0 bg-white" />
          </button>
        </div>
      </div>
    </nav>
  );
}
