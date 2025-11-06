

import React from 'react'
import project1 from '../images/proj5.png'
import project2 from '../images/proj6.png'

const About = () => {
    return (
        <section id="about" className='text-white px-4 sm:px-6 md:px-8 py-12 sm:py-16 lg:py-20'>
            {/* Section Heading */}
            <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 sm:mb-12 text-center md:text-left'>
                About <span className='text-emerald-300'>Me</span>
            </h2>

            {/* Top 3 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {/* Background */}
                <div className='border border-white /20 rounded-lg p-6
                transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-300/20'>
                    <h3 className='text-xl sm:text-2xl font-bold mb-2'>01. Background</h3>
                    <p className='text-white/60 mb-6 text-sm sm:text-base'>
                        I’m a passionate Front-End Developer skilled in HTML, CSS, Tailwind CSS, JavaScript, and React.
                        I enjoy building responsive, user-friendly websites that combine clean design with smooth functionality.
                        Always eager to learn and improve, I aim to create digital experiences that are both functional and engaging.
                    </p>
                    <div className="rounded-lg p-4 mb-4 border border-white/20 overflow-x-auto">
                        <code className='text-emerald-200/70 text-sm'>
                            const skills = [<br />
                            &nbsp;&nbsp;'JavaScript',<br />
                            &nbsp;&nbsp;'React',<br />
                            &nbsp;&nbsp;'HTML',<br />
                            &nbsp;&nbsp;'CSS',<br />
                            &nbsp;&nbsp;'TailwindCSS'<br />
                            ];
                        </code>
                    </div>
                </div>

                {/* Expertise */}
                <div className='border border-white /20 rounded-lg p-6
                transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-300/20'>
                    <h3 className='text-xl sm:text-2xl font-bold mb-2'>02. Expertise</h3>
                    <p className='text-white/60 text-sm sm:text-base'>
                        I specialize in building responsive and user-friendly web applications using Tailwind CSS,
                        JavaScript, and React.js. Experienced with creating clean UI designs and ensuring smooth functionality.
                    </p>
                    <div className="mt-4 relative border border-white/20 rounded-lg overflow-hidden h-40 sm:h-48 md:h-56">
                        <img
                            src={project1}
                            alt="project-1"
                            className='absolute inset-0 w-full h-full object-cover'
                        />
                    </div>
                </div>

                {/* Skills */}
                <div className="border border-white /20 rounded-lg p-6
                transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-300/20">
                    <h3 className='text-xl sm:text-2xl font-bold mb-2'>03. Skills</h3>
                    <p className="text-white/60 mb-4 text-sm sm:text-base">
                        I’m proficient in a wide range of technologies and constantly expanding my skill set
                        to stay at the forefront of web development.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="border border-white/20 rounded-lg p-3">
                            <h4 className='text-emerald-300 font-medium mb-2'>Frontend</h4>
                            <ul className='text-white/60 space-y-1 text-sm'>
                                <li>HTML</li>
                                <li>CSS</li>
                                <li>JavaScript</li>
                                <li>React.js</li>
                                <li>Tailwind CSS</li>
                            </ul>
                        </div>
                        <div className='border border-white/20 rounded-lg p-3'>
                            <h4 className='text-emerald-300 font-medium mb-2'>Backend</h4>
                            <ul className='text-white/60 space-y-1 text-sm'>
                                <li>Node.js</li>
                                <li>Express Js</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom 2 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-8">
                {/* Approach */}
                <div className="border border-white/20 rounded-lg p-6">
                    <div className="space-y-4">
                        <div>
                            <label className='block text-sm font-medium mb-1'>Front-end</label>
                            <div className='w-full bg-white/10 rounded-full h-2'>
                                <div className='bg-emerald-300 h-2 rounded-full' style={{ width: "90%" }} />
                            </div>
                        </div>
                        <div>
                            <label className='block text-sm font-medium mb-1'>Back-end</label>
                            <div className='w-full bg-white/10 rounded-full h-2'>
                                <div className='bg-emerald-300 h-2 rounded-full' style={{ width: "75%" }} />
                            </div>
                        </div>
                    </div>
                    <h3 className='text-xl sm:text-2xl font-bold mt-6 mb-2'>04. Approach</h3>
                    <p className='text-white/60 text-sm sm:text-base'>
                        I believe in writing clean, maintainable code and following best practices.
                        My approach involves understanding client needs, planning thoroughly,
                        and delivering high-quality solutions on time.
                    </p>
                </div>

                {/* Goals */}
                <div className="border border-white/20 rounded-lg p-6 flex flex-col gap-4">
                    <div className="relative border border-white/20 rounded-lg overflow-hidden h-40 sm:h-48">
                        <img src={project2} alt="project2" className='absolute inset-0 w-full h-full object-cover' />
                    </div>
                    <div>
                        <h3 className="text-xl sm:text-2xl font-bold mb-2">05. Goals</h3>
                        <p className='text-white/60 text-sm sm:text-base'>
                            My goal is to continue growing as a developer, tackling challenging projects,
                            and contributing to the tech community. I’m always excited to learn new technologies
                            and push the boundaries of what’s possible in web development.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
