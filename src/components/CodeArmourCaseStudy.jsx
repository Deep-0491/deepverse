import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CustomCursor } from './CustomCursor';

const CodeArmourCaseStudy = ({ project, prevProject, nextProject }) => {
    const navigate = useNavigate();
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const gallery = project.gallery || [];
    const coverShot = gallery[0];
    const overviewShot = gallery[1];
    const scannerShot = gallery[2];
    const historyShot = gallery[3];
    const aboutShot = gallery[4];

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

    const coreFeatures = [
        {
            title: 'Code Editor and File Upload',
            desc: 'Built-in Monaco Editor workspace allowing developers to paste source code directly or upload local code files for review.',
        },
        {
            title: 'Multiple Programming Language Selection',
            desc: 'Language dropdown selector supporting scanning across languages such as Python, JavaScript, Java, and C/C++.',
        },
        {
            title: 'AI-Assisted Code Analysis',
            desc: 'Connects the frontend scanner to a CodeBERT-based deep learning analysis workflow designed to inspect source code semantics.',
        },
        {
            title: 'Vulnerability Detection',
            desc: 'Surfaces potential vulnerability patterns with SQL Injection (Line 24) and Hardcoded Credentials clearly demonstrated in the scan results screenshot.',
        },
        {
            title: 'Severity-Based Findings',
            desc: 'Categorizes reported findings into Critical, High, Medium, Low, and Info severity buckets alongside line references.',
        },
        {
            title: 'Scan History Management',
            desc: 'Dedicated History view displaying scanned filenames, timestamps, programming language, line counts, plus Refresh and Clear History actions.',
        },
        {
            title: 'Cloud-Based Scan Record Storage',
            desc: 'Scan records are stored in Cloud Firestore so previously analyzed code submissions stay accessible across sessions.',
        },
        {
            title: 'English and Hindi Interface',
            desc: 'Built-in language switcher in the navigation bar allowing users to toggle the platform interface between English and Hindi.',
        },
        {
            title: 'Light and Dark Theme Support',
            desc: 'Theme toggle control in the top header supporting both dark and light viewing modes cleanly.',
        },
    ];

    const workflowSteps = [
        {
            step: '01',
            title: 'Input Code',
            desc: 'Users paste source code directly into the Monaco Editor or upload a code file and choose the programming language.',
        },
        {
            step: '02',
            title: 'AI Analysis',
            desc: 'The CodeBERT-based analysis workflow examines code semantics to identify potential vulnerability patterns.',
        },
        {
            step: '03',
            title: 'Get Results',
            desc: 'Users receive vulnerability findings with severity levels, line references, and recommendations.',
        },
    ];

    const stackCategories = [
        {
            title: 'Frontend',
            accent: '#FF007F',
            items: ['React', 'Tailwind CSS', 'Monaco Editor'],
        },
        {
            title: 'Backend',
            accent: '#B600A8',
            items: ['FastAPI'],
        },
        {
            title: 'AI / Machine Learning',
            accent: '#FF007F',
            items: ['CodeBERT', 'PyTorch'],
        },
        {
            title: 'Database',
            accent: '#B600A8',
            items: ['Firebase / Cloud Firestore'],
        },
        {
            title: 'MLOps',
            accent: '#7621B0',
            items: ['MLflow'],
        },
        {
            title: 'DevOps',
            accent: '#B600A8',
            items: ['Docker'],
        },
        {
            title: 'CI/CD',
            accent: '#7621B0',
            items: ['GitHub Actions'],
        },
    ];

    const openShotById = (shotId) => {
        const idx = gallery.findIndex((item) => item.id === shotId);
        if (idx >= 0) setLightboxIndex(idx);
    };

    // Masks the small top-right demo account pill cleanly without disturbing product navigation
    const renderProfileBadgeMask = (isCoverAspect = false) => (
        <div
            aria-hidden="true"
            className={`absolute top-[0.9%] left-[78.3%] w-[12.0%] ${
                isCoverAspect ? 'h-[7.3%]' : 'h-[6.3%]'
            } rounded-md bg-[#090A0D] border border-white/10 flex items-center justify-center pointer-events-none select-none z-10 overflow-hidden`}
        >
            <span className="text-[6px] sm:text-[8.5px] font-medium text-white/65 tracking-tight whitespace-nowrap px-1">
                Demo User
            </span>
        </div>
    );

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
                <div className="w-full bg-[#090B10] overflow-hidden relative">
                    <img
                        src={shot.url}
                        alt={shot.caption}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto block object-contain group-hover:scale-[1.015] transition-transform duration-500"
                    />
                    {renderProfileBadgeMask(shot.id === 'home-hero')}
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
                {/* 01. PROJECT HERO */}
                <section aria-labelledby="codearmour-hero-title">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col gap-5"
                    >
                        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                            <span className="text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#B600A8]/20 text-[#FF007F] border border-[#B600A8]/40">
                                AI-Powered Application Security | SAST
                            </span>
                            <span className="text-[11px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-white/[0.04] text-white/80 border border-white/15">
                                {project.scopeLabel || 'Frontend & UI/UX Contribution'}
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                                {project.year}
                            </span>
                        </div>

                        <div>
                            <h1
                                id="codearmour-hero-title"
                                className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.06]"
                            >
                                {project.name}
                            </h1>
                            <p className="text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-[#FF007F] mt-2">
                                AI-Powered Static Application Security Testing Platform
                            </p>
                        </div>

                        <p className="text-base sm:text-xl text-white/75 max-w-3xl leading-relaxed font-medium">
                            An intelligent code security analysis platform designed to identify potential vulnerabilities in source code and present actionable security insights.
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

                        {/* Hero Actions */}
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
                                Live Demo ↗
                            </a>

                            <button
                                type="button"
                                onClick={() => navigate('/#projects-horizontal-track')}
                                className="rounded-full px-5 py-3 text-xs font-bold uppercase tracking-widest text-white/85 bg-white/5 border border-white/20 hover:border-[#B600A8]/60 hover:bg-white/10 cursor-pointer transition-all"
                            >
                                ← Back to Projects
                            </button>
                        </div>
                    </motion.div>

                    {/* Browser Mockup Frame using Actual Homepage Screenshot */}
                    {coverShot && (
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.1 }}
                            className="mt-8 rounded-[22px] sm:rounded-[28px] overflow-hidden border border-white/15 bg-[#121016] shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
                        >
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
                                    https://code-armour-ai.vercel.app/
                                </a>
                                <button
                                    type="button"
                                    onClick={() => openShotById(coverShot.id)}
                                    className="text-[10px] font-bold uppercase tracking-wider text-[#FF007F] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                                >
                                    Zoom ⤢
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={() => openShotById(coverShot.id)}
                                className="w-full block bg-[#090B10] cursor-pointer focus:outline-none relative"
                                aria-label="View CodeArmour AI homepage screenshot at larger size"
                            >
                                <img
                                    src={coverShot.url}
                                    alt="CodeArmour AI Homepage Screenshot"
                                    className="w-full h-auto block object-contain"
                                />
                                {renderProfileBadgeMask(true)}
                            </button>
                        </motion.div>
                    )}
                </section>

                {/* 02. PROJECT OVERVIEW */}
                <section aria-labelledby="codearmour-about-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-white/10 pt-12">
                    <div className="lg:col-span-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF007F] block mb-2">
                            Overview · 01
                        </span>
                        <h2 id="codearmour-about-heading" className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                            About the Project
                        </h2>
                    </div>

                    <div className="lg:col-span-8 bg-white/[0.03] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
                        <p className="text-white/85 text-base sm:text-lg leading-relaxed font-medium">
                            CodeArmour AI focuses on improving source code security through AI-assisted vulnerability analysis. Users can enter code or upload a file, select a programming language, run a security scan and review the resulting findings with severity levels.
                        </p>
                        <p className="text-sm sm:text-[15px] text-white/70 leading-relaxed">
                            The platform also provides scan history to access previously analyzed code submissions, helping developers review past issues and track changes efficiently.
                        </p>
                    </div>
                </section>

                {/* 03. PLATFORM SHOWCASE (ALL 5 SUPPLIED SCREENSHOTS) */}
                <section aria-labelledby="codearmour-showcase-heading" className="border-t border-white/10 pt-12 space-y-12">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#B600A8] block mb-2">
                                Platform Walkthrough · 02
                            </span>
                            <h2 id="codearmour-showcase-heading" className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                                Platform Showcase
                            </h2>
                        </div>
                        <p className="text-xs sm:text-sm text-white/60 font-medium">
                            Click any screenshot to inspect the interface at full size ({gallery.length} actual screenshots).
                        </p>
                    </div>

                    {/* A. HOME PAGE */}
                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#FF007F]">
                                A. Home Page &amp; Overview Entry
                            </h3>
                            <span className="text-xs text-white/55">
                                AI scanner introduction, main navigation, Start Scanning CTA &amp; capabilities
                            </span>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {renderScreenshotCard(coverShot, '01 · Home Hero & Navigation')}
                            {renderScreenshotCard(overviewShot, '02 · Why CodeArmour AI & Vulnerability Scope')}
                        </div>
                    </div>

                    {/* B. SECURITY SCANNER & C. VULNERABILITY ANALYSIS RESULTS */}
                    <div className="space-y-5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#B600A8]">
                                B. Security Scanner &amp; C. Vulnerability Analysis Results
                            </h3>
                            <span className="text-xs text-white/55">
                                Monaco Editor workspace paired with real-time severity-ranked scan findings
                            </span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                            <div className="lg:col-span-7">
                                {renderScreenshotCard(scannerShot, '03 · Security Scanner & Scan Results')}
                            </div>

                            <div className="lg:col-span-5 space-y-4">
                                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 space-y-3">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF007F] block">
                                        B · Security Scanner
                                    </span>
                                    <ul className="space-y-2 text-xs sm:text-[13px] text-white/80 leading-relaxed">
                                        <li className="flex items-start gap-2">
                                            <span className="text-[#FF007F] mt-0.5" aria-hidden="true">▶</span>
                                            <span>Code editor workspace powered by Monaco Editor (Python with 90 lines shown).</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-[#FF007F] mt-0.5" aria-hidden="true">▶</span>
                                            <span>Programming language selection dropdown &amp; file Upload support.</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-[#FF007F] mt-0.5" aria-hidden="true">▶</span>
                                            <span>Clear and Scan Code actions paired with a dedicated Scan Results panel.</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 space-y-3">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B600A8] block">
                                        C · Vulnerability Analysis Results
                                    </span>
                                    <ul className="space-y-2 text-xs sm:text-[13px] text-white/80 leading-relaxed">
                                        <li className="flex items-start gap-2">
                                            <span className="text-[#B600A8] mt-0.5" aria-hidden="true">▶</span>
                                            <span>Summary buckets across Critical, High, Medium, Low, and Info severity levels.</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-[#B600A8] mt-0.5" aria-hidden="true">▶</span>
                                            <span>Visibly flags <strong className="text-white">SQL Injection (Line 24 · HIGH)</strong> and Hardcoded Credentials (Lines 10 &amp; 11 · MEDIUM) in the supplied scan.</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* D. SCAN HISTORY & E. ABOUT AND WORKFLOW */}
                    <div className="space-y-5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#FF007F]">
                                D. Scan History &amp; E. About and Workflow
                            </h3>
                            <span className="text-xs text-white/55">
                                Cloud-stored scan logs paired with the three-step CodeBERT workflow
                            </span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                {renderScreenshotCard(historyShot, '04 · Cloud Scan History')}
                                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-2">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF007F] block">
                                        D · History Controls
                                    </span>
                                    <p className="text-xs sm:text-[13px] text-white/75 leading-relaxed">
                                        Displays previously scanned files with timestamps, programming language, line counts, total issue counts, severity breakdown, and Refresh / Clear History actions.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {renderScreenshotCard(aboutShot, '05 · About & Technology Stack')}
                                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-3">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B600A8] block">
                                        E · Three-Step Analysis Workflow
                                    </span>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                        {workflowSteps.map((wf) => (
                                            <div key={wf.step} className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                                                <span className="text-[10px] font-mono font-bold text-[#FF007F] block">
                                                    {wf.step}
                                                </span>
                                                <span className="text-xs font-bold text-white block mt-0.5">
                                                    {wf.title}
                                                </span>
                                                <p className="text-[11px] text-white/65 leading-snug mt-1">
                                                    {wf.desc}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 04. KEY FEATURES */}
                <section aria-labelledby="codearmour-features-heading" className="border-t border-white/10 pt-12 space-y-8">
                    <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF007F] block mb-2">
                            Platform Capabilities · 03
                        </span>
                        <h2 id="codearmour-features-heading" className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                            Core Platform Features
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {coreFeatures.map((feature, idx) => (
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

                {/* 05. MY CONTRIBUTION + 06. TECHNOLOGY STACK (Same 2-Column Asymmetric Layout as APSIT DevOps Club) */}
                <section className="border-t border-white/10 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Wider My Contribution Card */}
                    <div className="lg:col-span-7 rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 space-y-5">
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF007F] block mb-2">
                                Frontend &amp; Design Scope · 04
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                                My Contribution
                            </h2>
                        </div>

                        <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed">
                            I contributed to <strong className="text-white">CodeArmour AI</strong> primarily through <strong className="text-white">frontend development and UI/UX design</strong>, helping shape the user-facing experience of the security analysis platform.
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

                    {/* Technology Stack Card */}
                    <div className="lg:col-span-5 rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 space-y-5">
                        <div>
                            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#B600A8] block mb-2">
                                Architecture Overview · 05
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                                Technology Stack
                            </h2>
                            <p className="text-[11.5px] text-white/55 mt-1.5 leading-relaxed">
                                Project-wide stack visible in the platform architecture.
                            </p>
                        </div>

                        <div className="space-y-3.5">
                            {stackCategories.map((group) => (
                                <div key={group.title} className="border-t border-white/10 pt-3 first:border-t-0 first:pt-0">
                                    <h3
                                        className="text-[10.5px] font-bold uppercase tracking-[0.2em] mb-2"
                                        style={{ color: group.accent }}
                                    >
                                        {group.title}
                                    </h3>
                                    <div className="flex flex-wrap gap-1.5">
                                        {group.items.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-[11.5px] font-semibold px-2.5 py-1 rounded-full bg-white/5 border border-white/15 text-white/90"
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

                {/* 07. PROJECT LINKS & 08. FINAL CTA ("Explore CodeArmour AI") */}
                <section
                    aria-labelledby="codearmour-explore-heading"
                    className="rounded-[28px] border border-white/15 bg-gradient-to-br from-[#16111D] via-[#121017] to-[#1A0D1E] p-8 sm:p-12 text-center space-y-6 shadow-2xl"
                >
                    <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF007F]">
                        Live Project · 06
                    </span>
                    <h2 id="codearmour-explore-heading" className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                        Explore CodeArmour AI
                    </h2>
                    <p className="text-sm sm:text-base text-white/70 max-w-xl mx-auto leading-relaxed">
                        Discover how AI-assisted source code analysis can help identify potential security vulnerabilities.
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
                            Visit Live Project ↗
                        </a>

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
                            <div className="bg-[#090B10] max-h-[75vh] overflow-auto flex items-center justify-center p-2">
                                <div className="relative w-fit mx-auto">
                                    <img
                                        src={activeLightboxShot.url}
                                        alt={activeLightboxShot.caption}
                                        className="block max-w-full h-auto max-h-[72vh] object-contain"
                                    />
                                    {renderProfileBadgeMask(activeLightboxShot.id === 'home-hero')}
                                </div>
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

export default CodeArmourCaseStudy;
