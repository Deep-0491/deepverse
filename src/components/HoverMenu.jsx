import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const HoverMenu = () => {
    const [isHovered, setIsHovered] = useState(false);

    const menuItems = [
        { name: "HOME", link: "hero" },
        { name: "ABOUT ME", link: "about" },
        { name: "SERVICES", link: "services" },
        { name: "PROJECTS", link: "projects-horizontal-track" },
        { name: "PROCESS", link: "process" },
        { name: "TECH", link: "tech" },
        { name: "RESUME", link: "resume" },
        { name: "FAQ", link: "faq" },
        { name: "CONTACT", link: "contact" }
    ];

    return (
        <div
            className={`menu-container fixed top-6 right-6 sm:right-10 md:top-8 flex flex-col items-end text-white font-bold uppercase text-sm md:text-base lg:text-lg tracking-tight leading-snug cursor-none z-[100] pointer-events-auto ${
                isHovered ? 'sm:mix-blend-difference' : 'mix-blend-difference'
            }`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div
                onClick={() => setIsHovered((prev) => !prev)}
                className="flex items-center gap-1.5 pb-2 pointer-events-auto"
            >
                <span>MENU</span>
                <span className="text-xs md:text-sm lg:text-base mt-0.5">❖</span>
            </div>

            <div
                className={`absolute top-full right-0 flex flex-col items-end gap-1.5 ${
                    isHovered
                        ? 'pointer-events-auto bg-[#0C0C0C]/95 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/15 shadow-2xl sm:pointer-events-none sm:bg-transparent sm:backdrop-blur-none sm:p-0 sm:border-0 sm:shadow-none'
                        : 'pointer-events-none'
                }`}
            >
                <AnimatePresence>
                    {isHovered && menuItems.map((item, idx) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, y: -20, rotateX: -30 }}
                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                            exit={{ opacity: 0, y: -20, rotateX: -30 }}
                            transition={{
                                duration: 0.3,
                                delay: idx * 0.04,
                                type: "spring",
                                stiffness: 300,
                                damping: 20
                            }}
                            className="pointer-events-auto whitespace-nowrap sm:mix-blend-difference hover:mix-blend-normal hover:text-[#B600A8] transition-colors duration-200"
                            style={{ transformOrigin: 'top right', cursor: 'grab' }}
                            onClick={() => {
                                setIsHovered(false);
                                if (item.link === "hero") {
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                    return;
                                }
                                const section = document.getElementById(item.link);
                                if (section) {
                                    const targetEl = section.closest('.pin-spacer') || section;
                                    const top = window.scrollY + targetEl.getBoundingClientRect().top;
                                    window.scrollTo({ top, behavior: 'smooth' });
                                }
                            }}
                        >
                            {item.name}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};
