import React from 'react';
import { motion } from 'framer-motion';

// Import newly provided assets from src/assets
import DeepResume from '../assets/deep(resume).jpg';
import DeepPhoto from '../assets/deepya(photo).png';

const ResumeSection = () => {

    return (
        <section id="resume" className="w-full min-h-[100vh] flex flex-col relative z-30 bg-[#F5F5F5] overflow-hidden">

            {/* Top Center: Unified Heading Cluster */}
            <div className="w-full flex flex-col items-center justify-center pt-24 pb-8 md:pb-12 z-20 relative px-6 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-7xl lg:text-8xl font-sans font-black tracking-tighter text-[#0C0C0C] leading-none mb-3"
                >
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7621B0] to-[#FF007F]">Resume</span>
                </motion.h2>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="uppercase tracking-[0.3em] text-[#0C0C0C]/60 text-xs md:text-sm font-bold bg-white/50 px-6 py-2 rounded-full border border-black/5"
                >
                    My Professional Journey
                </motion.div>
            </div>

            {/* Bottom Split Layout */}
            <div className="w-full flex-grow flex flex-col md:flex-row relative z-20 px-4 md:px-10 lg:px-20 pb-16 items-start justify-center gap-8 md:gap-0">

                {/* Left Side: Enlarged Resume Output */}
                <div className="w-full md:w-[50%] flex flex-col items-center justify-start z-20">

                    {/* Resume Source Image Layout - Removed strict VH binds, returning to natural scaled aspect ratio */}
                    <div className="w-full max-w-[95%] sm:max-w-[85%] md:max-w-[700px] rounded-[1rem] bg-white overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] relative group border border-black/5">
                        <img
                            src={DeepResume}
                            alt="Deep Official Resume"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto object-contain hover:scale-[1.02] transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-1/6 bg-gradient-to-t from-black/10 to-transparent pointer-events-none"></div>
                    </div>

                    <a
                        href={DeepResume} download="Deep_Resume.jpg"
                        className="flex items-center gap-2 group border border-black/20 px-8 py-3 rounded-full cursor-pointer hover:border-[#B600A8] bg-white hover:bg-[#B600A8]/10 transition-all duration-300 shadow-sm mt-8"
                    >
                        <span className="text-sm font-bold uppercase tracking-widest text-[#0C0C0C] group-hover:text-[#B600A8] transition-colors">Download CV</span>
                        <span className="text-[#0C0C0C]/50 group-hover:text-[#B600A8]">↓</span>
                    </a>

                </div>

                {/* Right Side: Suit Photo */}
                <div className="w-full md:w-[50%] flex items-start justify-center relative min-h-[50vh] md:min-h-0 z-10 group mt-10 md:mt-0">

                    {/* SUIT PHOTO - Exactly matching the structural dimensions of the left CV container to ensure 1:1 parity for the user's A4 crop */}
                    <div className="w-full max-w-[95%] sm:max-w-[85%] md:max-w-[700px] rounded-[1rem] bg-white overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] relative group border border-black/5 z-20">
                        <img
                            src={DeepPhoto}
                            alt="Deep in Suit"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto object-contain origin-bottom filter grayscale hover:grayscale-0 hover:scale-[1.02] transition-all duration-[1s] ease-out"
                        />
                    </div>

                    {/* Pre-feathered Ambient Background Effects */}
                    <div className="absolute top-[8%] right-[6%] w-72 h-72 rounded-full opacity-25 z-0 transform-gpu transition-opacity duration-700 group-hover:opacity-45 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.55) 0%, transparent 70%)' }}></div>
                    <div className="absolute bottom-[15%] left-[3%] w-80 h-80 rounded-full opacity-20 z-0 transform-gpu transition-opacity duration-700 group-hover:opacity-35 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,0,127,0.5) 0%, transparent 70%)' }}></div>

                    {/* Vertical Side Text */}
                    <div className="absolute top-1/4 right-0 z-20 hidden lg:block select-none pointer-events-none">
                        <p className="text-[#0C0C0C]/20 uppercase tracking-[0.4em] text-xs font-bold rotate-90 origin-right translate-y-10 group-hover:text-[#B600A8] transition-colors duration-700">
                            DEEPVERSE.INTL
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ResumeSection;
