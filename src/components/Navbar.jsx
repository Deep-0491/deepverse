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
        <header className="fixed top-0 left-0 w-full px-6 py-6 sm:px-10 md:py-8 z-[100] flex justify-between items-center pointer-events-none mix-blend-difference text-white">
            <div
                className="flex items-center gap-2 pointer-events-auto"
                onClick={handleLogoClick}
            >
                <img
                    src="/logo.png"
                    alt="Deepverse Logo"
                    className="h-[30px] sm:h-[40px] md:h-[50px] w-auto object-contain cursor-none transform origin-left hover:scale-105 transition-transform duration-300 filter brightness-0 invert"
                />
            </div>

            <div className="pointer-events-auto flex items-center gap-4">
                <HoverMenu />
            </div>
        </header>
    );
};
