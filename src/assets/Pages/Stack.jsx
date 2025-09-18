

import React, { useEffect } from 'react'
import { SiFramer, SiFigma, SiReact, SiNodedotjs } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const stackItems = [
    {
        id: 1,
        name: "Framer",
        icon: <SiFramer size={70} className="sm:size-20 md:size-24" />,
        color: "text-emerald-200"
    },
    {
        id: 2,
        name: "Figma",
        icon: <SiFigma size={70} className="sm:size-20 md:size-24" />,
        color: "text-emerald-200"
    },
    {
        id: 3,
        name: "React",
        icon: <SiReact size={70} className="sm:size-20 md:size-24" />,
        color: "text-emerald-200"
    },
    {
        id: 4,
        name: "Node.js",
        icon: <SiNodedotjs size={70} className="sm:size-20 md:size-24" />,
        color: "text-emerald-200"
    },
    {
        id: 5,
        name: "LinkedIn",
        icon: <FaLinkedin size={70} className="sm:size-20 md:size-24" />,
        color: "text-emerald-200"
    }
]

const Stack = () => {
    const controls = useAnimation()
    const [ref, inView] = useInView({
        threshold: 0.1,
    })

    useEffect(() => {
        if (inView) {
            controls.start("visible")
        } else {
            controls.start("hidden")
        }
    }, [controls, inView])

    return (
        <section
            className="py-16 sm:py-24 lg:py-32 max-w-6xl mx-auto text-center px-4"
            id="stack"
        >
            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-gray-100 font-bold mb-12 sm:mb-16">
                My Stack
            </h2>

            {/* Grid Layout */}
            <div
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8 place-items-center"
                ref={ref}
            >
                {stackItems.map((item, index) => (
                    <motion.div
                        key={item.id}
                        custom={index}
                        initial="hidden"
                        animate={controls}
                        variants={{
                            hidden: (index) => ({
                                opacity: 0,
                                y: index % 2 === 0 ? -80 : 80,
                            }),
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 1.2 },
                            },
                        }}
                        className="bg-white/10 flex flex-col items-center justify-center 
                       w-28 h-28 sm:w-40 sm:h-40 md:w-48 md:h-48 
                       rounded-xl p-3 sm:p-4 shadow-lg hover:shadow-2xl 
                       transition-shadow duration-300"
                    >
                        <div className={`mb-3 sm:mb-4 ${item.color}`}>
                            {item.icon}
                        </div>
                        <p className="text-white/80 text-sm sm:text-base md:text-lg font-medium">
                            {item.name}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}

export default Stack
