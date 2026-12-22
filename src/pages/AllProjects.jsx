import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { PROJECT_FILTERS, projectsData } from '../data/projects';
import { CustomCursor } from '../components/CustomCursor';

const AllProjects = () => {
    const [searchParams] = useSearchParams();
    const initialCategory = searchParams.get('category');
    const validFilter = PROJECT_FILTERS.some((f) => f.id === initialCategory) ? initialCategory : 'all';
    const [activeFilter, setActiveFilter] = useState(validFilter);
    const navigate = useNavigate();

    useEffect(() => {
        if (initialCategory && PROJECT_FILTERS.some((f) => f.id === initialCategory)) {
            setActiveFilter(initialCategory);
        } else {
            setActiveFilter('all');
        }
    }, [initialCategory]);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, []);

    const filteredProjects =
        activeFilter === 'all'
            ? projectsData
            : projectsData.filter((project) => project.category === activeFilter);

    return (
        <main className="min-h-screen bg-[#f5f5f5] text-[#0C0C0C] font-sans relative overflow-x-clip">
            <CustomCursor />

            {/* Top Header Bar */}
            <header className="sticky top-0 z-40 w-full bg-[#f5f5f5]/85 backdrop-blur-xl border-b border-black/10">
                <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-4">
                    <button
                        type="button"
                        onClick={() => navigate('/#projects-horizontal-track')}
                        className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#0C0C0C]/80 hover:text-[#0C0C0C] flex items-center gap-2 cursor-pointer transition-colors"
                    >
                        <span>←</span>
                        <span>Back to Home</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate('/#contact')}
                        className="rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest text-white cursor-pointer transition-transform hover:scale-105"
                        style={{
                            background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                        }}
                    >
                        Start a Project
                    </button>
                </div>
            </header>

            <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
                {/* Editorial Title & Subtitle */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10">
                    <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#B600A8] block mb-2">
                            Selected Work
                        </span>
                        <h1 className="font-sans font-semibold tracking-tight leading-none text-[clamp(3.2rem,7vw,92px)] text-[#0C0C0C]">
                            Projects.
                        </h1>
                    </div>
                    <p className="text-sm sm:text-base text-[#0C0C0C]/65 max-w-md font-medium leading-relaxed">
                        {PROJECT_FILTERS.find((f) => f.id === activeFilter)?.description ||
                            'A collection of development projects, digital experiences and creative concepts.'}
                    </p>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap items-center gap-2.5 mt-8">
                    {PROJECT_FILTERS.map((filter) => {
                        const isActive = activeFilter === filter.id;
                        return (
                            <button
                                key={filter.id}
                                type="button"
                                onClick={() => setActiveFilter(filter.id)}
                                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                                    isActive
                                        ? 'bg-[#0C0C0C] text-white shadow-md'
                                        : 'bg-white text-[#0C0C0C]/70 border border-black/10 hover:border-black/30 hover:text-[#0C0C0C]'
                                }`}
                            >
                                {filter.label}
                            </button>
                        );
                    })}
                </div>

                {/* Browser-Framed Project Grid */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {filteredProjects.map((project) => (
                        <article
                            key={project.slug}
                            className={`bg-white rounded-[22px] p-3.5 border shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col group ${
                                project.isFeatured ? 'border-[#B600A8]/45 ring-1 ring-[#B600A8]/20' : 'border-black/10'
                            }`}
                        >
                            {/* Browser-style card top bar */}
                            <div className="flex items-center justify-between px-2 pb-3 text-xs gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                    <Link
                                        to={`/projects/${project.slug}`}
                                        className="font-bold text-[#0C0C0C] hover:text-[#B600A8] truncate transition-colors"
                                    >
                                        {project.name}
                                    </Link>
                                    <span className="text-[#0C0C0C]/40 font-semibold flex-shrink-0">/{project.year}</span>
                                </div>
                                <span
                                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full flex-shrink-0 ${
                                        project.isFeatured
                                            ? 'bg-gradient-to-r from-[#7621B0] via-[#B600A8] to-[#FF007F] text-white'
                                            : project.category === 'fullstack'
                                                ? 'bg-[#7621B0]/15 text-[#7621B0]'
                                                : 'bg-[#0C0C0C]/10 text-[#0C0C0C]'
                                    }`}
                                >
                                    {project.badge}
                                </span>
                            </div>

                            {/* Cover Image */}
                            <Link
                                to={`/projects/${project.slug}`}
                                className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gray-200 relative block"
                            >
                                <img
                                    src={project.imgUrl}
                                    alt={`${project.name} screenshot`}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
                            </Link>

                            {/* Info, Tech Stack & Actions */}
                            <div className="px-2 pt-4 pb-2 flex flex-col flex-grow justify-between gap-4">
                                <div className="space-y-3">
                                    <p className="text-xs sm:text-sm text-[#0C0C0C]/65 font-medium leading-relaxed line-clamp-3">
                                        {project.shortDescription}
                                    </p>

                                    <div className="flex flex-wrap gap-1.5">
                                        {project.techStack.slice(0, 5).map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#f5f5f5] text-[#0C0C0C]/75"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                        {project.techStack.length > 5 && (
                                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-black/5 text-[#0C0C0C]/55">
                                                +{project.techStack.length - 5}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-black/5">
                                    <div className="flex items-center gap-2">
                                        {project.liveUrl && (
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0C0C0C] text-white hover:bg-[#B600A8] transition-colors"
                                            >
                                                Live Demo ↗
                                            </a>
                                        )}
                                        {project.githubUrl && (
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-black/15 text-[#0C0C0C]/80 hover:border-black/45 hover:text-[#0C0C0C] transition-colors"
                                            >
                                                GitHub ↗
                                            </a>
                                        )}
                                    </div>
                                    <Link
                                        to={`/projects/${project.slug}`}
                                        className="text-xs font-bold uppercase tracking-wider text-[#0C0C0C] hover:text-[#B600A8] transition-colors"
                                    >
                                        View Project →
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default AllProjects;
