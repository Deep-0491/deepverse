import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion';

const QUICK_NAV_LINKS = [
    { label: 'Home', targetId: 'hero' },
    { label: 'About', targetId: 'about' },
    { label: 'Services', targetId: 'services' },
    { label: 'Projects', targetId: 'projects-horizontal-track' },
    { label: 'Process', targetId: 'process' },
    { label: 'Tech', targetId: 'tech' },
    { label: 'FAQ', targetId: 'faq' },
    { label: 'Contact', targetId: 'contact' },
];

const FOOTER_SERVICES = [
    { label: 'Website Development', serviceValue: 'Website Development' },
    { label: 'UI/UX Design', serviceValue: 'UI/UX Design' },
    { label: 'Full-Stack Development', serviceValue: 'Full-Stack Development' },
    { label: 'Custom Web Applications', serviceValue: 'Custom Web Applications' },
    { label: 'Website Maintenance', serviceValue: 'Website Maintenance & Redesign' },
];

const GitHubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

const LinkedInIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
);

const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
);

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
);

const FooterSection = ({ onSelectService }) => {
    const footerRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();
    const [showPrivacyModal, setShowPrivacyModal] = useState(false);

    // GPU-only scroll-linked curtain lift & top beam expansion below Contact
    const { scrollYProgress } = useScroll({
        target: footerRef,
        offset: ['start end', 'end end'],
    });

    const contentY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [36, 0]);
    const contentScale = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [1, 1] : [0.97, 1]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.35, 1], prefersReducedMotion ? [1, 1, 1] : [0.3, 0.9, 1]);
    const beamScaleX = useTransform(scrollYProgress, [0, 0.85], prefersReducedMotion ? [1, 1] : [0.15, 1]);
    const auraOpacity = useTransform(scrollYProgress, [0, 1], [0.12, 0.35]);

    const scrollToSection = (targetId) => {
        if (targetId === 'hero') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        const el = document.getElementById(targetId);
        if (el) {
            const targetEl = el.closest('.pin-spacer') || el;
            const top = window.scrollY + targetEl.getBoundingClientRect().top;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    };

    const handleServiceLinkClick = (serviceValue) => {
        if (onSelectService) {
            onSelectService(serviceValue);
        }
        scrollToSection('services');
    };

    return (
        <footer
            ref={footerRef}
            id="footer"
            className="w-full bg-[#08080A] text-[#D7E2EA] relative z-50 overflow-x-clip [contain:layout_style]"
        >
            {/* Scroll-linked glowing laser divider separating Contact and Footer */}
            <div className="w-full h-[2px] bg-white/5 relative overflow-hidden">
                <motion.div
                    style={{ scaleX: beamScaleX }}
                    className="w-full h-full origin-center bg-gradient-to-r from-transparent via-[#B600A8] to-transparent shadow-[0_0_20px_rgba(255,0,127,0.75)]"
                />
            </div>

            {/* Pre-feathered ambient radial glow (no heavy multi-pass CSS blur filter) */}
            <motion.div
                style={{
                    opacity: auraOpacity,
                    background:
                        'radial-gradient(ellipse 65% 70% at 50% 100%, rgba(182, 0, 168, 0.55) 0%, rgba(255, 0, 127, 0.28) 38%, rgba(118, 33, 176, 0.08) 65%, transparent 80%)',
                }}
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[280px] pointer-events-none transform-gpu"
            />

            <motion.div
                style={{ y: contentY, scale: contentScale, opacity: contentOpacity }}
                className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-12 sm:pt-14 pb-8 relative z-10"
            >
                {/* Main Compact 4-Column Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
                    {/* 1. Brand Area */}
                    <div className="lg:col-span-4 space-y-3.5">
                        <button
                            type="button"
                            onClick={() => scrollToSection('hero')}
                            className="inline-flex items-center gap-3 group cursor-pointer text-left"
                        >
                            <img
                                src="/logo.png"
                                alt="DeepVerse Logo"
                                loading="lazy"
                                decoding="async"
                                className="h-9 w-auto object-contain filter brightness-0 invert group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="text-lg font-black uppercase tracking-[0.18em] text-white group-hover:text-[#FF007F] transition-colors">
                                DeepVerse
                            </span>
                        </button>

                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-transparent bg-clip-text bg-gradient-to-r from-[#B600A8] to-[#FF007F]">
                            Where Ideas Evolve Into Reality.
                        </p>

                        <p className="text-xs sm:text-[13px] text-white/60 leading-relaxed max-w-xs font-medium">
                            A digital studio focused on website development, full-stack solutions and UI/UX design.
                        </p>
                    </div>

                    {/* 2. Quick Links (all 8 navigation destinations) */}
                    <div className="lg:col-span-3">
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45 mb-3.5">
                            Quick Links
                        </h3>
                        <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                            {QUICK_NAV_LINKS.map((item) => (
                                <li key={item.label}>
                                    <button
                                        type="button"
                                        onClick={() => scrollToSection(item.targetId)}
                                        className="text-xs sm:text-[13px] font-medium text-white/75 hover:text-[#FF007F] hover:translate-x-1 transition-all duration-200 cursor-pointer inline-flex items-center gap-1.5 text-left"
                                    >
                                        <span>{item.label}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 3. Services */}
                    <div className="lg:col-span-2">
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45 mb-3.5">
                            Services
                        </h3>
                        <ul className="space-y-2">
                            {FOOTER_SERVICES.map((service) => (
                                <li key={service.label}>
                                    <button
                                        type="button"
                                        onClick={() => handleServiceLinkClick(service.serviceValue)}
                                        className="text-xs sm:text-[13px] font-medium text-white/75 hover:text-[#FF007F] hover:translate-x-1 transition-all duration-200 cursor-pointer text-left"
                                    >
                                        {service.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 4. Social Links */}
                    <div className="lg:col-span-3">
                        <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45 mb-3.5">
                            Connect
                        </h3>
                        <div className="flex flex-col gap-2.5">
                            <a
                                href="https://github.com/Deep-0491"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-white/75 hover:text-white group transition-colors w-max"
                            >
                                <span className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 group-hover:border-[#B600A8]/70 group-hover:bg-[#B600A8]/20 flex items-center justify-center transition-all">
                                    <GitHubIcon />
                                </span>
                                <span>GitHub</span>
                                <span className="text-white/35 group-hover:text-[#FF007F] transition-colors">↗</span>
                            </a>

                            <a
                                href="https://linkedin.com/in/deepvarkute04"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-white/75 hover:text-white group transition-colors w-max"
                            >
                                <span className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 group-hover:border-[#B600A8]/70 group-hover:bg-[#B600A8]/20 flex items-center justify-center transition-all">
                                    <LinkedInIcon />
                                </span>
                                <span>LinkedIn</span>
                                <span className="text-white/35 group-hover:text-[#FF007F] transition-colors">↗</span>
                            </a>

                            <a
                                href="https://www.instagram.com/deepverse_studio?dmpr=MTZqeHZsbnlycXJncg=="
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-white/75 hover:text-white group transition-colors w-max"
                            >
                                <span className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 group-hover:border-[#B600A8]/70 group-hover:bg-[#B600A8]/20 flex items-center justify-center transition-all">
                                    <InstagramIcon />
                                </span>
                                <span>Instagram</span>
                                <span className="text-white/35 group-hover:text-[#FF007F] transition-colors">↗</span>
                            </a>

                            <a
                                href="https://wa.me/919225575669"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-white/75 hover:text-white group transition-colors w-max"
                            >
                                <span className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 group-hover:border-[#B600A8]/70 group-hover:bg-[#B600A8]/20 flex items-center justify-center transition-all">
                                    <WhatsAppIcon />
                                </span>
                                <span>WhatsApp (+91 9225575669)</span>
                                <span className="text-white/35 group-hover:text-[#FF007F] transition-colors">↗</span>
                            </a>

                            <a
                                href="mailto:hello.deepverse@gmail.com"
                                className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-white/75 hover:text-white group transition-colors w-max"
                            >
                                <span className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 group-hover:border-[#B600A8]/70 group-hover:bg-[#B600A8]/20 flex items-center justify-center transition-all">
                                    <MailIcon />
                                </span>
                                <span>hello.deepverse@gmail.com</span>
                                <span className="text-white/35 group-hover:text-[#FF007F] transition-colors">↗</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* 5. Bottom Bar */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
                    <p className="font-medium text-center sm:text-left">
                        © 2026 DeepVerse. All Rights Reserved.
                    </p>

                    <div className="flex items-center gap-5">
                        <button
                            type="button"
                            onClick={() => setShowPrivacyModal(true)}
                            className="hover:text-white transition-colors cursor-pointer font-medium"
                        >
                            Privacy Policy
                        </button>

                        <button
                            type="button"
                            onClick={() => scrollToSection('hero')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#B600A8]/70 hover:bg-[#B600A8]/20 text-white/80 hover:text-white text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer"
                        >
                            <span>Back to Top</span>
                            <span aria-hidden="true">↑</span>
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Lightweight Privacy Policy Modal */}
            <AnimatePresence>
                {showPrivacyModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowPrivacyModal(false)}
                        className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.94, y: 16 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 16 }}
                            transition={{ duration: 0.2 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md rounded-2xl bg-[#121216] border border-white/15 p-6 shadow-2xl text-white"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="privacy-modal-title"
                        >
                            <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                                <h3 id="privacy-modal-title" className="text-base font-bold tracking-tight">
                                    Privacy Policy · DeepVerse
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => setShowPrivacyModal(false)}
                                    aria-label="Close privacy policy"
                                    className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/15 text-white/75 flex items-center justify-center text-xs cursor-pointer"
                                >
                                    ✕
                                </button>
                            </div>
                            <div className="space-y-3 mt-4 text-xs sm:text-[13px] text-white/75 leading-relaxed">
                                <p>
                                    DeepVerse respects your privacy. Details shared through the enquiry form (name, email, service selection, and project brief) are used strictly to communicate about your project, collaboration, or role enquiry.
                                </p>
                                <p>
                                    No personal information is sold or shared with third-party marketers. Enquiries submitted via the contact form open directly in WhatsApp, or you can email{' '}
                                    <a href="mailto:hello.deepverse@gmail.com" className="text-[#FF007F] hover:underline">
                                        hello.deepverse@gmail.com
                                    </a>
                                    .
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </footer>
    );
};

export default FooterSection;
