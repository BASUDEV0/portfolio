

import React from 'react'
import {
    AiFillGithub,
    AiOutlineTwitter,
    AiFillFacebook,
    AiFillInstagram,
} from 'react-icons/ai'
import { FaTelegramPlane } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer className="py-12 sm:py-16 bg-black/90" id="contact">
            <div className="max-w-6xl mx-auto px-4">
                {/* Contact Info */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                    <div>
                        <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white/50">
                            Get in <span className="text-gray-400">Touch</span>
                        </h2>

                        <a
                            className="block text-xl sm:text-2xl md:text-4xl lg:text-5xl font-semibold text-white underline decoration-gray-400 decoration-2 underline-offset-4 hover:decoration-gray-200 transition duration-300"
                            href="mailto:basudevtiwari027@gmail.com"
                        >
                            basudevtiwari027@gmail.com
                        </a>

                        <div className="text-white/60 mt-8">
                            <p className="text-base sm:text-lg mb-1">Phone</p>
                            <a
                                href="tel:+919027762011"
                                className="text-lg sm:text-xl md:text-2xl font-semibold underline decoration-gray-400 decoration-2 underline-offset-4 hover:decoration-gray-200 transition duration-300"
                            >
                                +91 (0) 9027762011
                            </a>
                        </div>
                    </div>
                </div>

                {/* Big Background Name */}
                <div className="relative z-10 text-center mt-12 py-8">
                    {/* Desktop */}
                    <h1 className="hidden md:block text-7xl lg:text-[10rem] xl:text-[12rem] font-bold text-white opacity-10">
                        Basudev Tiwari
                    </h1>
                    {/* Mobile */}
                    <h1 className="md:hidden text-5xl sm:text-6xl font-bold text-white opacity-10 leading-tight">
                        Basudev <br /> Tiwari
                    </h1>
                </div>

                {/* Bottom Row */}
                <div className="relative mt-8 sm:mt-12 flex flex-col sm:flex-row justify-between items-center gap-6">
                    <p className="text-gray-400 text-sm sm:text-base">
                        © 2025. All rights reserved.
                    </p>
                    <ul className="flex gap-4 sm:gap-6 flex-wrap justify-center">
                        <a
                            href="https://github.com"
                            aria-label="GitHub"
                            className="text-gray-200 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full hover:bg-white/10 transition"
                        >
                            <AiFillGithub size={24} />
                        </a>
                        <a
                            href="https://twitter.com"
                            aria-label="Twitter"
                            className="text-gray-200 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full hover:bg-white/10 transition"
                        >
                            <AiOutlineTwitter size={24} />
                        </a>
                        <a
                            href="https://facebook.com"
                            aria-label="Facebook"
                            className="text-gray-200 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full hover:bg-white/10 transition"
                        >
                            <AiFillFacebook size={24} />
                        </a>
                        <Link
                            to="https:/instagram.com"
                            aria-label="Instagram"
                            className="text-gray-200 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full hover:bg-white/10 transition"
                        >
                            <AiFillInstagram size={24} />
                        </Link>
                    </ul>
                </div>
            </div>
        </footer>
    )
}

export default Footer
