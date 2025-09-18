

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion';
import proj1 from '../images/proj9.png';
import proj2 from '../images/proj11.png';
import proj3 from '../images/proj12.png';
import { FaGithub } from "react-icons/fa";
import { HiOutlineExternalLink } from 'react-icons/hi';
import { FiChevronDown } from 'react-icons/fi';

const projects = [
    {
        title: "Ecommerce Digital Products",
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        devstack: "MongoDB, Express, React, Node.js",
        link: '#',
        git: "#",
        src: proj1,
        type: "full stack"
    },
    {
        title: "Portfolio Website",
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        devstack: "React, TailwindCSS",
        link: '#',
        git: "#",
        src: proj3,
        type: "frontend"
    },
    {
        title: "Interactive E-Learning Platform",
        desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        devstack: "MongoDB, Express, React, Node.js",
        link: '#',
        git: "#",
        src: proj2,
        type: "full stack"
    }
];

const Portfolio = () => {
    const [expandedIndex, setExpandedIndex] = useState(null);

    const toggleExpand = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <div className='text-white py-16 md:py-32 lg:py-40' id="portfolio">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-12 md:mb-16'>
                    Selected <span className='text-emerald-300'>Projects</span>
                </h2>

                <div className="space-y-6 md:space-y-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className='bg-white/5 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300'
                        >
                            {/* Header */}
                            <div
                                className="p-4 sm:p-6 flex justify-between items-center cursor-pointer bg-black/20 border border-white/10"
                                onClick={() => toggleExpand(index)}
                            >
                                <h3 className='text-lg sm:text-xl md:text-2xl font-semibold'>{project.title}</h3>
                                <div className="flex items-center space-x-2 sm:space-x-4">
                                    <span className='text-xl sm:text-2xl md:text-3xl font-light text-emerald-300'>
                                        0{index + 1}
                                    </span>
                                    <FiChevronDown
                                        className={`w-5 h-5 sm:w-6 sm:h-6 transform transition-transform ${expandedIndex === index ? 'rotate-180' : ""}`}
                                    />
                                </div>
                            </div>

                            {/* Expandable Content */}
                            <AnimatePresence>
                                {expandedIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className='px-4 sm:px-6 pb-6 bg-black/20 border border-white/10'
                                    >
                                        <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                                            <img
                                                src={project.src}
                                                alt={project.title}
                                                className='w-full md:w-1/2 h-48 sm:h-56 md:h-64 object-cover rounded-lg'
                                            />
                                            <div className="flex-1">
                                                <p className='text-white/70 mb-3 sm:mb-4 text-sm sm:text-base'>{project.desc}</p>
                                                <p className='text-emerald-400/70 font-medium mb-3 sm:mb-4 capitalize text-sm sm:text-base'>{project.type}</p>

                                                <div className="flex items-center space-x-4 text-xl">
                                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className='text-emerald-400 hover:text-blue-300 transition-colors'>
                                                        <HiOutlineExternalLink />
                                                    </a>
                                                    <a href={project.git} target="_blank" rel="noopener noreferrer" className='text-emerald-400 hover:text-blue-300 transition-colors'>
                                                        <FaGithub />
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Portfolio;
