import React from 'react';
import { HoverMenu } from './HoverMenu';

export const Navbar = () => {
    const handleLogoClick = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <>
            <button
                type="button"
                aria-label="Scroll to top"
                className="fixed top-6 left-6 sm:left-10 md:top-8 z-[100] flex items-center gap-2 pointer-events-auto mix-blend-difference text-white bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-white rounded-sm"
                onClick={handleLogoClick}
            >
                <img
                    src="/logo.png"
                    alt="Deepverse Logo"
                    className="h-[30px] sm:h-[40px] md:h-[50px] w-auto object-contain cursor-none transform origin-left hover:scale-105 transition-transform duration-300 filter brightness-0 invert"
                />
            </button>

            <HoverMenu />
        </>
    );
};
