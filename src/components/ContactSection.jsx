import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from './FadeIn';

const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </svg>
);

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
);

const LinkedInIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
    </svg>
);

const ContactSection = () => {
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');

    const PHONE_NUMBER = "919699413814"; // Defaulting to India country code 91
    const EMAIL_ADDRESS = "deepvarkute04@gmail.com";
    const LINKEDIN_URL = "https://linkedin.com/in/deepvarkute04";

    const handleWhatsAppSubmit = (e) => {
        e.preventDefault();
        if (!name.trim() || !message.trim()) return;

        const text = `Hi Deep, my name is ${name}.\n\n${message}`;
        const encodedText = encodeURIComponent(text);
        const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodedText}`;
        const openedWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        if (!openedWindow) {
            window.location.href = whatsappUrl;
        }
    };

    return (
        <section id="contact" className="w-full min-h-[100vh] bg-[#0C0C0C] text-[#E0E0E0] flex items-center justify-center relative z-50 overflow-hidden py-24 px-6 md:px-12 lg:px-24 border-t border-[rgba(182,0,168,0.2)]">

            {/* Ambient Background Glow Effects */}
            <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] rounded-full mix-blend-screen opacity-10 blur-[120px] animate-pulse pointer-events-none z-0" style={{ background: 'radial-gradient(circle, #B600A8 0%, transparent 70%)' }}></div>
            <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] rounded-full mix-blend-screen opacity-10 blur-[150px] pointer-events-none z-0" style={{ background: 'radial-gradient(circle, #FF007F 0%, transparent 70%)' }}></div>

            {/* PORTED 3D DECORATIVE ELEMENTS FROM ABOUT SECTION */}
            {/* 1. 3D Glass Sphere */}
            <FadeIn delay={0.2} x={-50} y={50} duration={1} className="absolute top-[8%] left-[2%] md:left-[5%] pointer-events-none opacity-80 z-0 hidden sm:block">
                <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="w-24 h-24 md:w-32 md:h-32 rounded-full relative overflow-hidden backdrop-blur-xl border border-white/30 shadow-[0_20px_50px_rgba(182,0,168,0.4),inset_0_10px_20px_rgba(255,255,255,0.6),inset_0_-10px_20px_rgba(0,0,0,0.8)] flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#7621B0]/60 to-[#FF007F]/60 mix-blend-color-burn"></div>
                    <div className="absolute top-2 left-4 w-6 h-3 bg-white/40 rounded-full rotate-[-45deg] blur-[2px]"></div>
                </motion.div>
            </FadeIn>

            {/* 2. Holographic Neon Pill */}
            <FadeIn delay={0.4} x={50} y={-50} duration={1.2} className="absolute top-[30%] right-[3%] md:right-[8%] pointer-events-none opacity-70 z-0">
                <motion.div animate={{ y: [0, 20, 0], rotate: [20, 30, 20] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="w-16 h-32 md:w-20 md:h-40 rounded-full border border-[#FF007F]/60 shadow-[0_0_40px_rgba(255,0,127,0.4),inset_0_0_20px_rgba(255,0,127,0.3)] bg-gradient-to-b from-transparent via-[#B600A8]/20 to-transparent backdrop-blur-sm relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                </motion.div>
            </FadeIn>

            {/* 3. Wireframe Orbit */}
            <FadeIn delay={0.5} x={0} y={50} duration={1} className="absolute bottom-[10%] left-[8%] md:left-[12%] pointer-events-none opacity-50 z-0 hidden md:block">
                <div className="w-40 h-40 md:w-48 md:h-48 rounded-full border-[2px] border-dashed border-[#B600A8]/40 animate-[spin_20s_linear_infinite] flex items-center justify-center shadow-[0_0_30px_rgba(118,33,176,0.2)]">
                    <div className="w-full h-12 rounded-[50%] border-2 border-[#FF007F]/50 absolute rotate-45 shadow-[inset_0_0_15px_rgba(255,0,127,0.3)]"></div>
                    <div className="w-full h-12 rounded-[50%] border-2 border-[#7621B0]/50 absolute -rotate-45 shadow-[inset_0_0_15px_rgba(118,33,176,0.3)]"></div>
                </div>
            </FadeIn>

            {/* 4. Glowing 3D Pyramid/Prism */}
            <FadeIn delay={0.3} x={0} y={-20} duration={1.5} className="absolute bottom-[15%] right-[10%] md:right-[15%] pointer-events-none opacity-80 z-0">
                <motion.svg animate={{ rotateY: [0, 360], y: [0, -15, 0] }} transition={{ rotateY: { duration: 10, repeat: Infinity, ease: "linear" }, y: { duration: 3, repeat: Infinity, ease: "easeInOut" } }} width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-[0_0_25px_rgba(182,0,168,0.8)] w-[80px] h-[80px] md:w-[120px] md:h-[120px]">
                    <polygon points="50,15 90,85 10,85" fill="url(#prismGrad2)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeLinejoin="round" />
                    <polygon points="50,15 50,85 10,85" fill="rgba(255,0,127,0.4)" stroke="none" />
                    <defs>
                        <linearGradient id="prismGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="rgba(255,0,127,0.6)" />
                            <stop offset="100%" stopColor="rgba(118,33,176,0.2)" />
                        </linearGradient>
                    </defs>
                </motion.svg>
            </FadeIn>
            {/* END PORTED UI */}

            <div className="w-full max-w-7xl relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-16 md:gap-10">

                {/* Left Side: Text and Direct Links */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full md:w-[45%] flex flex-col"
                >
                    <h2 className="text-[clamp(2.5rem,5vw,60px)] font-sans font-medium tracking-tight text-white leading-[1.1] mb-8">
                        Have an idea, project, or collaboration in mind?
                    </h2>
                    <p className="text-[#a0a0a0] text-lg font-medium leading-relaxed max-w-md mb-12">
                        Send me a message and let's create something clean, modern, and impactful together.
                    </p>

                    <div className="flex items-center gap-4">
                        <a
                            href={`mailto:${EMAIL_ADDRESS}`}
                            className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-white/10 hover:border-white/20 hover:scale-110 transition-all duration-300 group"
                            aria-label="Send Email"
                        >
                            <span className="text-white/60 group-hover:text-white transition-colors duration-300">
                                <MailIcon />
                            </span>
                        </a>
                        <a
                            href={`https://wa.me/${PHONE_NUMBER}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-white/10 hover:border-white/20 hover:scale-110 transition-all duration-300 group"
                            aria-label="Direct WhatsApp Message"
                        >
                            <span className="text-white/60 group-hover:text-[#25D366] transition-colors duration-300">
                                <WhatsAppIcon />
                            </span>
                        </a>
                        <a
                            href={LINKEDIN_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-white/10 hover:border-white/20 hover:scale-110 transition-all duration-300 group"
                            aria-label="LinkedIn Profile"
                        >
                            <span className="text-white/60 group-hover:text-[#0077b5] transition-colors duration-300">
                                <LinkedInIcon />
                            </span>
                        </a>
                    </div>
                </motion.div>

                {/* Right Side: The Glass Form */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="w-full md:w-[50%] lg:w-[45%] bg-[#121212]/80 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 md:p-10 shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
                >
                    <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold tracking-tight text-white">Send Message</h3>
                        <span className="text-[10px] uppercase font-bold tracking-widest bg-white/10 text-white/60 px-2 py-0.5 rounded-sm">Direct</span>
                    </div>
                    <p className="text-[#888888] text-sm mb-8 font-medium">
                        Your message opens directly in WhatsApp — no spam, just real connection.
                    </p>

                    <form onSubmit={handleWhatsAppSubmit} className="flex flex-col gap-5">
                        <div className="relative group">
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your Name"
                                className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl px-5 py-4 text-white placeholder-white/30 outline-none focus:border-white/20 focus:bg-[#222222] transition-all duration-300 font-medium"
                            />
                        </div>

                        <div className="relative group">
                            <textarea
                                required
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Write your message..."
                                rows={5}
                                className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl px-5 py-4 text-white placeholder-white/30 outline-none focus:border-white/20 focus:bg-[#222222] transition-all duration-300 font-medium resize-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#E0E0E0] hover:bg-white text-[#0C0C0C] font-black uppercase tracking-widest text-sm py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] mt-2"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="22" y1="2" x2="11" y2="13"></line>
                                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                            </svg>
                            Send Message
                        </button>
                    </form>

                    <div className="flex items-center gap-2 mt-6">
                        <div className="w-2 h-2 rounded-full bg-[#25D366] shadow-[0_0_10px_#25D366]"></div>
                        <span className="text-white/40 text-xs font-medium tracking-wide">Usually replies within a few hours</span>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default ContactSection;
