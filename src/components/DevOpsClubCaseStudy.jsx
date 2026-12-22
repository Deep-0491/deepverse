import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CustomCursor } from './CustomCursor';

const DevOpsClubCaseStudy = ({ project, prevProject, nextProject }) => {
    const navigate = useNavigate();
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const gallery = project.gallery || [];
    const coverShot = gallery[0];
    const homeRedHatShot = gallery[1];
    const aboutShot = gallery[2];
    const eventsShot = gallery[3];
    const connectShot = gallery[4];
    const bulletinsShot = gallery[5];
    const hackathonsShot = gallery[6];
    const footerShot = gallery[7];

    useEffect(() => {
        if (lightboxIndex === null) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setLightboxIndex(null);
            } else if (e.key === 'ArrowRight') {
                setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % gallery.length));
            } else if (e.key === 'ArrowLeft') {
                setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + gallery.length) % gallery.length));
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxIndex, gallery.length]);

    const confirmedFeatures = [
        {
            title: 'Club Information',
            desc: 'Dedicated homepage and About sections highlighting club vision, mission, core values, and the APSIT Red Hat Academy collaboration.',
        },
        {
            title: 'Events Showcase',
            desc: 'Dedicated Events page with search capability, feedback access, and downloadable annual brochures & club magazines.',
        },
        {
            title: 'Hackathons',
            desc: 'Focused Hackathons section presenting upcoming technical challenges, schedules, and registration status updates.',
        },
        {
            title: 'Bulletins & Announcements',
            desc: 'Searchable DevOps announcements page supporting title lookup and date-based filtering for timely club updates.',
        },
        {
            title: 'Administrative Content Management',
            desc: 'Built-in Admin entry in the main navbar enabling authorized managers to update dynamic Events, Hackathons, and Bulletins.',
        },
        {
            title: 'Connect & Registration Flows',
            desc: 'Connect page channels and registration forms powered with Firebase integration for student participation and enquiries.',
        },
    ];

    const stackCategories = [
        {
            title: 'Frontend',
            accent: '#FF007F',
            items: project.frontendTech || ['React.js', 'Tailwind CSS', 'JavaScript'],
        },
        {
            title: 'Backend / Database',
            accent: '#B600A8',
            items: project.backendDatabase || ['Firebase'],
        },
        {
            title: 'Tools',
            accent: '#7621B0',
            items: project.toolsTech || ['Git', 'GitHub', 'Vercel'],
        },
    ];

    const openShotById = (shotId) => {
        const idx = gallery.findIndex((item) => item.id === shotId);
        if (idx >= 0) setLightboxIndex(idx);
    };

    const renderScreenshotCard = (shot, label, extraClasses = '') => {
        if (!shot) return null;
        return (
            <button
                type="button"
                onClick={() => openShotById(shot.id)}
                className={`group text-left rounded-2xl overflow-hidden bg-[#141218] border border-white/10 hover:border-[#B600A8]/70 transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.45)] cursor-pointer flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF007F] ${extraClasses}`}
            >
                <div className="px-4 py-2.5 bg-[#191620] border-b border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-white/25" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF007F]">
                            {label}
                        </span>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-white/45 group-hover:text-white transition-colors">
                        Expand ⤢
                    </span>
                </div>
                <div className="w-full bg-[#090B14] overflow-hidden relative">
                    <img
                        src={shot.url}
                        alt={shot.caption}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto block object-contain group-hover:scale-[1.015] transition-transform duration-500"
                    />
                </div>
                <div className="px-4 py-3 border-t border-white/10 bg-[#121016]">
                    <p className="text-xs sm:text-[13px] text-white/80 font-medium leading-relaxed">
                        {shot.caption}
                    </p>
                </div>
            </button>
        );
    };

    const activeLightboxShot = lightboxIndex !== null ? gallery[lightboxIndex] : null;

    return (
        <main className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] font-sans relative overflow-x-clip">
            <CustomCursor />

            {/* Subtle Pre-Feathered Ambient Glow */}
            <div
                aria-hidden="true"
                className="fixed top-[-10%] right-[-5%] w-[520px] h-[520px] rounded-full opacity-20 pointer-events-none z-0 transform-gpu"
                style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.55) 0%, rgba(182,0,168,0.12) 45%, transparent 72%)' }}
            />

            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-40 w-full bg-[#0C0C0C]/85 backdrop-blur-md border-b border-white/10">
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

            <article className="max-w-6xl mx-auto px-6 md:px-10 py-12 md:py-16 relative z-10 space-y-16 md:space-y-20">
                {/* 1. PROJECT HERO SECTION */}
                <section aria-labelledby="devops-hero-title">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col gap-5"
                    >
                        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                            <span className="text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#B600A8]/20 text-[#FF007F] border border-[#B600A8]/40">
                                Full-Stack Web Development
                            </span>
                            <span className="text-[11px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/[0.04] text-white/80 border border-white/15">
                                {project.scopeLabel || 'Team Collaborator'}
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                                {project.year}
                            </span>
                        </div>

                        <h1
                            id="devops-hero-title"
                            className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.06]"
                        >
                            {project.name}
                        </h1>

                        <p className="text-base sm:text-xl text-white/75 max-w-3xl leading-relaxed font-medium">
                            {project.shortDescription}
                        </p>

                        {/* Technology Badges */}
                        <div className="flex flex-wrap items-center gap-2">
                            {project.techStack.map((tech) => (
                                <span
                                    key={tech}
                                    className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/[0.05] border border-white/15 text-white/90"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Hero Primary CTA (sticky header holds Back to Projects; Explore section holds full 3-link bar) */}
                        <div className="flex flex-wrap items-center gap-3 pt-2 pb-6 border-b border-white/10">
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
                                Live Website ↗
                            </a>
                        </div>
                    </motion.div>

                    {/* Browser Mockup Frame using Actual Cover Screenshot */}
                    {coverShot && (
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.1 }}
                            className="mt-8 rounded-[22px] sm:rounded-[28px] overflow-hidden border border-white/15 bg-[#121016] shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
                        >
                            {/* Browser Chrome */}
                            <div className="h-10 bg-[#1A1722] border-b border-white/10 px-4 flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/80" />
                                </div>
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[11px] font-mono text-white/60 hover:text-white truncate bg-black/30 px-4 py-1 rounded-full border border-white/10 transition-colors"
                                >
                                    https://devopsapsit.vercel.app/
                                </a>
                                <button
                                    type="button"
                                    onClick={() => openShotById(coverShot.id)}
                                    className="text-[10px] font-bold uppercase tracking-wider text-[#FF007F] hover:text-white transition-colors cursor-pointer"
                                >
                                    Zoom ⤢
                                </button>
                            </div>

                            {/* Undistorted Homepage Screenshot */}
                            <button
                                type="button"
                                onClick={() => openShotById(coverShot.id)}
                                className="w-full block bg-[#090B14] cursor-pointer focus:outline-none"
                                aria-label="View APSIT DevOps Club homepage screenshot at larger size"
                            >
                                <img
                                    src={coverShot.url}
                                    alt="APSIT DevOps Club Official Website Homepage"
                                    className="w-full h-auto block object-contain"
                                />
                            </button>
                        </motion.div>
                    )}
                </section>

                {/* 2. PROJECT OVERVIEW */}
                <section aria-labelledby="about-project-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-white/10 pt-12">
                    <div className="lg:col-span-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF007F] block mb-2">
                            Overview · 01
                        </span>
                        <h2 id="about-project-heading" className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                            About the Project
                        </h2>
                    </div>

                    <div className="lg:col-span-8 bg-white/[0.03] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
                        <p className="text-white/85 text-base sm:text-lg leading-relaxed font-medium">
                            {project.overview}
                        </p>
                        <p className="text-sm sm:text-[15px] text-white/70 leading-relaxed">
                            The platform gives students and prospective members one central place to explore the club&apos;s guiding principles, Red Hat Academy academic collaboration, technical events, downloadable annual publications, upcoming hackathons, and official bulletins — while giving club coordinators a dedicated admin entry to keep information current.
                        </p>
                    </div>
                </section>

                {/* 3. WEBSITE SHOWCASE (ALL 8 SUPPLIED SCREENSHOTS IN MULTI-LAYOUT GALLERY) */}
                <section aria-labelledby="website-showcase-heading" className="border-t border-white/10 pt-12 space-y-10">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#B600A8] block mb-2">
                                Visual Walkthrough · 02
                            </span>
                            <h2 id="website-showcase-heading" className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                                Website Showcase
                            </h2>
                        </div>
                        <p className="text-xs sm:text-sm text-white/60 font-medium">
                            Click any screenshot to inspect it at full size ({gallery.length} actual screenshots).
                        </p>
                    </div>

                    {/* A. Homepage & Cover Composition */}
                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#FF007F]">
                                A. Homepage &amp; Academic Showcase
                            </h3>
                            <span className="text-xs text-white/55">
                                Overall grid layout, top navigation &amp; Red Hat Academy highlight
                            </span>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                            <div className="lg:col-span-7">
                                {renderScreenshotCard(coverShot, '01 · Homepage Hero & Navigation')}
                            </div>
                            <div className="lg:col-span-5">
                                {renderScreenshotCard(homeRedHatShot, '02 · Home — Red Hat Academy')}
                            </div>
                        </div>
                    </div>

                    {/* B. About & Events Side-by-Side */}
                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#B600A8]">
                                B. Club Identity &amp; Events
                            </h3>
                            <span className="text-xs text-white/55">
                                Vision/Mission/Values alongside searchable Events &amp; annual brochures
                            </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {renderScreenshotCard(aboutShot, '03 · About — Guiding Principles')}
                            {renderScreenshotCard(eventsShot, '04 · Events & Annual Brochures')}
                        </div>
                    </div>

                    {/* C. Hackathons & Bulletins Side-by-Side */}
                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#FF007F]">
                                C. Hackathons &amp; Bulletins
                            </h3>
                            <span className="text-xs text-white/55">
                                Hackathon presentation paired with searchable club announcements
                            </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {renderScreenshotCard(hackathonsShot, '07 · Hackathons Page')}
                            {renderScreenshotCard(bulletinsShot, '06 · Bulletins & Announcements')}
                        </div>
                    </div>

                    {/* D. Connect & Footer Side-by-Side */}
                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#B600A8]">
                                D. Connect Channels &amp; Footer Architecture
                            </h3>
                            <span className="text-xs text-white/55">
                                Direct communication form, social handles, and full-width club footer
                            </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {renderScreenshotCard(connectShot, '05 · Connect With Us')}
                            {renderScreenshotCard(footerShot, '08 · Club Footer')}
                        </div>
                    </div>
                </section>

                {/* 4. ADMIN PANEL & CONTENT MANAGEMENT */}
                <section
                    aria-labelledby="admin-management-heading"
                    className="rounded-[28px] border border-[#B600A8]/35 bg-[#15121A]/90 p-6 sm:p-10 space-y-8 shadow-2xl"
                >
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF007F] block mb-2">
                                Dynamic Content Workflow · 03
                            </span>
                            <h2 id="admin-management-heading" className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                                Manage Content. Keep the Community Updated.
                            </h2>
                        </div>
                        <span className="text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/75 w-max">
                            Admin Navigation Entry Verified
                        </span>
                    </div>

                    <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-3xl">
                        Accessible via the <strong className="text-white">ADMIN</strong> action in the top navigation bar, the administrative interface supports managing dynamic website content across three core club sections: <strong className="text-white">Events</strong>, <strong className="text-white">Hackathons</strong>, and <strong className="text-white">Bulletins</strong>.
                    </p>

                    {/* Visual Workflow */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                        {[
                            {
                                step: '01',
                                title: 'Admin Panel',
                                desc: 'Open the dedicated Admin interface from the top navigation bar.',
                            },
                            {
                                step: '02',
                                title: 'Manage Content',
                                desc: 'Create or update records for Events, Hackathons, and Bulletins.',
                            },
                            {
                                step: '03',
                                title: 'Update Website Information',
                                desc: 'Updated club content reflects cleanly on the public pages for visitors.',
                            },
                        ].map((node, index, arr) => (
                            <div
                                key={node.step}
                                className="relative rounded-2xl bg-white/[0.04] border border-white/10 p-5 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-2">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF007F]">
                                            Step {node.step}
                                        </span>
                                        {index < arr.length - 1 && (
                                            <span className="text-white/40 font-bold hidden md:inline" aria-hidden="true">
                                                →
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="text-base font-black text-white">{node.title}</h3>
                                    <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed mt-1.5">
                                        {node.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Honest Slot for Admin Dashboard & Add/Edit Screenshots (not fabricated) */}
                    <div className="rounded-2xl border border-dashed border-white/20 bg-black/30 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B600A8]">
                                Admin Dashboard &amp; Editor Screenshots
                            </p>
                            <p className="text-xs sm:text-[13px] text-white/65 leading-relaxed mt-1">
                                Space reserved for the actual Admin Dashboard and Add/Edit interface screenshots when supplied — keeping visual documentation strictly authentic without fabricated mock screens.
                            </p>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/5 border border-white/15 text-white/60 whitespace-nowrap">
                            Events · Hackathons · Bulletins
                        </span>
                    </div>
                </section>

                {/* 5. KEY FEATURES */}
                <section aria-labelledby="key-features-heading" className="border-t border-white/10 pt-12 space-y-8">
                    <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF007F] block mb-2">
                            Platform Capabilities · 04
                        </span>
                        <h2 id="key-features-heading" className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                            Key Features
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {confirmedFeatures.map((feature, idx) => (
                            <div
                                key={feature.title}
                                className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#B600A8]/50 p-6 transition-colors"
                            >
                                <span className="text-[10px] font-mono font-bold text-[#FF007F] block mb-2">
                                    0{idx + 1}
                                </span>
                                <h3 className="text-base font-black text-white tracking-tight mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 6. MY ROLE & CONTRIBUTIONS + 7. TECHNOLOGY STACK */}
                <section className="border-t border-white/10 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* My Contribution */}
                    <div className="lg:col-span-7 rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 space-y-5">
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF007F] block mb-2">
                                Collaborator Scope · 05
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                                My Contribution
                            </h2>
                        </div>

                        <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed">
                            I contributed as a <strong className="text-white">club team member on the APSIT DevOps Club platform</strong>—progressing through <strong className="text-white">Volunteer, Student Coordinator, and Photography &amp; Cinematography Head</strong>—rather than as founder or sole developer of the entire system. My website contributions focused on:
                        </p>

                        <ul className="space-y-2.5">
                            {(project.contributions || []).map((item, idx) => (
                                <li key={idx} className="flex items-start gap-3 text-sm text-white/85 leading-relaxed">
                                    <span className="text-[#FF007F] text-xs mt-1 flex-shrink-0" aria-hidden="true">
                                        ▶
                                    </span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Technology Stack */}
                    <div className="lg:col-span-5 rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 space-y-6">
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#B600A8] block mb-2">
                                Verified Stack · 06
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                                Technology Stack
                            </h2>
                        </div>

                        <div className="space-y-5">
                            {stackCategories.map((group) => (
                                <div key={group.title} className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0">
                                    <h3
                                        className="text-xs font-bold uppercase tracking-[0.2em] mb-2.5"
                                        style={{ color: group.accent }}
                                    >
                                        {group.title}
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {group.items.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/90"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 8. PROJECT LINKS & 9. FINAL SECTION ("Explore the Project") */}
                <section
                    aria-labelledby="explore-project-heading"
                    className="rounded-[28px] border border-white/15 bg-gradient-to-br from-[#16111D] via-[#121017] to-[#1A0D1E] p-8 sm:p-12 text-center space-y-6 shadow-2xl"
                >
                    <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF007F]">
                        Live &amp; Verified · 07
                    </span>
                    <h2 id="explore-project-heading" className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                        Explore the Project
                    </h2>
                    <p className="text-sm sm:text-base text-white/70 max-w-xl mx-auto leading-relaxed">
                        Visit the live APSIT DevOps Club platform on Vercel or return to explore the rest of the DeepVerse portfolio.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-transform duration-300 hover:scale-105"
                            style={{
                                background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                                boxShadow: '0px 4px 16px rgba(181, 1, 167, 0.35), 4px 4px 12px #7721B1 inset',
                                outline: '2px solid white',
                                outlineOffset: '-3px',
                            }}
                        >
                            Visit Live Website ↗
                        </a>

                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white bg-white/5 border border-white/20 hover:border-white/50 hover:bg-white/10 transition-all"
                            >
                                GitHub Repository ↗
                            </a>
                        )}

                        <Link
                            to="/projects"
                            className="rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white/85 bg-white/5 border border-[#B600A8]/50 hover:bg-[#B600A8]/20 transition-all"
                        >
                            Back to All Projects
                        </Link>
                    </div>
                </section>

                {/* Previous / Next Project Navigation */}
                <nav className="pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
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

            {/* Full-Resolution Screenshot Lightbox Modal */}
            <AnimatePresence>
                {activeLightboxShot && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightboxIndex(null)}
                        className="fixed inset-0 z-[130] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
                        role="dialog"
                        aria-modal="true"
                        aria-label={activeLightboxShot.section}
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
                                    {activeLightboxShot.section} ({lightboxIndex + 1}/{gallery.length})
                                </span>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setLightboxIndex((lightboxIndex - 1 + gallery.length) % gallery.length)}
                                        aria-label="Previous screenshot"
                                        className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-bold text-white cursor-pointer"
                                    >
                                        ←
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setLightboxIndex((lightboxIndex + 1) % gallery.length)}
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
                            <div className="bg-[#090B14] max-h-[75vh] overflow-auto flex items-center justify-center p-2">
                                <img
                                    src={activeLightboxShot.url}
                                    alt={activeLightboxShot.caption}
                                    className="w-full h-auto max-h-[72vh] object-contain"
                                />
                            </div>
                            <div className="px-5 py-3 border-t border-white/10 text-xs sm:text-sm text-white/80 font-medium">
                                {activeLightboxShot.caption}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
};

export default DevOpsClubCaseStudy;
