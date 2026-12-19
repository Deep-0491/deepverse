import React, { useRef, useLayoutEffect, useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECT_FILTERS, projectsData } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

const BADGE_STYLES = {
    frontend: 'bg-[#0C0C0C]/90 text-white border border-white/15',
    fullstack: 'bg-[#7621B0]/90 text-white border border-white/20',
    uiux: 'bg-white/95 text-[#B600A8] border border-[#B600A8]/30',
};

const ProjectCardGSAP = ({ project, onExplore }) => (
    <div
        onClick={() => onExplore(project.slug)}
        className="project-card flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[58vw] lg:w-[44vw] flex flex-col group cursor-pointer justify-start h-[64vh] min-h-[440px] max-h-[590px] will-change-transform"
    >
        <div className="w-full flex-shrink-0 relative overflow-hidden rounded-[20px] md:rounded-[30px] shadow-xl bg-gray-200 aspect-[16/10] transform-gpu">
            <img
                src={project.imgUrl}
                alt={project.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform"
            />
            {/* Dark overlay on hover */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>

            {/* Category / Concept Label */}
            <div className="absolute top-4 left-4 md:top-5 md:left-5 z-10 flex items-center gap-2">
                <span
                    className={`px-3 py-1 rounded-full text-[10px] md:text-[11px] font-bold uppercase tracking-wider shadow-sm ${
                        BADGE_STYLES[project.category] || BADGE_STYLES.frontend
                    }`}
                >
                    {project.badge}
                </span>
            </div>

            {/* Fake cursor / View button on hover over image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/95 rounded-full flex items-center justify-center font-bold text-xs uppercase tracking-widest scale-0 group-hover:scale-100 transition-transform duration-300 shadow-xl pointer-events-none text-[#0C0C0C]">
                View
            </div>
        </div>
        <div className="mt-5 md:mt-6 flex flex-col sm:flex-row justify-between items-start w-full gap-4 px-2">
            <div className="min-w-0 flex-1">
                <h3 className="text-[clamp(1.35rem,2.4vw,2.35rem)] font-medium tracking-tight leading-[1.15] text-[#0C0C0C]">
                    {project.name}
                </h3>
                <p className="mt-1.5 text-[#0C0C0C]/60 font-medium max-w-md text-sm sm:text-base leading-relaxed line-clamp-2">
                    {project.shortDescription}
                </p>
            </div>
            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();
                    onExplore(project.slug);
                }}
                className="uppercase tracking-widest text-[#0C0C0C]/65 hover:text-[#B600A8] text-xs font-bold border-b border-[#0C0C0C]/20 hover:border-[#B600A8] pb-1 mt-1 sm:mt-2 transition-all whitespace-nowrap cursor-pointer flex-shrink-0"
            >
                Explore Project <span className="ml-1">→</span>
            </button>
        </div>
    </div>
);

export const ProjectsSection = () => {
    const sectionRef = useRef(null);
    const scrollRef = useRef(null);
    const [activeFilter, setActiveFilter] = useState('all');
    const navigate = useNavigate();

    const filteredProjects = useMemo(() => {
        if (activeFilter === 'all') return projectsData;
        return projectsData.filter((project) => project.category === activeFilter);
    }, [activeFilter]);

    const activeFilterMeta = useMemo(
        () => PROJECT_FILTERS.find((f) => f.id === activeFilter) || PROJECT_FILTERS[0],
        [activeFilter]
    );

    useLayoutEffect(() => {
        let refreshTimer = null;
        let ctx = gsap.context(() => {
            const track = scrollRef.current;
            if (!track) return;

            // Foolproof Horizontal Mapping synced to dynamic filtered track width (GPU-accelerated)
            const tween = gsap.to(track, {
                xPercent: -100,
                x: () => window.innerWidth,
                force3D: true,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    pin: true,
                    scrub: 0.45,
                    anticipatePin: 1,
                    fastScrollEnd: true,
                    end: () => `+=${track.scrollWidth || window.innerWidth * 3}`,
                    invalidateOnRefresh: true,
                }
            });

            // Lightweight GPU-only sequential reveal on the horizontal axis
            gsap.utils.toArray('.project-card').forEach((card) => {
                gsap.fromTo(
                    card,
                    { x: 48, opacity: 0.35 },
                    {
                        x: 0,
                        opacity: 1,
                        force3D: true,
                        duration: 0.6,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: card,
                            containerAnimation: tween,
                            start: "left 92%",
                            toggleActions: "play none none reverse",
                        }
                    }
                );
            });

            refreshTimer = setTimeout(() => {
                ScrollTrigger.refresh();
            }, 250);
        }, sectionRef);

        return () => {
            if (refreshTimer) clearTimeout(refreshTimer);
            ctx.revert();
        };
    }, [activeFilter]);

    const handleExploreProject = (slug) => {
        navigate(`/projects/${slug}`);
    };

    const handleFilterChange = (filterId) => {
        if (filterId === activeFilter) return;
        setActiveFilter(filterId);
        // Keep the user anchored at the start of the Projects track on filter switch
        const sectionEl = sectionRef.current;
        if (sectionEl) {
            const targetEl = sectionEl.closest('.pin-spacer') || sectionEl;
            const targetTop = window.scrollY + targetEl.getBoundingClientRect().top;
            window.scrollTo({ top: targetTop, behavior: 'instant' });
        }
    };

    return (
        <section ref={sectionRef} id="projects-horizontal-track" className="h-[100vh] w-full bg-[#f5f5f5] overflow-hidden relative">

            <div ref={scrollRef} className="flex h-full items-center gap-16 md:gap-28 pl-8 md:pl-24 pr-12 md:pr-24 w-max will-change-transform transform-gpu">

                {/* 1. TITLE BLOCK + AUDIENCE FILTERS */}
                <div className="flex-shrink-0 w-[82vw] sm:w-[70vw] md:w-[44vw] flex flex-col justify-center h-full pt-10">
                    <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#B600A8] mb-3">
                        Selected Work
                    </span>
                    <h2 className="font-sans font-medium tracking-tight leading-[0.9] text-[clamp(3.6rem,7vw,108px)] text-[#0C0C0C] -ml-1">
                        Projects
                    </h2>
                    <p className="mt-4 text-sm sm:text-base text-[#0C0C0C]/70 max-w-md font-medium leading-relaxed">
                        {activeFilterMeta.description}
                    </p>

                    {/* 4 Interactive Category Filter Boxes (2x2 Grid) */}
                    <div className="mt-6 grid grid-cols-2 gap-2.5 max-w-lg">
                        <button
                            type="button"
                            onClick={() => handleFilterChange('all')}
                            className={`text-left rounded-xl px-3.5 py-3 border transition-all cursor-pointer ${
                                activeFilter === 'all'
                                    ? 'bg-[#0C0C0C] text-white border-[#0C0C0C] shadow-md'
                                    : 'bg-white/75 text-[#0C0C0C] border-black/10 hover:bg-white hover:border-[#0C0C0C]/40'
                            }`}
                        >
                            <span className="block text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap">
                                All Projects ({projectsData.length})
                            </span>
                            <span className={`block text-[10.5px] mt-0.5 leading-snug ${activeFilter === 'all' ? 'text-white/70' : 'text-[#0C0C0C]/60'}`}>
                                Full code &amp; design showcase.
                            </span>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleFilterChange('frontend')}
                            className={`text-left rounded-xl px-3.5 py-3 border transition-all cursor-pointer ${
                                activeFilter === 'frontend'
                                    ? 'bg-[#0C0C0C] text-white border-[#0C0C0C] shadow-md'
                                    : 'bg-white/75 text-[#0C0C0C] border-black/10 hover:bg-white hover:border-[#0C0C0C]/40'
                            }`}
                        >
                            <span className="block text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap">
                                Frontend ({projectsData.filter((p) => p.category === 'frontend').length})
                            </span>
                            <span className={`block text-[10.5px] mt-0.5 leading-snug ${activeFilter === 'frontend' ? 'text-white/70' : 'text-[#0C0C0C]/60'}`}>
                                Websites &amp; responsive UIs.
                            </span>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleFilterChange('fullstack')}
                            className={`text-left rounded-xl px-3.5 py-3 border transition-all cursor-pointer ${
                                activeFilter === 'fullstack'
                                    ? 'bg-[#7621B0] text-white border-[#7621B0] shadow-md'
                                    : 'bg-white/75 text-[#0C0C0C] border-black/10 hover:bg-white hover:border-[#7621B0]/50'
                            }`}
                        >
                            <span className={`block text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap ${activeFilter === 'fullstack' ? 'text-white' : 'text-[#7621B0]'}`}>
                                Full-Stack ({projectsData.filter((p) => p.category === 'fullstack').length})
                            </span>
                            <span className={`block text-[10.5px] mt-0.5 leading-snug ${activeFilter === 'fullstack' ? 'text-white/80' : 'text-[#0C0C0C]/60'}`}>
                                APIs, logic &amp; databases.
                            </span>
                        </button>

                        <button
                            type="button"
                            onClick={() => handleFilterChange('uiux')}
                            className={`text-left rounded-xl px-3.5 py-3 border transition-all cursor-pointer ${
                                activeFilter === 'uiux'
                                    ? 'bg-[#B600A8] text-white border-[#B600A8] shadow-md'
                                    : 'bg-white/75 text-[#0C0C0C] border-black/10 hover:bg-white hover:border-[#B600A8]/50'
                            }`}
                        >
                            <span className={`block text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap ${activeFilter === 'uiux' ? 'text-white' : 'text-[#B600A8]'}`}>
                                UI/UX ({projectsData.filter((p) => p.category === 'uiux').length})
                            </span>
                            <span className={`block text-[10.5px] mt-0.5 leading-snug ${activeFilter === 'uiux' ? 'text-white/80' : 'text-[#0C0C0C]/60'}`}>
                                Flows &amp; interface design.
                            </span>
                        </button>
                    </div>

                    {/* Engaging Explore Hook above View All Projects */}
                    <div className="mt-6 flex items-center gap-2.5 text-xs font-medium text-[#0C0C0C]/70 max-w-lg">
                        <span className="w-2 h-2 rounded-full bg-[#B600A8] flex-shrink-0" />
                        <span>
                            Scroll to glide through projects, or click any card for the full breakdown.
                        </span>
                    </div>

                    <Link
                        to="/projects"
                        className="mt-4 uppercase tracking-widest text-xs font-bold text-[#0C0C0C]/60 hover:text-[#0C0C0C] border-b border-black/20 hover:border-black pb-1 inline-block w-max transition-colors"
                    >
                        View All Projects ({projectsData.length}) →
                    </Link>
                </div>

                {/* 2. FILTERED PROJECT CARDS */}
                {filteredProjects.map((project) => (
                    <ProjectCardGSAP
                        key={project.slug}
                        project={project}
                        onExplore={handleExploreProject}
                    />
                ))}

                {/* 3. OUTRO BLOCK */}
                <div className="flex-shrink-0 w-[80vw] md:w-[40vw] flex flex-col justify-center h-full border-l border-black/10 pl-10 md:pl-20 mr-6">
                    <p className="text-[clamp(1.5rem,3.5vw,45px)] font-medium tracking-tight mb-10 max-w-sm leading-[1.1] text-[#0C0C0C]">
                        Explore the complete collection of studio concepts and developer builds.
                    </p>
                    <Link
                        to="/projects"
                        className="uppercase tracking-widest text-[#0C0C0C]/45 hover:text-[#0C0C0C] text-xs font-bold border-b border-black/20 hover:border-black/50 pb-1 inline-block w-max transition-colors"
                    >
                        View All Projects →
                    </Link>
                </div>

            </div>
        </section>
    );
};
