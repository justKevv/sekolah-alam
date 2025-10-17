"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

type NavItem = {
    name: string
    href: string
    dropdownItems?: { label: string; href: string }[]
    title?: string
    description?: string
}

const navItems: NavItem[] = [
    { name: "About", href: "/about" },
    {
        name: "Belief & Thinking",
        href: "#",
        title: "Belief & Thinking",
        description: "Kami percaya bahwa setiap anak adalah pribadi unik dengan potensi luar biasa. Di sinilah fondasi berpikir dan filosofi pendidikan SAI tumbuh—menjadi panduan dalam setiap langkah pembelajaran.",
        dropdownItems: [
            { label: "Philosophy", href: "#" },
            { label: "Core Values", href: "#" },
            { label: "Learning Journey", href: "#" }
        ]
    },
    {
        name: "School of Life",
        href: "#",
        title: "School of Life",
        description: "Sekolah bukan sekadar ruang kelas, tapi tempat anak belajar menjalani hidup. Di sini mereka menemukan kemandirian, karakter, dan kreativitas melalui pengalaman nyata yang penuh makna.",
        dropdownItems: [
            { label: "Programs", href: "#" },
            { label: "Curriculum", href: "#" },
            { label: "Facilities", href: "#" }
        ]
    },
    {
        name: "Impactful Action",
        href: "#",
        dropdownItems: [
            { label: "Community Projects", href: "#" },
            { label: "Sustainability", href: "#" },
            { label: "Volunteering", href: "#" }
        ]
    },
    {
        name: "Insight & Solution",
        href: "#",
        title: "Insight & Solution",
        description: "Ruang berbagi gagasan dan solusi seputar pendidikan berbasis alam, karakter, dan kehidupan. Temukan inspirasi, metode belajar, serta praktik nyata untuk menumbuhkan anak yang bahagia, mandiri, dan selaras dengan alam.",
        dropdownItems: [
            { label: "Research", href: "#" },
            { label: "Workshops", href: "#" },
            { label: "Success Stories", href: "#" }
        ]
    },
    {
        name: "Collaborations",
        href: "#",
        dropdownItems: [
            { label: "Partnerships", href: "#" },
            { label: "Alliances", href: "#" },
            { label: "Support Us", href: "#" }
        ]
    },
    {
        name: "Lets Jump",
        href: "#",
        dropdownItems: [
            { label: "Admissions", href: "#" },
            { label: "Campus Visit", href: "#" },
            { label: "Contact", href: "#" }
        ]
    }
]

