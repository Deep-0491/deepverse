import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { CustomCursor } from '../components/CustomCursor';
import { Navbar } from '../components/Navbar';
import ResumeSection from '../components/ResumeSection';
import ContactSection from '../components/ContactSection';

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

    // 1. HERO PARALLAX (Active from 0 to 100vh scroll)
    const heroY = useTransform(scrollY, [0, vh], [0, vh * 0.4]);
    const heroOpacity = useTransform(scrollY, [0, vh], [1, 0]);
    const heroScale = useTransform(scrollY, [0, vh], [1, 0.9]);

    // We removed the intensive About parallax because it caused lag alongside heavy background CSS orbs.
    // Native document flow is 60fps locked.

    return (
        <main className="main-wrapper bg-[#121212] text-[#D7E2EA] font-sans relative flex flex-col">
            <CustomCursor />
            <Navbar />


            {/* 1. HERO SECTION - Lowest Layer */}
            <motion.div
                className="w-full relative z-0 origin-top h-[100vh]"
                style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
            >
                <HeroSection />
            </motion.div>

            {/* 2. ABOUT SECTION - Middle Layer natively scrolling over Hero */}
            <div className="w-full relative z-10 bg-[#0C0C0C] border-t border-[rgba(182,0,168,0.2)]">
                <AboutSection />
            </div>


            {/* 3. PROJECTS SECTION - Top Layer (Ends horizontal pin) */}
            <div id="project-container" className="relative z-20 w-full min-h-screen bg-[#E5E5E5] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
                <ProjectsSection />
            </div>

            {/* 4. POST-HORIZONTAL VERTICAL FLOW */}
            <ResumeSection />
            <ContactSection />

        </main>
    );
};

export default Home;
