import React from 'react';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { GlitchText } from './GlitchText';

export const HeroSection = () => {
    const scrollToSection = (id) => {
        const section = document.getElementById(id);
        if (section) {
            const targetEl = section.closest('.pin-spacer') || section;
            const top = window.scrollY + targetEl.getBoundingClientRect().top;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="min-h-screen sm:h-screen w-full flex flex-col justify-between sm:justify-start relative overflow-x-clip px-6 md:px-10 pb-5 sm:pb-0 bg-[#0C0C0C]">

            {/* Top Studio Positioning & Headlines */}
            <div className="pt-18 sm:pt-24 md:pt-20 w-full flex flex-col items-center text-center relative z-40 pointer-events-none">
                <FadeIn delay={0.1} y={16} className="pointer-events-auto flex flex-col items-center">
                    <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1 rounded-full border border-white/15 bg-white/[0.04] mb-2 sm:mb-3">
                        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF007F]">
                            Welcome to DeepVerse
                        </span>
                        <span className="text-white/30 text-[10px] hidden sm:inline">•</span>
                        <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D7E2EA]/75 hidden sm:inline">
                            Web Development · Full-Stack Solutions · UI/UX Design
                        </span>
                    </div>

                    <h2 className="text-base sm:text-2xl md:text-3xl font-bold tracking-tight text-white leading-tight max-w-2xl">
                        We Build Digital Experiences That Work.
                    </h2>
                    <p className="text-[10.5px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.22em] text-[#D7E2EA]/70 mt-1">
                        Designed. Developed. Engineered.
                    </p>
                </FadeIn>
            </div>

            {/* Hero Giant Heading */}
            <div className="mt-4 sm:mt-0 sm:flex-1 flex flex-col justify-center w-full relative z-10 sm:-mt-8">
                <div className="overflow-hidden w-full">
                    <FadeIn delay={0.15} y={40} className="w-full">
                        <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[11vw] sm:text-[12vw] md:text-[13vw] lg:text-[14.5vw] relative z-40">
                            <GlitchText text="Hi, i'm deep" />
                        </h1>
                    </FadeIn>
                </div>
            </div>

            {/* Hero Portrait */}
            <FadeIn delay={0.6} y={30} className="relative mx-auto my-2 sm:my-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2 z-30 w-[195px] sm:w-[350px] md:w-[430px] lg:w-[500px] sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-none">
                <Magnet className="w-full pointer-events-auto flex items-end justify-center">
                    <img
                        src="/deepu-removebg-preview.png"
                        alt="Deep Portrait"
                        decoding="async"
                        fetchPriority="high"
                        className="w-full h-auto object-cover"
                    />
                </Magnet>
            </FadeIn>

            {/* Bottom Founder Intro (Left) & Dual CTAs (Right) */}
            <div className="relative sm:absolute sm:bottom-7 md:bottom-9 sm:inset-x-0 px-0 sm:px-6 md:px-10 z-40 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-3 sm:gap-4 pointer-events-none">
                <FadeIn delay={0.75} y={20} className="pointer-events-auto text-center sm:text-left max-w-[340px] sm:max-w-[215px] lg:max-w-[280px] xl:max-w-[350px] sm:border-l-2 sm:border-[#B600A8] sm:pl-3.5">
                    <p className="text-[#D7E2EA]/85 text-[10.5px] sm:text-[11.5px] font-medium leading-relaxed sm:text-justify">
                        I&apos;m <span className="text-white font-semibold">Deep Varkute</span>, Founder of DeepVerse and a Full-Stack Developer with an interest in UI/UX design. I build responsive websites, functional web applications and thoughtful digital experiences.
                    </p>
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#B600A8] mt-1.5 sm:hidden">
                        Web Development · Full-Stack Solutions · UI/UX Design
                    </p>
                </FadeIn>

                <FadeIn delay={0.85} y={20} className="pointer-events-auto flex flex-row sm:flex-col xl:flex-row items-center sm:items-end justify-center xl:justify-end gap-2.5 sm:gap-3">
                    <button
                        type="button"
                        onClick={() => scrollToSection('projects-horizontal-track')}
                        className="rounded-full px-4 py-2 sm:px-6 sm:py-3 text-[10px] sm:text-xs text-white font-semibold uppercase tracking-widest cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 whitespace-nowrap"
                        style={{
                            background: 'linear-gradient(123deg, rgba(24,1,31,0.92) 15%, rgba(118,33,176,0.55) 60%, rgba(182,0,168,0.45) 100%)',
                            boxShadow: '0px 4px 14px rgba(118, 33, 176, 0.3), 2px 2px 10px rgba(182, 0, 168, 0.35) inset',
                            outline: '2px solid rgba(255, 255, 255, 0.85)',
                            outlineOffset: '-3px'
                        }}
                    >
                        Explore Projects
                    </button>

                    <button
                        type="button"
                        onClick={() => scrollToSection('contact')}
                        className="rounded-full px-4 py-2 sm:px-6 sm:py-3 text-[10px] sm:text-xs text-white font-semibold uppercase tracking-widest cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 whitespace-nowrap"
                        style={{
                            background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                            boxShadow: '0px 4px 16px rgba(181, 1, 167, 0.35), 4px 4px 12px #7721B1 inset',
                            outline: '2px solid white',
                            outlineOffset: '-3px'
                        }}
                    >
                        Start a Project
                    </button>
                </FadeIn>
            </div>
        </section>
    );
};
