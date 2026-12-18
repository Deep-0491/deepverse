import React, { useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projects';
import { CustomCursor } from '../components/CustomCursor';

const ProjectDetail = () => {
    const { slug } = useParams();
    const navigate = useNavigate();

    const currentIndex = projectsData.findIndex((p) => p.slug === slug);
    const project = currentIndex >= 0 ? projectsData[currentIndex] : null;

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [slug]);

    if (!project) {
        return (
            <main className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] font-sans flex flex-col items-center justify-center px-6 text-center">
                <CustomCursor />
                <p className="text-xs uppercase tracking-[0.25em] text-[#B600A8] font-bold mb-3">404</p>
                <h1 className="text-3xl sm:text-5xl font-black text-white mb-6">Project Not Found</h1>
                <Link
                    to="/projects"
                    className="rounded-full px-7 py-3 text-xs font-bold uppercase tracking-widest text-white border border-white/20 hover:border-[#B600A8] transition-colors"
                >
                    View All Projects →
                </Link>
            </main>
        );
    }

    const nextProject = projectsData[(currentIndex + 1) % projectsData.length];
    const prevProject = projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];

    return (
        <main className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] font-sans relative overflow-x-clip">
            <CustomCursor />

            {/* Subtle Ambient Glow */}
            <div
                className="fixed top-[-10%] right-[-5%] w-[420px] h-[420px] rounded-full opacity-15 blur-[140px] pointer-events-none z-0"
                style={{ background: 'radial-gradient(circle, #B600A8 0%, transparent 70%)' }}
            />

            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-40 w-full bg-[#0C0C0C]/80 backdrop-blur-xl border-b border-white/10">
                <div className="max-w-6xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between gap-4">
                    <button
                        type="button"
                        onClick={() => navigate('/#projects-horizontal-track')}
                        className="text-xs sm:text-sm font-bold uppercase tracking-widest text-white/80 hover:text-white flex items-center gap-2 cursor-pointer transition-colors"
                    >
                        <span>←</span>
                        <span>Back to Projects</span>
                    </button>

                    <div className="flex items-center gap-4">
                        <Link
                            to="/projects"
                            className="text-xs font-bold uppercase tracking-widest text-white/60 hover:text-[#FF007F] transition-colors"
                        >
                            All Projects
                        </Link>
                        <button
                            type="button"
                            onClick={() => navigate('/#contact')}
                            className="hidden sm:inline-flex rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white border border-white/20 hover:border-[#B600A8] cursor-pointer transition-colors"
                        >
                            Start a Project
                        </button>
                    </div>
                </div>
            </header>

            <article className="max-w-6xl mx-auto px-6 md:px-10 py-12 md:py-16 relative z-10">
                {/* Project Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col gap-5"
                >
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#B600A8]/20 text-[#FF007F] border border-[#B600A8]/40">
                            {project.badge}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                            {project.category === 'developer' ? 'Developer Projects' : 'Studio Projects'}
                        </span>
                        <span className="text-white/25">•</span>
                        <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                            {project.year}
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05]">
                        {project.name}
                    </h1>

                    <p className="text-base sm:text-xl text-white/75 max-w-3xl leading-relaxed font-medium">
                        {project.shortDescription}
                    </p>

                    {/* Primary Links & Metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-6 pt-3 pb-6 border-b border-white/10">
                        <div className="flex flex-wrap items-center gap-3">
                            {project.liveUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition-transform duration-300 hover:scale-105"
                                    style={{
                                        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                                        boxShadow: '0px 4px 16px rgba(181, 1, 167, 0.35), 4px 4px 12px #7721B1 inset',
                                        outline: '2px solid white',
                                        outlineOffset: '-3px',
                                    }}
                                >
                                    Visit Live Site ↗
                                </a>
                            )}

                            {project.githubUrl && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full px-6 py-3 text-xs font-bold uppercase tracking-widest text-white bg-white/5 border border-white/20 hover:border-white/50 hover:bg-white/10 transition-all"
                                >
                                    GitHub Profile ↗
                                </a>
                            )}

                            <button
                                type="button"
                                onClick={() => navigate('/#contact')}
                                className="rounded-full px-6 py-3 text-xs font-bold uppercase tracking-widest text-white/85 bg-white/5 border border-[#B600A8]/50 hover:bg-[#B600A8]/20 cursor-pointer transition-all"
                            >
                                Build Something Similar →
                            </button>
                        </div>

                        <div className="text-xs uppercase tracking-widest text-white/50 font-semibold">
                            Role: <span className="text-white">{project.role}</span>
                        </div>
                    </div>
                </motion.div>

                {/* Hero Cover Visual */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mt-10 rounded-[24px] md:rounded-[32px] overflow-hidden border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)] bg-[#161616] aspect-[16/9]"
                >
                    <img
                        src={project.imgUrl}
                        alt={project.name}
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                {/* Project Deep-Dive Details */}
                <section className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7 space-y-8">
                        <div>
                            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF007F] mb-2">
                                Overview
                            </h2>
                            <p className="text-white/85 text-base leading-relaxed font-medium">
                                {project.overview}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
                                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#B600A8] mb-2">
                                    The Challenge
                                </h3>
                                <p className="text-sm text-white/75 leading-relaxed">
                                    {project.challenge}
                                </p>
                            </div>
                            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
                                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#B600A8] mb-2">
                                    The Solution
                                </h3>
                                <p className="text-sm text-white/75 leading-relaxed">
                                    {project.solution}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
                            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF007F] mb-4">
                                Key Highlights
                            </h2>
                            <ul className="space-y-3">
                                {project.highlights.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-sm text-white/85 leading-relaxed">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF007F] mt-2 flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
                            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#B600A8] mb-4">
                                Tech Stack
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {project.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/90"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Project Gallery */}
                <section className="mt-16">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF007F]">
                            Visual Showcase
                        </h2>
                        <span className="text-xs text-white/40 uppercase tracking-widest">
                            {project.gallery.length} Frames
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {project.gallery.map((frame, idx) => (
                            <div
                                key={idx}
                                className="rounded-2xl overflow-hidden bg-[#151515] border border-white/10 flex flex-col group"
                            >
                                <div className="aspect-[16/10] overflow-hidden">
                                    <img
                                        src={frame.url}
                                        alt={`${project.name} - ${frame.caption}`}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                                <div className="px-4 py-3 border-t border-white/5">
                                    <p className="text-xs font-medium text-white/75">{frame.caption}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Previous / Next Navigation */}
                <nav className="mt-16 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Link
                        to={`/projects/${prevProject.slug}`}
                        className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#B600A8]/60 p-6 transition-all group"
                    >
                        <span className="text-[11px] uppercase tracking-widest text-white/45 font-bold block mb-1">
                            ← Previous Project
                        </span>
                        <span className="text-lg sm:text-xl font-bold text-white group-hover:text-[#FF007F] transition-colors">
                            {prevProject.name}
                        </span>
                    </Link>

                    <Link
                        to={`/projects/${nextProject.slug}`}
                        className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#B600A8]/60 p-6 text-left sm:text-right transition-all group"
                    >
                        <span className="text-[11px] uppercase tracking-widest text-white/45 font-bold block mb-1">
                            Next Project →
                        </span>
                        <span className="text-lg sm:text-xl font-bold text-white group-hover:text-[#FF007F] transition-colors">
                            {nextProject.name}
                        </span>
                    </Link>
                </nav>
            </article>
        </main>
    );
};

export default ProjectDetail;
