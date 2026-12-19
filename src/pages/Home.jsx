import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import { ProjectsSection } from '../components/ProjectsSection';
import ProcessSection from '../components/ProcessSection';
import TechStackSection from '../components/TechStackSection';
import { CustomCursor } from '../components/CustomCursor';
import { Navbar } from '../components/Navbar';
import ResumeSection from '../components/ResumeSection';
import FaqSection from '../components/FaqSection';
import ContactSection from '../components/ContactSection';
import FooterSection from '../components/FooterSection';

const Home = () => {
    const { scrollY } = useScroll();
    const [vh, setVh] = useState(800);
    const [selectedService, setSelectedService] = useState('');
    const location = useLocation();

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setVh(window.innerHeight);
            const handleResize = () => setVh(window.innerHeight);
            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, []);

    useEffect(() => {
        if (location.hash) {
            const targetId = location.hash.replace('#', '');
            const scrollToHash = () => {
                const el = document.getElementById(targetId);
                if (el) {
                    const targetEl = el.closest('.pin-spacer') || el;
                    const top = window.scrollY + targetEl.getBoundingClientRect().top;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            };
            // Wait until GSAP ScrollTrigger finishes pin-spacer layout refresh
            const timer = setTimeout(scrollToHash, 550);
            return () => clearTimeout(timer);
        }
    }, [location.hash]);

    // 1. HERO PARALLAX (Active from 0 to 100vh scroll; hidden once completely scrolled out)
    const heroY = useTransform(scrollY, [0, vh], [0, vh * 0.4]);
    const heroOpacity = useTransform(scrollY, [0, vh], [1, 0]);
    const heroScale = useTransform(scrollY, [0, vh], [1, 0.9]);
    const heroVisibility = useTransform(scrollY, (v) => (v > vh * 1.05 ? 'hidden' : 'visible'));

    // We removed the intensive About parallax because it caused lag alongside heavy background CSS orbs.
    // Native document flow is 60fps locked.

    return (
        <main className="main-wrapper bg-[#121212] text-[#D7E2EA] font-sans relative flex flex-col">
            <CustomCursor />
            <Navbar />


            {/* 1. HERO SECTION - Lowest Layer */}
            <motion.div
                className="w-full relative z-0 origin-top h-[100vh] will-change-transform"
                style={{ y: heroY, opacity: heroOpacity, scale: heroScale, visibility: heroVisibility }}
            >
                <HeroSection />
            </motion.div>

            {/* 2. ABOUT SECTION - Middle Layer natively scrolling over Hero */}
            <div className="w-full relative z-10 bg-[#0C0C0C] border-t border-[rgba(182,0,168,0.2)]">
                <AboutSection />
            </div>

            {/* 3. SERVICES SECTION - What We Do */}
            <ServicesSection onSelectService={setSelectedService} />

            {/* 4. SELECTED WORK - Horizontal Pin Showcase */}
            <div id="project-container" className="relative z-20 w-full min-h-screen bg-[#E5E5E5] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
                <ProjectsSection />
            </div>

            {/* 5. OUR PROCESS - Alternating Left/Right Workflow */}
            <ProcessSection />

            {/* 6. TECHNOLOGIES - Interactive 3D Toolkit */}
            <TechStackSection />

            {/* 7. EXPERIENCE & RESUME */}
            <ResumeSection />

            {/* 8. FAQ */}
            <FaqSection />

            {/* 9. CONTACT */}
            <ContactSection selectedService={selectedService} />

            {/* 10. FOOTER */}
            <FooterSection onSelectService={setSelectedService} />

        </main>
    );
};

export default Home;
