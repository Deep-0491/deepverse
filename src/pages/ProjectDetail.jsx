import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData, CATEGORY_LABELS } from '../data/projects';
import { CustomCursor } from '../components/CustomCursor';
import DevOpsClubCaseStudy from '../components/DevOpsClubCaseStudy';
import CodeArmourCaseStudy from '../components/CodeArmourCaseStudy';

const ProjectDetail = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const currentIndex = projectsData.findIndex((p) => p.slug === slug);
    const project = currentIndex >= 0 ? projectsData[currentIndex] : null;

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        setLightboxIndex(null);
    }, [slug]);

    const galleryLength = project?.gallery?.length || 0;
    useEffect(() => {
        if (lightboxIndex === null || !galleryLength) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setLightboxIndex(null);
            } else if (e.key === 'ArrowRight') {
                setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % galleryLength));
            } else if (e.key === 'ArrowLeft') {
                setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + galleryLength) % galleryLength));
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxIndex, galleryLength]);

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

    if (project.slug === 'apsit-devops-club') {
        return (
            <DevOpsClubCaseStudy
                project={project}
                prevProject={prevProject}
                nextProject={nextProject}
            />
        );
    }

    if (project.slug === 'codearmour-ai') {
        return (
            <CodeArmourCaseStudy
                project={project}
                prevProject={prevProject}
                nextProject={nextProject}
            />
        );
    }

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
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#B600A8]/20 text-[#FF007F] border border-[#B600A8]/40">
                            {project.projectType || project.badge}
                        </span>
                        {project.scopeLabel && (
                            <span className="text-[11px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/[0.04] text-white/80 border border-white/15">
                                {project.scopeLabel}
                            </span>
                        )}
                        <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                            {CATEGORY_LABELS[project.category] || 'Selected Work'}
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
                            {project.liveUrl ? (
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
                                    Live Demo ↗
                                </a>
                            ) : (
                                <span className="rounded-full px-5 py-3 text-[11px] font-bold uppercase tracking-widest text-white/60 bg-white/[0.03] border border-white/15">
                                    Live Demo: Concept / Local Demo
                                </span>
                            )}

                            {project.githubUrl && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full px-6 py-3 text-xs font-bold uppercase tracking-widest text-white bg-white/5 border border-white/20 hover:border-white/50 hover:bg-white/10 transition-all"
                                >
                                    GitHub Repository ↗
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
                        className="w-full h-full object-cover object-top"
                    />
                </motion.div>

                {/* Project Case Study Details */}
                <section className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                    {/* Left Column: Narrative & Architecture */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 sm:p-7">
                            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF007F] mb-2.5">
                                Project Overview
                            </h2>
                            <p className="text-white/85 text-base leading-relaxed font-medium">
                                {project.overview}
                            </p>
                        </div>

                        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 sm:p-7">
                            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#B600A8] mb-2.5">
                                Problem / Objective
                            </h2>
                            <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed">
                                {project.problemObjective || project.challenge}
                            </p>
                        </div>

                        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 sm:p-7">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF007F]">
                                    My Role &amp; Contributions
                                </h2>
                                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/75">
                                    {project.role}
                                </span>
                            </div>
                            {project.contributions && project.contributions.length > 0 ? (
                                <ul className="space-y-2.5">
                                    {project.contributions.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-sm text-white/85 leading-relaxed">
                                            <span className="text-[#FF007F] text-xs mt-1 flex-shrink-0" aria-hidden="true">
                                                ▶
                                            </span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-sm text-white/80 leading-relaxed">{project.solution}</p>
                            )}
                        </div>

                        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 sm:p-7">
                            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#B600A8] mb-2.5">
                                Design Approach
                            </h2>
                            <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed">
                                {project.designApproach || project.solution}
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Key Features & Stack Breakdown */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
                            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF007F] mb-4">
                                Key Features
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
                                Frontend Technologies
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {(project.frontendTech || project.techStack).map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/90"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {project.backendDatabase && project.backendDatabase.length > 0 && (
                            <div className="bg-white/[0.03] border border-[#B600A8]/30 rounded-2xl p-6">
                                <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF007F] mb-3">
                                    Backend &amp; Database
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {project.backendDatabase.map((item) => (
                                        <span
                                            key={item}
                                            className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#B600A8]/15 border border-[#B600A8]/35 text-[#F3B6F0]"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                                {project.backendNote && (
                                    <p className="text-xs text-white/65 leading-relaxed mt-3">
                                        {project.backendNote}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                </section>

                {/* Screenshots */}
                <section className="mt-16">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF007F]">
                            Screenshots
                        </h2>
                        <span className="text-xs text-white/40 uppercase tracking-widest">
                            {project.gallery.length} Frames
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {project.gallery.map((frame, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setLightboxIndex(idx)}
                                className="rounded-2xl overflow-hidden bg-[#151515] border border-white/10 hover:border-[#B600A8]/60 flex flex-col group text-left cursor-pointer transition-colors"
                            >
                                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A0B10] relative">
                                    <img
                                        src={frame.url}
                                        alt={`${project.name} - ${frame.caption}`}
                                        loading="lazy"
                                        decoding="async"
                                        className={`w-full h-full ${
                                            frame.isMobile ? 'object-contain py-1.5' : 'object-cover object-top'
                                        } group-hover:scale-105 transition-transform duration-700`}
                                    />
                                </div>
                                <div className="px-4 py-3 border-t border-white/5 flex items-center justify-between gap-2 w-full">
                                    <p className="text-xs font-medium text-white/75">{frame.caption}</p>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-white/40 group-hover:text-[#FF007F] flex-shrink-0">
                                        ⤢
                                    </span>
                                </div>
                            </button>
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

            {/* Full-Size Screenshot Lightbox */}
            <AnimatePresence>
                {lightboxIndex !== null && project.gallery[lightboxIndex] && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightboxIndex(null)}
                        className="fixed inset-0 z-[130] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${project.name} screenshot preview`}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-5xl rounded-2xl bg-[#121016] border border-white/20 overflow-hidden shadow-2xl flex flex-col"
                        >
                            <div className="px-4 sm:px-6 py-3 bg-[#1A1722] border-b border-white/10 flex items-center justify-between gap-4">
                                <span className="text-xs font-bold uppercase tracking-widest text-[#FF007F]">
                                    {project.name} ({lightboxIndex + 1}/{project.gallery.length})
                                </span>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setLightboxIndex((lightboxIndex - 1 + project.gallery.length) % project.gallery.length)
                                        }
                                        aria-label="Previous screenshot"
                                        className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-bold text-white cursor-pointer"
                                    >
                                        ←
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setLightboxIndex((lightboxIndex + 1) % project.gallery.length)}
                                        aria-label="Next screenshot"
                                        className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-bold text-white cursor-pointer"
                                    >
                                        →
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setLightboxIndex(null)}
                                        aria-label="Close screenshot preview"
                                        className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/15 text-white flex items-center justify-center text-xs cursor-pointer"
                                    >
                                        ✕
                                    </button>
                                </div>
                            </div>
                            <div className="bg-[#090B10] max-h-[75vh] overflow-auto flex items-center justify-center p-3">
                                <img
                                    src={project.gallery[lightboxIndex].url}
                                    alt={project.gallery[lightboxIndex].caption}
                                    className="max-w-full h-auto max-h-[70vh] object-contain mx-auto"
                                />
                            </div>
                            <div className="px-5 py-3 border-t border-white/10 text-xs sm:text-sm text-white/80 font-medium">
                                {project.gallery[lightboxIndex].caption}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
};

export default ProjectDetail;
