import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useMotionValueEvent } from 'framer-motion';
import { FadeIn } from './FadeIn';
import deeepImg from '../assets/deeep.jpeg';

export const AboutSection = () => {
    // Shared motion values for drag physics
    const cardX = useMotionValue(0);
    const cardY = useMotionValue(0);

    // Mapped values for reveal text
    const textOpacity = useMotionValue(0);
    const textYOffset = useMotionValue(20);

    const lineRef = useRef(null);

    // Calculate drag distance to reveal info
    const updateReveal = () => {
        const x = cardX.get();
        const y = cardY.get();
        const dist = Math.sqrt(x ** 2 + y ** 2);

        const opacity = dist > 30 ? Math.min((dist - 30) / 100, 1) : 0;
        textOpacity.set(opacity);
        textYOffset.set(20 - (opacity * 20));

        if (lineRef.current) {
            lineRef.current.setAttribute('x2', `calc(50% + ${x}px)`);
            lineRef.current.setAttribute('y2', `${y + 120}px`);
        }
    };

    useMotionValueEvent(cardX, "change", updateReveal);
    useMotionValueEvent(cardY, "change", updateReveal);

    const cardRotate = useTransform(cardX, [-300, 300], [-35, 35]);
    const constraintsRef = useRef(null);

    return (
        <section id="about" className="min-h-[100vh] w-full relative flex flex-col items-center justify-start px-5 sm:px-8 md:px-10 py-20 bg-[#0C0C0C] overflow-hidden" ref={constraintsRef}>

            {/* ULTRA-PREMIUM 3D THEME ELEMENTS (Pink / Purple) */}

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
            <FadeIn delay={0.3} x={0} y={-20} duration={1.5} className="absolute bottom-[20%] right-[10%] md:right-[15%] pointer-events-none opacity-80 z-0">
                <motion.svg animate={{ rotateY: [0, 360], y: [0, -15, 0] }} transition={{ rotateY: { duration: 10, repeat: Infinity, ease: "linear" }, y: { duration: 3, repeat: Infinity, ease: "easeInOut" } }} width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-[0_0_25px_rgba(182,0,168,0.8)] w-[80px] h-[80px] md:w-[120px] md:h-[120px]">
                    <polygon points="50,15 90,85 10,85" fill="url(#prismGrad)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeLinejoin="round" />
                    <polygon points="50,15 50,85 10,85" fill="rgba(255,0,127,0.4)" stroke="none" />
                    <defs>
                        <linearGradient id="prismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="rgba(255,0,127,0.6)" />
                            <stop offset="100%" stopColor="rgba(118,33,176,0.2)" />
                        </linearGradient>
                    </defs>
                </motion.svg>
            </FadeIn>

            {/* 5. Deep Ambient Energy Core */}
            <FadeIn delay={0.6} x={0} y={0} duration={2} className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] pointer-events-none z-0">
                <div className="w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full mix-blend-screen opacity-20 blur-[100px] animate-pulse" style={{ background: 'radial-gradient(circle, #B600A8 0%, #FF007F 40%, transparent 70%)' }}></div>
            </FadeIn>

            {/* Title */}
            <motion.div className="w-full flex justify-center mb-6 z-10">
                <h2 className="font-black uppercase leading-none tracking-tight text-center text-[clamp(2.5rem,8vw,100px)] mt-4 text-[#D7E2EA] font-sans">
                    About <span className="text-[#B600A8]">Me</span>
                </h2>
            </motion.div>

            {/* Interactive Box */}
            <div className="w-full max-w-[1200px] min-h-[60vh] flex flex-col md:flex-row relative z-20 mt-4 rounded-[30px] sm:rounded-[50px] border border-white/5 bg-white/5 p-5 sm:p-8 lg:p-12 overflow-hidden shadow-2xl backdrop-blur-md">

                {/* LEFT SIDE: Lanyard & Draggable ID */}
                <div className="w-full md:w-1/2 flex items-start justify-center relative h-full min-h-[450px]">

                    <div className="absolute top-[-20px] text-white/40 text-xs sm:text-sm font-bold uppercase tracking-widest text-center pointer-events-none z-0">
                        <span className="block mb-2 text-white/70">DRAG TO REVEAL</span>
                        ⤬
                    </div>

                    <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-10">
                        <line
                            ref={lineRef}
                            x1="50%"
                            y1="0"
                            x2="50%"
                            y2="120px"
                            stroke="white"
                            strokeWidth="3"
                            strokeLinecap="round"
                            className="shadow-2xl opacity-60"
                        />
                    </svg>

                    <motion.div
                        drag
                        dragConstraints={{ top: -20, bottom: 400, left: -250, right: 250 }}
                        dragSnapToOrigin={true}
                        dragElastic={0.5}
                        style={{ x: cardX, y: cardY, rotate: cardRotate, marginTop: 120 }}
                        className="w-[248px] rounded-[2rem] p-[4px] shadow-2xl relative z-30 cursor-grab active:cursor-grabbing overflow-hidden hover:shadow-[0_0_50px_rgba(182,0,168,0.45)] transition-shadow duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {/* Animated Black & Pink vertical glimpse border layer */}
                        <motion.div
                            aria-hidden="true"
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background: 'linear-gradient(180deg, #0C0C0C 0%, #1F041B 20%, #B600A8 42%, #FF007F 50%, #B600A8 58%, #1F041B 80%, #0C0C0C 100%)',
                                backgroundSize: '100% 300%',
                            }}
                            animate={{ backgroundPosition: ['0% 0%', '0% 100%', '0% 0%'] }}
                            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                        />

                        {/* Inner white ID card surface */}
                        <div className="w-full bg-[#E5E5E5] rounded-[calc(2rem-4px)] flex flex-col p-4 relative z-10">
                            <div className="w-12 h-2.5 bg-[#0C0C0C] rounded-full mx-auto mb-4 shadow-inner"></div>

                            <div className="w-full h-[220px] bg-gradient-to-tr from-[#18011F] to-[#7621B0] rounded-xl overflow-hidden mb-4 relative drop-shadow-md border-2 border-black/10">
                                <img src={deeepImg} className="w-full h-full object-cover object-center" alt="ID Photo" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
                            </div>

                            <div className="flex flex-col items-center text-center pb-2 text-[#0C0C0C]">
                                <h3 className="hero-heading font-black text-[14px] uppercase whitespace-nowrap tracking-tight">Deep Sadanand Varkute</h3>
                                <p className="text-[11px] font-bold text-[#BE4C00] uppercase tracking-wider mt-1 whitespace-nowrap">Full Stack &amp; AI Developer</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* RIGHT SIDE: Info Reveal */}
                <div className="w-full md:w-1/2 flex flex-col justify-center items-start pt-8 md:pt-0 pl-0 md:pl-8 lg:pl-10 relative z-0 pointer-events-auto min-h-[380px]">
                    <motion.div
                        style={{ opacity: textOpacity, y: textYOffset }}
                        className="flex flex-col w-full justify-start"
                    >
                        <div className="text-white border-l-4 border-[#B600A8] pl-4 sm:pl-5 py-1.5 space-y-3">
                            <div>
                                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF007F] bg-[#B600A8]/15 border border-[#B600A8]/40 px-2.5 py-0.5 rounded-full mb-2">
                                    Available for Freelance &amp; Select Builds
                                </span>
                                <h3 className="text-base sm:text-lg lg:text-xl font-black tracking-tight text-white leading-snug">
                                    I’m Deep Varkute — building products that command attention.
                                </h3>
                                <p className="font-medium text-[12.5px] sm:text-[13px] text-white/80 leading-relaxed mt-1.5">
                                    Full Stack &amp; AI Developer turning raw ideas into high-converting web platforms, interactive 3D experiences, and production AI systems — engineered end-to-end.
                                </p>
                            </div>

                            <div className="bg-white/[0.03] border border-white/10 rounded-xl p-2.5 sm:p-3">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B600A8] mb-1">
                                    Personality &amp; Obsession
                                </p>
                                <p className="font-medium text-[12px] sm:text-[12.5px] text-white/85 leading-relaxed">
                                    Half engineer, half visual director. With a cinematography eye and systems mindset, I’m addicted to buttery motion, clean APIs, and obsessing over every pixel until a product feels unforgettable.
                                </p>
                            </div>

                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B600A8] mb-1.5">
                                    What I Deliver for Clients
                                </p>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 text-[11.5px] sm:text-[12px]">
                                    <div className="bg-white/[0.04] border border-white/10 rounded-lg px-3 py-1.5">
                                        <span className="font-bold text-white block">Full-Stack Web &amp; SaaS</span>
                                        <span className="text-white/65">React, Next.js, Node &amp; FastAPI</span>
                                    </div>
                                    <div className="bg-white/[0.04] border border-white/10 rounded-lg px-3 py-1.5">
                                        <span className="font-bold text-white block">3D &amp; Motion-First UI</span>
                                        <span className="text-white/65">GSAP, Framer Motion &amp; Three.js</span>
                                    </div>
                                    <div className="bg-white/[0.04] border border-white/10 rounded-lg px-3 py-1.5">
                                        <span className="font-bold text-white block">AI-Powered Solutions</span>
                                        <span className="text-white/65">Custom AI workflows &amp; Python APIs</span>
                                    </div>
                                    <div className="bg-white/[0.04] border border-white/10 rounded-lg px-3 py-1.5">
                                        <span className="font-bold text-white block">Launch, Cloud &amp; Security</span>
                                        <span className="text-white/65">Docker, Firebase &amp; CI/CD</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

        </section>
    );
};
