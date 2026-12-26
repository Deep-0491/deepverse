import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FadeIn } from './FadeIn';

const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </svg>
);

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
);

const LinkedInIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
    </svg>
);

const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
        <circle cx="12" cy="10" r="3"></circle>
    </svg>
);

const ENQUIRY_TYPES = [
    'Project',
    'Job Opportunity',
    'Collaboration',
    'Other Enquiry',
];

const SERVICE_OPTIONS = [
    'Website Development',
    'UI/UX Design',
    'Full-Stack Development',
    'Custom Web Applications',
    'Website Maintenance & Redesign',
    'Not Applicable / Role Enquiry',
];

const BUDGET_OPTIONS = [
    'Not decided yet',
    'Under ₹15,000',
    '₹15,000 – ₹35,000',
    '₹35,000 – ₹75,000',
    '₹75,000+ / Custom',
];

const ContactSection = ({ selectedService = '' }) => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { margin: '250px 0px' });
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [enquiryType, setEnquiryType] = useState('');
    const [serviceRequired, setServiceRequired] = useState('');
    const [budget, setBudget] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (selectedService) {
            setEnquiryType('Project');
            setServiceRequired(selectedService);
        }
    }, [selectedService]);

    const PHONE_NUMBER = "919225575669"; // Defaulting to India country code 91
    const EMAIL_ADDRESS = "hello.deepverse@gmail.com";
    const LINKEDIN_URL = "https://linkedin.com/in/deepvarkute04";

    const handleWhatsAppSubmit = (e) => {
        e.preventDefault();
        if (!name.trim() || !enquiryType || !serviceRequired || !description.trim()) return;

        const lines = [
            `Hi Deep, my name is ${name.trim()}.`,
            email.trim() ? `Email: ${email.trim()}` : null,
            `Enquiry Type: ${enquiryType}`,
            `Service Required: ${serviceRequired}`,
            budget ? `Budget Range: ${budget}` : null,
            '',
            description.trim(),
        ].filter((line) => line !== null);

        const encodedText = encodeURIComponent(lines.join('\n'));
        const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodedText}`;
        const openedWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        if (!openedWindow) {
            window.location.href = whatsappUrl;
        }
    };

    return (
        <section ref={sectionRef} id="contact" className="w-full min-h-[100vh] bg-[#0C0C0C] text-[#E0E0E0] flex items-center justify-center relative z-50 overflow-hidden py-24 px-6 md:px-12 lg:px-20 border-t border-[rgba(182,0,168,0.2)] [contain:layout_style]">

            {/* Pre-feathered ambient background glow effects (no redundant multi-pass blur-3xl shader) */}
            <div className="absolute top-[15%] left-[5%] w-[460px] h-[460px] rounded-full opacity-30 pointer-events-none z-0 transform-gpu" style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.55) 0%, rgba(182,0,168,0.18) 40%, transparent 72%)' }}></div>
            <div className="absolute bottom-[5%] right-[5%] w-[560px] h-[560px] rounded-full opacity-30 pointer-events-none z-0 transform-gpu" style={{ background: 'radial-gradient(circle, rgba(255,0,127,0.5) 0%, rgba(255,0,127,0.15) 40%, transparent 72%)' }}></div>

            {/* PORTED 3D DECORATIVE ELEMENTS (Paused cleanly when Contact is off-screen) */}
            {/* 1. 3D Glass Sphere */}
            <FadeIn delay={0.2} x={-50} y={50} duration={1} className="absolute top-[4%] left-[2%] pointer-events-none opacity-60 z-0 hidden lg:block">
                <motion.div animate={isInView ? { y: [0, -20, 0] } : { y: 0 }} transition={isInView ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }} className="w-24 h-24 md:w-32 md:h-32 rounded-full relative overflow-hidden backdrop-blur-md border border-white/30 shadow-[0_20px_50px_rgba(182,0,168,0.4),inset_0_10px_20px_rgba(255,255,255,0.6),inset_0_-10px_20px_rgba(0,0,0,0.8)] flex items-center justify-center transform-gpu">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#7621B0]/60 to-[#FF007F]/60 mix-blend-color-burn"></div>
                    <div className="absolute top-2 left-4 w-6 h-3 bg-white/40 rounded-full rotate-[-45deg] blur-[2px]"></div>
                </motion.div>
            </FadeIn>

            {/* 2. Holographic Neon Pill */}
            <FadeIn delay={0.4} x={50} y={-50} duration={1.2} className="absolute top-[30%] right-[3%] md:right-[8%] pointer-events-none opacity-70 z-0">
                <motion.div animate={isInView ? { y: [0, 20, 0], rotate: [20, 30, 20] } : { y: 0, rotate: 20 }} transition={isInView ? { duration: 5, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }} className="w-16 h-32 md:w-20 md:h-40 rounded-full border border-[#FF007F]/60 shadow-[0_0_40px_rgba(255,0,127,0.4),inset_0_0_20px_rgba(255,0,127,0.3)] bg-gradient-to-b from-transparent via-[#B600A8]/20 to-transparent relative overflow-hidden transform-gpu">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                </motion.div>
            </FadeIn>

            {/* 3. Wireframe Orbit */}
            <FadeIn delay={0.5} x={0} y={50} duration={1} className="absolute bottom-[10%] left-[8%] md:left-[12%] pointer-events-none opacity-50 z-0 hidden md:block">
                <div className={`w-40 h-40 md:w-48 md:h-48 rounded-full border-[2px] border-dashed border-[#B600A8]/40 flex items-center justify-center shadow-[0_0_30px_rgba(118,33,176,0.2)] transform-gpu ${isInView ? 'animate-[spin_20s_linear_infinite]' : ''}`}>
                    <div className="w-full h-12 rounded-[50%] border-2 border-[#FF007F]/50 absolute rotate-45 shadow-[inset_0_0_15px_rgba(255,0,127,0.3)]"></div>
                    <div className="w-full h-12 rounded-[50%] border-2 border-[#7621B0]/50 absolute -rotate-45 shadow-[inset_0_0_15px_rgba(118,33,176,0.3)]"></div>
                </div>
            </FadeIn>

            {/* 4. Glowing 3D Pyramid/Prism (CSS radial aura replaces slow per-frame SVG drop-shadow rasterizer) */}
            <FadeIn delay={0.3} x={0} y={-20} duration={1.5} className="absolute bottom-[15%] right-[10%] md:right-[15%] pointer-events-none opacity-80 z-0">
                <div className="relative flex items-center justify-center">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full pointer-events-none"
                        style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.55) 0%, transparent 70%)' }}
                    />
                    <motion.svg animate={isInView ? { rotateY: [0, 360], y: [0, -15, 0] } : { rotateY: 0, y: 0 }} transition={isInView ? { rotateY: { duration: 10, repeat: Infinity, ease: "linear" }, y: { duration: 3, repeat: Infinity, ease: "easeInOut" } } : { duration: 0.2 }} width="100" height="100" viewBox="0 0 100 100" className="w-[80px] h-[80px] md:w-[120px] md:h-[120px] transform-gpu relative z-10">
                        <polygon points="50,15 90,85 10,85" fill="url(#prismGrad2)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeLinejoin="round" />
                        <polygon points="50,15 50,85 10,85" fill="rgba(255,0,127,0.4)" stroke="none" />
                        <defs>
                            <linearGradient id="prismGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="rgba(255,0,127,0.6)" />
                                <stop offset="100%" stopColor="rgba(118,33,176,0.2)" />
                            </linearGradient>
                        </defs>
                    </motion.svg>
                </div>
            </FadeIn>
            {/* END PORTED UI */}

            <div className="w-full max-w-7xl relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-12 md:gap-10">

                {/* Left Side: Heading + Get in Touch Card */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="w-full md:w-[46%] flex flex-col justify-between gap-8"
                >
                    <div>
                        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF007F] bg-[#7621B0]/20 border border-[#B600A8]/40 px-3.5 py-1.5 rounded-full mb-5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF007F]" />
                            Let&apos;s Build Together
                        </span>

                        <h2 className="text-[clamp(2.4rem,4.6vw,58px)] font-sans font-extrabold tracking-tight text-white leading-[1.08] mb-5">
                            Let&apos;s Build the{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7621B0] via-[#B600A8] to-[#FF007F]">
                                Future
                            </span>{' '}
                            Together
                        </h2>

                        <p className="text-[#a0a0a0] text-base sm:text-lg font-medium leading-relaxed max-w-md">
                            Looking to launch a website, redesign your product, collaborate, or discuss a developer role? Reach out directly.
                        </p>
                    </div>

                    {/* Get in touch Info Card */}
                    <div className="bg-[#121212]/90 backdrop-blur-md border border-white/10 rounded-3xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.45)] space-y-5">
                        <h3 className="text-lg font-bold text-white tracking-tight">Get in touch</h3>

                        <div className="space-y-4">
                            <a
                                href={`mailto:${EMAIL_ADDRESS}`}
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7621B0] to-[#FF007F] flex items-center justify-center text-white shadow-[0_4px_15px_rgba(182,0,168,0.35)] group-hover:scale-105 transition-transform">
                                    <MailIcon />
                                </div>
                                <div>
                                    <span className="block text-xs font-bold text-white/50 uppercase tracking-wider">Email me</span>
                                    <span className="text-sm font-semibold text-white group-hover:text-[#FF007F] transition-colors">
                                        {EMAIL_ADDRESS}
                                    </span>
                                </div>
                            </a>

                            <a
                                href={`https://wa.me/${PHONE_NUMBER}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7621B0] to-[#B600A8] flex items-center justify-center text-white shadow-[0_4px_15px_rgba(118,33,176,0.35)] group-hover:scale-105 transition-transform">
                                    <WhatsAppIcon />
                                </div>
                                <div>
                                    <span className="block text-xs font-bold text-white/50 uppercase tracking-wider">WhatsApp / Call</span>
                                    <span className="text-sm font-semibold text-white group-hover:text-[#25D366] transition-colors">
                                        +91 9225575669
                                    </span>
                                </div>
                            </a>

                            <a
                                href={LINKEDIN_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#B600A8] to-[#FF007F] flex items-center justify-center text-white shadow-[0_4px_15px_rgba(255,0,127,0.3)] group-hover:scale-105 transition-transform">
                                    <LinkedInIcon />
                                </div>
                                <div>
                                    <span className="block text-xs font-bold text-white/50 uppercase tracking-wider">LinkedIn</span>
                                    <span className="text-sm font-semibold text-white group-hover:text-[#FF007F] transition-colors">
                                        linkedin.com/in/deepvarkute04
                                    </span>
                                </div>
                            </a>

                            <div className="flex items-center gap-4 pt-1 border-t border-white/5">
                                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#FF007F]">
                                    <LocationIcon />
                                </div>
                                <div>
                                    <span className="block text-xs font-bold text-white/50 uppercase tracking-wider">Studio &amp; Location</span>
                                    <span className="text-sm font-medium text-white/80">
                                        DeepVerse • Thane, India
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side: The Glass Form */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                    className="w-full md:w-[50%] lg:w-[48%] bg-[#121212]/90 backdrop-blur-md border border-white/10 rounded-[2rem] p-7 sm:p-9 shadow-[0_30px_60px_rgba(0,0,0,0.5)] flex flex-col justify-center"
                >
                    <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-white whitespace-nowrap">Send a message</h3>
                        <span className="text-[10px] uppercase font-bold tracking-widest bg-white/10 text-white/70 px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0">
                            WhatsApp Direct
                        </span>
                    </div>
                    <p className="text-[#888888] text-xs sm:text-sm mb-6 font-medium">
                        Fill in your details below — opens directly in WhatsApp on +91 9225575669.
                    </p>

                    <form onSubmit={handleWhatsAppSubmit} className="flex flex-col gap-4">
                        {/* Name & Email */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your Name"
                                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-[#B600A8]/70 focus:bg-[#202020] transition-all duration-300 font-medium"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@company.com"
                                    className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-[#B600A8]/70 focus:bg-[#202020] transition-all duration-300 font-medium"
                                />
                            </div>
                        </div>

                        {/* Enquiry Type & Service Required */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                                    Enquiry Type
                                </label>
                                <select
                                    required
                                    value={enquiryType}
                                    onChange={(e) => setEnquiryType(e.target.value)}
                                    aria-label="Enquiry Type"
                                    className={`w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#B600A8]/70 focus:bg-[#202020] transition-all duration-300 font-medium cursor-pointer ${
                                        enquiryType ? 'text-white' : 'text-white/35'
                                    }`}
                                >
                                    <option value="" disabled className="bg-[#1A1A1A] text-white/40">
                                        Select type
                                    </option>
                                    {ENQUIRY_TYPES.map((option) => (
                                        <option key={option} value={option} className="bg-[#1A1A1A] text-white">
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                                    Service Required
                                </label>
                                <select
                                    required
                                    value={serviceRequired}
                                    onChange={(e) => setServiceRequired(e.target.value)}
                                    aria-label="Service Required"
                                    className={`w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#B600A8]/70 focus:bg-[#202020] transition-all duration-300 font-medium cursor-pointer ${
                                        serviceRequired ? 'text-white' : 'text-white/35'
                                    }`}
                                >
                                    <option value="" disabled className="bg-[#1A1A1A] text-white/40">
                                        Select service
                                    </option>
                                    {SERVICE_OPTIONS.map((option) => (
                                        <option key={option} value={option} className="bg-[#1A1A1A] text-white">
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Budget Range (Optional) */}
                        <div>
                            <label className="block text-xs font-semibold text-white/80 mb-1.5">
                                Budget Range <span className="text-white/35 font-normal">(Optional)</span>
                            </label>
                            <select
                                value={budget}
                                onChange={(e) => setBudget(e.target.value)}
                                aria-label="Budget Range"
                                className={`w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#B600A8]/70 focus:bg-[#202020] transition-all duration-300 font-medium cursor-pointer ${
                                    budget ? 'text-white' : 'text-white/35'
                                }`}
                            >
                                <option value="" className="bg-[#1A1A1A] text-white/40">
                                    Select a budget range (optional)
                                </option>
                                {BUDGET_OPTIONS.map((option) => (
                                    <option key={option} value={option} className="bg-[#1A1A1A] text-white">
                                        {option}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Project Description */}
                        <div>
                            <label className="block text-xs font-semibold text-white/80 mb-1.5">
                                Project Description
                            </label>
                            <textarea
                                required
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Tell us about your project goals, role, or timeline..."
                                rows={4}
                                className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-[#B600A8]/70 focus:bg-[#202020] transition-all duration-300 font-medium resize-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full text-white font-bold uppercase tracking-widest text-xs sm:text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] shadow-[0_8px_25px_rgba(182,0,168,0.35)] cursor-pointer mt-1"
                            style={{
                                background: 'linear-gradient(90deg, #7621B0 0%, #B600A8 50%, #FF007F 100%)',
                            }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="22" y1="2" x2="11" y2="13"></line>
                                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                            </svg>
                            Send Message
                        </button>
                    </form>

                    <div className="flex items-center gap-2 mt-5">
                        <div className="w-2 h-2 rounded-full bg-[#25D366] shadow-[0_0_10px_#25D366]"></div>
                        <span className="text-white/40 text-xs font-medium tracking-wide">Usually replies within a few hours</span>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default ContactSection;
