import Image from "next/image"
import Link from "next/link"

export default function Navbar() {
    const navItems = [
        { name: "About", hasDropdown: false, href: "/about" },
        { name: "Belief & Thinking", hasDropdown: true, href: "#" },
        { name: "School of Life", hasDropdown: true , href: "#" },
        { name: "Impactful Action", hasDropdown: true, href: "#" },
        { name: "Insight & Solution", hasDropdown: true, href: "#" },
        { name: "Collaborations", hasDropdown: true, href: "#" },
        { name: "Lets Jump", hasDropdown: true, href: "#" }
    ]

    return (
        <div className="w-full flex justify-center items-center pt-7">
            <div className="backdrop-filter backdrop-blur-xs bg-custom-gray/60 bg-clip-padding border-1 border-white/13  rounded-xl shadow-lg p-4 flex w-full mx-5 gap-25 ">
                <Image width={492/1.5} height={94/1.5} draggable={false} src="/logo.gif" alt="Logo" className="ml-7 select-none" unoptimized={false}/>

                <nav className="flex items-center mt-2 gap-6">
                    {navItems.map((item, index) => (
                        <div key={index} className="relative group select-none">
                            <Link href={item.href} className="flex items-center gap-1 text-white hover:text-custom-jingga-SAI-500 font-formata font-medium transition-colors duration-200 relative">
                                <span className="relative">
                                    {item.name}
                                </span>
                                {/* Underline positioned at bottom of navbar */}
                                <span className="absolute left-0 bottom-[-32px] w-0 h-1.5 bg-custom-jingga-SAI-500 rounded-full transition-all duration-300 group-hover:w-full"></span>
                                {item.hasDropdown && (
                                    <svg 
                                        className="w-4 h-4 transition-transform duration-200" 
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
