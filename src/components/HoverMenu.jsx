import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const HoverMenu = () => {
    const [isHovered, setIsHovered] = useState(false);

    const menuItems = [
        { name: "ABOUT ME", link: "about" },
        { name: "PROJECTS", link: "projects-horizontal-track" },
        { name: "TECH", link: "tech" },
        { name: "RESUME", link: "resume" },
        { name: "CONTACT", link: "contact" }
    ];

    return (
        <div
            className="menu-container relative flex flex-col items-end text-white font-bold uppercase text-sm md:text-base lg:text-lg tracking-tight leading-snug cursor-none z-50"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="flex items-center gap-1.5 pb-2 mix-blend-difference pointer-events-auto">
                <span>MENU</span>
                <span className="text-xs md:text-sm lg:text-base mt-0.5">❖</span>
            </div>

            <div className="absolute top-full right-0 flex flex-col items-end gap-1.5 pointer-events-none">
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
                            className="pointer-events-auto mix-blend-difference hover:mix-blend-normal hover:text-[#B600A8] transition-colors duration-200"
                            style={{ transformOrigin: 'top right', cursor: 'grab' }}
                            onClick={() => {
                                const section = document.getElementById(item.link);
                                if (section) {
                                    section.scrollIntoView({ behavior: 'smooth' });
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
