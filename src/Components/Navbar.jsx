

import React, { useState } from 'react'
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai'

const navlinks = [
    { title: "About", path: "#about" },
    { title: "Portfolio", path: "#portfolio" },
    { title: "Stack", path: "#stack" },
    { title: "Contact", path: "#contact" }, // fixed path
]

const Navbar = () => {
    const [nav, setNav] = useState(false)

    const toggleNav = () => {
        setNav(!nav)
    }
    const closeNav = () => {
        setNav(false)
    }

    return (
        <div className="z-50 fixed top-0 left-0 w-full text-white font-bold">
            {/* Desktop Navbar */}
            <div className="hidden md:flex items-center justify-center mt-6">
                <div className="border border-white/20 backdrop-blur-3xl rounded-3xl px-6 py-3">
                    <ul className="flex flex-row space-x-8 text-sm sm:text-base md:text-lg">
                        {navlinks.map((link, index) => (
                            <li key={index}>
                                <a
                                    href={link.path}
                                    className="hover:text-emerald-300 transition duration-300 ease-in-out"
                                >
                                    {link.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Mobile Toggle */}
            <div
                onClick={toggleNav}
                className="md:hidden absolute top-5 right-6 cursor-pointer p-2 rounded border border-white/50 bg-black/40 text-white z-50"
            >
                {nav ? <AiOutlineClose size={28} /> : <AiOutlineMenu size={28} />}
            </div>

            {/* Mobile Menu */}
            <div
                className={`fixed inset-0 bg-black/70 backdrop-blur-sm transform transition-transform duration-300 ${nav ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <ul className="flex flex-col items-center justify-center space-y-8 h-full">
                    {navlinks.map((link, index) => (
                        <li key={index}>
                            <a
                                href={link.path}
                                onClick={closeNav}
                                className="text-3xl sm:text-4xl font-semibold hover:text-emerald-300 transition"
                            >
                                {link.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default Navbar
