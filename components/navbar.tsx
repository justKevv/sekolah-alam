"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
    const navItems = [
        { name: "About", hasDropdown: false, href: "/about" },
        { name: "Belief & Thinking", hasDropdown: true, href: "#" },
        { name: "School of Life", hasDropdown: true, href: "#" },
        { name: "Impactful Action", hasDropdown: true, href: "#" },
        { name: "Insight & Solution", hasDropdown: true, href: "#" },
        { name: "Collaborations", hasDropdown: true, href: "#" },
        { name: "Lets Jump", hasDropdown: true, href: "#" }
    ]

    const [lang, setLang] = useState("ID")

    return (
        <div className="w-full flex justify-center items-center px-0">
            <div className="backdrop-filter backdrop-blur-xs bg-custom-gray/60 bg-clip-padding shadow-lg p-4 flex items-center justify-between w-full relative overflow-hidden px-6">
                <div className="flex items-center overflow-hidden w-auto h-16 flex-shrink-0">
                    <Image
                        width={292}
                        height={94}
                        draggable={false}
                        src="/logo.gif"
                        alt="Logo"
                        className="object-cover object-center"
                        unoptimized={false}
                    />
                </div>
                <nav className="flex-1 flex items-center justify-center min-w-0">
                    {navItems.map((item, index) => (
                        <div key={index} className="group select-none w-auto whitespace-nowrap">
                            <Link
                                href={item.href}
                                className="flex items-center justify-center gap-1 text-white hover:text-custom-jingga-SAI-500 font-formata font-normal transition-colors duration-200 px-4 rounded-full hover:bg-transparent w-auto text-base"
                            >
                                <span className="relative">
                                    {item.name}
                                    <span className="absolute left-0 top-full mt-8 w-0 h-1.5 rounded-full bg-custom-jingga-SAI-500 transition-all duration-300 group-hover:w-full"></span>
                                </span>
                                {item.hasDropdown && (
                                    <svg
                                        className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                )}
                            </Link>
                        </div>
                    ))}
                </nav>
                <button
                    type="button"
                    data-state="Default"
                    data-trailing-icon="false"
                    className="h-10 px-2 inline-flex items-center gap-2 cursor-pointer focus:outline-none"
                    onClick={() => setLang(lang === "ID" ? "EN" : "ID")}
                    aria-pressed={lang === "EN"}
                    aria-label={lang === "ID" ? "Switch language to English" : "Switch language to Indonesian"}
                >
                    <div className="self-stretch h-1 opacity-0 bg-Primary-Jingga-SAI-Jingga-SAI-500 rounded-[20px]" />
                    <div className="inline-flex justify-start items-center gap-2">
                        <div data-svg-wrapper="true" className="relative">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_40000001_1617)">
                                    <path d="M7 13.5C10.5899 13.5 13.5 10.5899 13.5 7C13.5 3.41015 10.5899 0.5 7 0.5C3.41015 0.5 0.5 3.41015 0.5 7C0.5 10.5899 3.41015 13.5 7 13.5Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M0.5 7H13.5" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M9.5 7C9.3772 9.37699 8.50168 11.6533 7 13.5C5.49832 11.6533 4.6228 9.37699 4.5 7C4.6228 4.62301 5.49832 2.34665 7 0.5C8.50168 2.34665 9.3772 4.62301 9.5 7V7Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_40000001_1617">
                                        <rect width="14" height="14" fill="white" />
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                        <div className="flex justify-start items-center gap-2">
                            <div className="text-white text-base font-normal font-['Formata'] leading-normal">{lang}</div>
                        </div>
                    </div>
                    <div className="w-1 h-1.5 opacity-0 bg-white" />
                </button>
            </div>
        </div>
    )
}
