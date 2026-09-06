import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { CustomCursor } from '../components/CustomCursor';

const Home = () => {
    const { scrollY } = useScroll();
    const [vh, setVh] = useState(800);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setVh(window.innerHeight);
            const handleResize = () => setVh(window.innerHeight);
            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, []);

    // Standard deep parallax (Moves significantly slower than scroll)
    // As we scroll down 1000px, Hero moves down 400px (so it goes up visually, but at 60% speed)
    const heroY = useTransform(scrollY, [0, vh * 1.5], [0, vh * 0.6]);
    const heroOpacity = useTransform(scrollY, [0, vh], [1, 0.1]);
    const heroScale = useTransform(scrollY, [0, vh], [1, 0.9]);

    return (
        <main className="main-wrapper bg-[#0C0C0C] text-[#D7E2EA] font-sans relative">
            <CustomCursor />

            {/* HERO WRAPPER - Cinematic Depth Parallax */}
            <motion.div
                className="w-full relative z-0 origin-top"
                style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
            >
                <HeroSection />
            </motion.div>

            {/* ABOUT WRAPPER - Native Flow, glides over the parallaxed hero natively */}
            <div className="relative z-10 w-full min-h-screen bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[60px] md:rounded-t-[80px] shadow-[0_-15px_40px_rgba(0,0,0,0.6)]">
                <AboutSection />
            </div>
        </main>
    );
};

export default Home;
