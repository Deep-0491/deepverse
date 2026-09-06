import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { GlitchText } from './GlitchText';
import { ContactButton } from './ContactButton';
import { HoverMenu } from './HoverMenu';

export const HeroSection = () => {
    return (
        <section className="h-screen w-full flex flex-col relative overflow-x-clip px-6 md:px-10 bg-[#0C0C0C]">
            {/* Navbar */}
            <FadeIn delay={0} y={-20} className="w-full flex justify-between items-start pt-6 md:pt-8 z-50">
                <img src="/logo.png" alt="Deepverse Logo" className="h-[40px] sm:h-[50px] md:h-[60px] w-auto object-contain cursor-none transform origin-left hover:scale-105 transition-transform duration-300" />
                <HoverMenu />
            </FadeIn>

            {/* Hero Heading */}
            <div className="flex-1 flex flex-col justify-center w-full relative z-10">
                <div className="overflow-hidden w-full">
                    <FadeIn delay={0.15} y={40} className="w-full">
                        <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[11vw] sm:text-[12vw] md:text-[13vw] lg:text-[14.5vw] mt-6 sm:mt-4 md:-mt-5 relative z-40">
                            <GlitchText text="Hi, i'm deep" />
                        </h1>
                    </FadeIn>
                </div>
            </div>



            {/* Hero Portrait */}
            <FadeIn delay={0.6} y={30} className="absolute left-1/2 -translate-x-1/2 z-30 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-none">
                <Magnet className="w-full pointer-events-auto flex items-end justify-center">
                    <img src="/deepu-removebg-preview.png" alt="Deep Portrait" className="w-full h-auto object-cover" />
                </Magnet>
            </FadeIn>
        </section>
    );
};
