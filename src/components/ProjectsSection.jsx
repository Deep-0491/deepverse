import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TechStackSection from './TechStackSection';

gsap.registerPlugin(ScrollTrigger);

const ProjectCardGSAP = ({ name, description, imgUrl }) => (
    <div className="project-card flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[60vw] lg:w-[45vw] flex flex-col group cursor-pointer justify-center h-full">
        <div className="w-full relative overflow-hidden rounded-[20px] md:rounded-[30px] shadow-2xl bg-gray-200 aspect-[16/10]">
            <img
                src={imgUrl}
                alt={name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-[cubic-bezier(0.25,1,0.5,1)]"
            />
            {/* Dark overlay on hover */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"></div>

            {/* Fake cursor / View button on hover over image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center font-bold text-xs uppercase tracking-widest scale-0 group-hover:scale-100 transition-transform duration-500 shadow-2xl pointer-events-none">
                View
            </div>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-start sm:items-end w-full gap-4 px-2">
            <div>
                <h3 className="text-[clamp(1.8rem,3vw,3rem)] font-medium tracking-tight text-[#0C0C0C]">{name}</h3>
                <p className="mt-2 text-[#0C0C0C]/60 font-medium max-w-sm text-sm sm:text-base leading-relaxed">{description}</p>
            </div>
            <button className="uppercase tracking-widest text-[#0C0C0C]/60 hover:text-[#0C0C0C] text-xs font-bold border-b border-[#0C0C0C]/20 hover:border-[#0C0C0C] pb-1 transition-all whitespace-nowrap">
                Explore Project <span className="ml-1">→</span>
            </button>
        </div>
    </div>
);

export const ProjectsSection = () => {
    const sectionRef = useRef(null);
    const scrollRef = useRef(null);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            const track = scrollRef.current;

            // Foolproof Horizontal Mapping
            // We use xPercent to natively map the exact width of track, regardless of React renders, 
            // and pull it back by exactly 1 window width so it flawlessly locks exactly on the right border!
            const tween = gsap.to(track, {
                xPercent: -100,
                x: () => window.innerWidth,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    pin: true,
                    scrub: 1, // Luxurious smooth catch-up
                    // Generous vertical padding to ensure it reaches the absolute end of timeline
                    end: () => `+=${track.scrollWidth || window.innerWidth * 3}`,
                    invalidateOnRefresh: true, // Crucial for dynamic resizing
                }
            });

            // Sequential Reveal ("Ek ke baad ek") on the Horizontal Axis
            gsap.utils.toArray('.project-card').forEach((card) => {
                gsap.from(card, {
                    x: 100,
                    opacity: 0,
                    duration: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: card,
                        containerAnimation: tween,
                        start: "left 85%",
                        toggleActions: "play none none reverse",
                    }
                });
            });

            // Force GSAP to recalculate bounds slightly after mount to overcome Vite HMR & font-load layout reflow bugs
            setTimeout(() => {
                ScrollTrigger.refresh();
            }, 100);
            setTimeout(() => {
                ScrollTrigger.refresh();
            }, 500);

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="projects-horizontal-track" className="h-[100vh] w-[100vw] bg-[#f5f5f5] overflow-hidden relative">

            <div ref={scrollRef} className="flex h-full items-center gap-16 md:gap-32 pl-10 md:pl-32 w-max">

                {/* 1. TITLE BLOCK */}
                <div className="flex-shrink-0 w-[70vw] md:w-[40vw] flex flex-col justify-center h-full pt-10">
                    <h2 className="font-sans font-medium tracking-tight leading-[0.9] text-[clamp(4rem,7vw,110px)] text-[#0C0C0C] -ml-1">
                        Projects
                    </h2>
                    <a href="#" className="mt-10 md:mt-16 uppercase tracking-widest text-xs font-bold text-[#0C0C0C]/50 hover:text-[#0C0C0C] border-b border-black/20 pb-1 inline-block w-max transition-colors">
                        View All Projects →
                    </a>
                </div>

                {/* 2. PROJECT CARDS */}
                <ProjectCardGSAP
                    name="Pulse Studio"
                    description="A motion-led studio website showcasing artists, projects, and culture."
                    imgUrl="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2000&auto=format&fit=crop"
                />

                <ProjectCardGSAP
                    name="MyWorker AI"
                    description="AI platform simplifying hiring, management, and workforce scaling."
                    imgUrl="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop"
                />

                <ProjectCardGSAP
                    name="Loftloom"
                    description="Seamless real estate platform for effortless property discovery."
                    imgUrl="https://images.unsplash.com/photo-1628744448840-77983ea1caeb?q=80&w=2000&auto=format&fit=crop"
                />

                {/* 3. OUTRO BLOCK */}
                <div className="flex-shrink-0 w-[80vw] md:w-[40vw] flex flex-col justify-center h-full border-l border-black/10 pl-10 md:pl-20 mr-10">
                    <p className="text-[clamp(1.5rem,3.5vw,45px)] font-medium tracking-tight mb-10 max-w-sm leading-[1.1] text-[#0C0C0C]">
                        Discover our complete collection of digital experiences, brands, and platforms.
                    </p>
                    <a href="#" className="uppercase tracking-widest text-[#0C0C0C]/40 hover:text-[#0C0C0C] text-xs font-bold border-b border-black/20 hover:border-black/50 pb-1 inline-block w-max transition-colors">
                        View All Projects →
                    </a>
                </div>

                {/* 4. UPCOMING TECH SCREEN (INLINE HORIZONTAL 3D PHYSICS DEMO) */}
                <div className="flex-shrink-0 w-[100vw] h-full bg-[#0C0C0C] relative border-l border-[rgba(182,0,168,0.3)] shadow-[-30px_0_50px_rgba(0,0,0,0.5)]">
                    <TechStackSection />
                </div>

            </div>
        </section>
    );
};
