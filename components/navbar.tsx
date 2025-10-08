"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const navItems = [
        { name: "About", hasDropdown: false, href: "/about" },
        { name: "Belief & Thinking", hasDropdown: true, href: "#" },
        { name: "School of Life", hasDropdown: true , href: "#" },
        { name: "Impactful Action", hasDropdown: true, href: "#" },
        { name: "Insight & Solution", hasDropdown: true, href: "#" },
        { name: "Collaborations", hasDropdown: true, href: "#" },
        { name: "Lets Jump", hasDropdown: true, href: "#" }
    ]

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    return (
        <div className="w-full flex justify-center items-center pt-4 sm:pt-7 px-2 sm:px-0">
            <div className="backdrop-filter backdrop-blur-xs bg-custom-gray/60 bg-clip-padding border-1 border-white/13 rounded-xl shadow-lg p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center w-full mx-2 sm:mx-5 relative overflow-hidden">
                {/* Header with logo and mobile menu button */}
                <div className="flex justify-between items-center w-full lg:w-auto lg:flex-shrink-0">
                    <Image
                        width={328}
                        height={62.67}
                        draggable={false}
                        src="/logo.gif"
                        alt="Logo"
                        className="ml-2 sm:ml-7 select-none w-auto h-12 sm:h-16"
                        unoptimized={false}
                    />

                    {/* Mobile menu button */}
                    <button
                        onClick={toggleMenu}
                        className="lg:hidden text-white hover:text-custom-jingga-SAI-500 transition-colors duration-200 p-2"
                        aria-label="Toggle navigation menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Navigation */}
                <nav className={`${
                    isMenuOpen ? 'flex' : 'hidden'
                } lg:flex flex-col lg:flex-row items-start lg:items-center lg:justify-center mt-4 lg:mt-0 gap-2 lg:gap-6 w-full lg:w-auto lg:mx-auto`}>
                    {navItems.map((item, index) => (
                        <div key={index} className="group select-none w-full lg:w-auto">
                            <Link
                                href={item.href}
                                className="flex items-center justify-between lg:justify-center gap-1 text-white hover:text-custom-jingga-SAI-500 font-formata font-medium transition-colors duration-200 py-2 lg:py-0 px-2 lg:px-4 rounded lg:rounded-full hover:bg-white/10 lg:hover:bg-transparent w-full lg:w-auto text-sm sm:text-base"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <span className="relative">
                                    {item.name}
                                    <span className="absolute left-0 top-full mt-6 lg:mt-8 w-0 h-0.5 lg:h-1.5 rounded-full bg-custom-jingga-SAI-500 transition-all duration-300 group-hover:w-full"></span>
                                </span>
                                {item.hasDropdown && (
                                    <svg
                                    className="w-4 h-4 transition-transform duration-200 lg:group-hover:rotate-180"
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
            </div>
        </div>
    )
}