export default function Navbar() {
    const [lang, setLang] = useState("ID")
    const [hoveredItem, setHoveredItem] = useState<number | null>(null)
    const navItemRefs = useRef<(HTMLDivElement | null)[]>([])
    // Track the hovered item's viewport offset so the dropdown can span edge-to-edge.
    const [dropdownLeft, setDropdownLeft] = useState(0)
    const hasActiveDropdown = hoveredItem !== null && Boolean(navItems[hoveredItem]?.dropdownItems?.length)

    useEffect(() => {
        if (hoveredItem === null) return

        const updateDropdownPosition = () => {
            const current = navItemRefs.current[hoveredItem]
            if (current) {
                const rect = current.getBoundingClientRect()
                setDropdownLeft(rect.left)
            }
        }

        updateDropdownPosition()
        window.addEventListener("resize", updateDropdownPosition)
        window.addEventListener("scroll", updateDropdownPosition)

        return () => {
            window.removeEventListener("resize", updateDropdownPosition)
            window.removeEventListener("scroll", updateDropdownPosition)
        }
    }, [hoveredItem])

    return (
        <div className="w-full flex justify-center items-center px-0 fixed top-0 left-0 right-0 z-50" onMouseLeave={() => setHoveredItem(null)}>
            <div
                className={`backdrop-filter backdrop-blur-xs bg-clip-padding shadow-lg p-4 flex items-center justify-between w-full relative overflow-visible px-6 transition-colors duration-300 ${hasActiveDropdown ? "bg-white" : "bg-custom-gray/60"}`}
            >
                <div className="flex items-center overflow-hidden w-auto h-16 flex-shrink-0">
                    <Image
                        width={492}
                        height={94}
                        draggable={false}
                        src="/logo.gif"
                        alt="Logo"
                        className="object-contain object-center h-full w-auto"
                        unoptimized={false}
                    />
                </div>
                <nav className="flex-1 flex items-center justify-center min-w-0 relative">
                    {navItems.map((item, index) => (
                        <div
                            key={index}
                            ref={(element) => {
                                navItemRefs.current[index] = element
                            }}
                            className="relative select-none w-auto whitespace-nowrap group"
                            onMouseEnter={() => {
                                setHoveredItem(index)
                                const current = navItemRefs.current[index]
                                if (current) {
                                    const rect = current.getBoundingClientRect()
                                    setDropdownLeft(rect.left)
                                }
                            }}
                            onMouseLeave={() => setHoveredItem((prev) => (prev === index ? null : prev))}
                        >
                            <Link
                                href={item.href}
                                className={`flex items-center justify-center gap-1 font-formata font-normal transition-colors duration-200 px-4 rounded-full hover:bg-transparent w-auto text-base ${hasActiveDropdown ? "text-neutral-900" : "text-white"} hover:text-custom-jingga-SAI-500`}
                                aria-expanded={hoveredItem === index && !!item.dropdownItems?.length}
                            >
                                <span className="relative">
                                    {item.name}
                                    <span className="absolute left-0 top-full mt-8 w-0 h-1.5 rounded-full bg-custom-jingga-SAI-500 transition-all duration-300 group-hover:w-full"></span>
                                </span>
                                {item.dropdownItems?.length ? (
                                    <svg
                                        className={`w-4 h-4 transition-transform duration-200 ${hoveredItem === index ? "rotate-180" : ""}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                ) : null}
                            </Link>
                            {item.dropdownItems?.length ? (
                                <div
                                    className={`absolute top-full z-20 w-screen max-w-none bg-white py-6 shadow-2xl transition-all duration-200 pointer-events-none ${hoveredItem === index ? "visible opacity-100 translate-y-9 pointer-events-auto" : "invisible opacity-0 translate-y-6"}`}
                                    style={{ width: "100vw", left: `calc(-1 * ${dropdownLeft}px)` } as React.CSSProperties}
                                >
                                    <div className="flex justify-center items-center w-full px-8 gap-16 max-w-7xl mx-auto">
                                        {item.title && (
                                            <div className="w-80 inline-flex flex-col justify-center items-start gap-4">
                                                <div className="justify-center text-custom-blue-SAI-500 text-3xl font-normal font-['Formata'] leading-10">
                                                    {item.title}
                                                </div>
                                                {item.description && (
                                                    <div className="self-stretch justify-start text-custom-gray-description text-base font-normal font-['Formata'] leading-normal whitespace-pre-wrap">
                                                        {item.description}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                        <div className="flex flex-row flex-wrap gap-6 items-center px-4">
                                            {item.dropdownItems.map((dropdownItem) => (
                                                <Link
                                                    key={dropdownItem.label}
                                                    href={dropdownItem.href}
                                                    className="py-2 text-sm text-neutral-700 font-normal font-formata transition-colors duration-200 hover:text-custom-jingga-SAI-500 flex items-center"
                                                >
                                                    {dropdownItem.label}
                                                    <span className="ml-1">→</span>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    ))}
                </nav>
                <button
                    type="button"
                    data-state="Default"
                    data-trailing-icon="false"
                    className="h-10 px-2 inline-flex items-center gap-2 cursor-pointer focus:outline-none transition-colors duration-300"
                    onClick={() => setLang(lang === "ID" ? "EN" : "ID")}
                    aria-pressed={lang === "EN"}
                >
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
                                        stroke={hasActiveDropdown ? "#0f172a" : "white"}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M0.5 7H13.5"
                                        stroke={hasActiveDropdown ? "#0f172a" : "white"}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M9.5 7C9.3772 9.37699 8.50168 11.6533 7 13.5C5.49832 11.6533 4.6228 9.37699 4.5 7C4.6228 4.62301 5.49832 2.34665 7 0.5C8.50168 2.34665 9.3772 4.62301 9.5 7V7Z"
                                        stroke={hasActiveDropdown ? "#0f172a" : "white"}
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
                        <div className="flex justify-start items-center gap-2">
                            <div
                                className={`text-base font-normal font-['Formata'] leading-normal transition-colors duration-300 ${hasActiveDropdown ? "text-neutral-900" : "text-white"}`}
                            >
                                {lang}
                            </div>
                        </div>
                    </div>
                    <div className="w-1 h-1.5 opacity-0 bg-white" />
                </button>
            </div>
        </div>
    )
}
