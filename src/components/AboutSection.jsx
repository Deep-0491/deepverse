import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useTransform, useMotionValueEvent } from 'framer-motion';
import { FadeIn } from './FadeIn';
import deeepImg from '../assets/deeep.jpeg';
import DeepResume from '../assets/deep(resume).jpg';

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
);

export const AboutSection = () => {
    // Shared motion values for drag physics
    const cardX = useMotionValue(0);
    const cardY = useMotionValue(0);

    // Mapped values for reveal text
    const textOpacity = useMotionValue(0);
    const textYOffset = useMotionValue(20);

    const lineRef = useRef(null);

    const [isRevealed, setIsRevealed] = useState(false);
    const isRevealedRef = useRef(false);
    const isDraggingRef = useRef(false);

    useEffect(() => {
        isRevealedRef.current = isRevealed;
        animate(textOpacity, isRevealed ? 1 : 0, { duration: 0.35, ease: 'easeOut' });
        animate(textYOffset, isRevealed ? 0 : 20, { duration: 0.35, ease: 'easeOut' });
    }, [isRevealed, textOpacity, textYOffset]);

    // Calculate drag distance to reveal info
    const updateReveal = () => {
        const x = cardX.get();
        const y = cardY.get();
        const dist = Math.sqrt(x ** 2 + y ** 2);

        const dragOpacity = dist > 30 ? Math.min((dist - 30) / 100, 1) : 0;
        const opacity = isRevealedRef.current ? 1 : dragOpacity;
        textOpacity.set(opacity);
        textYOffset.set(20 - (opacity * 20));

        if (lineRef.current) {
            lineRef.current.setAttribute('x2', `calc(50% + ${x}px)`);
            lineRef.current.setAttribute('y2', `${y + 120}px`);
        }
    };

    const handleCardClick = () => {
        if (isDraggingRef.current) return;
        setIsRevealed((prev) => !prev);
    };

    const handleCardKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsRevealed((prev) => !prev);
        }
    };

    useMotionValueEvent(cardX, "change", updateReveal);
    useMotionValueEvent(cardY, "change", updateReveal);

    const cardRotate = useTransform(cardX, [-300, 300], [-35, 35]);
    const constraintsRef = useRef(null);
    const isInView = useInView(constraintsRef, { margin: '250px 0px' });

    return (
        <section id="about" className="min-h-[100vh] w-full relative flex flex-col items-center justify-start px-5 sm:px-8 md:px-10 py-20 bg-[#0C0C0C] overflow-hidden [contain:layout_style]" ref={constraintsRef}>

            {/* ULTRA-PREMIUM 3D THEME ELEMENTS (Pink / Purple — paused off-screen via useInView) */}

            {/* 1. 3D Glass Sphere */}
            <FadeIn delay={0.2} x={-50} y={50} duration={1} className="absolute top-[8%] left-[2%] md:left-[5%] pointer-events-none opacity-80 z-0 hidden sm:block">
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

            {/* 4. Glowing 3D Pyramid/Prism */}
            <FadeIn delay={0.3} x={0} y={-20} duration={1.5} className="absolute bottom-[20%] right-[10%] md:right-[15%] pointer-events-none opacity-80 z-0">
                <div className="relative flex items-center justify-center">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full pointer-events-none"
                        style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.55) 0%, transparent 70%)' }}
                    />
                    <motion.svg animate={isInView ? { rotateY: [0, 360], y: [0, -15, 0] } : { rotateY: 0, y: 0 }} transition={isInView ? { rotateY: { duration: 10, repeat: Infinity, ease: "linear" }, y: { duration: 3, repeat: Infinity, ease: "easeInOut" } } : { duration: 0.2 }} width="100" height="100" viewBox="0 0 100 100" className="w-[80px] h-[80px] md:w-[120px] md:h-[120px] transform-gpu relative z-10">
                        <polygon points="50,15 90,85 10,85" fill="url(#prismGrad)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeLinejoin="round" />
                        <polygon points="50,15 50,85 10,85" fill="rgba(255,0,127,0.4)" stroke="none" />
                        <defs>
                            <linearGradient id="prismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="rgba(255,0,127,0.6)" />
                                <stop offset="100%" stopColor="rgba(118,33,176,0.2)" />
                            </linearGradient>
                        </defs>
                    </motion.svg>
                </div>
            </FadeIn>

            {/* 5. Deep Ambient Energy Core (pre-feathered radial gradient, no heavy blur-3xl shader) */}
            <FadeIn delay={0.6} x={0} y={0} duration={2} className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] pointer-events-none z-0">
                <div className="w-[460px] h-[460px] md:w-[680px] md:h-[680px] rounded-full opacity-35 transform-gpu" style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.55) 0%, rgba(255,0,127,0.25) 38%, transparent 72%)' }}></div>
            </FadeIn>

            {/* Title */}
            <motion.div className="w-full flex flex-col items-center mb-6 z-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#FF007F] mb-2 text-center">
                    Meet The Founder · Deep Varkute &amp; DeepVerse
                </p>
                <h2 className="font-black uppercase leading-none tracking-tight text-center text-[clamp(2.5rem,8vw,100px)] text-[#D7E2EA] font-sans">
                    About <span className="text-[#B600A8]">DeepVerse</span>
                </h2>
            </motion.div>

            {/* Interactive Box */}
            <div className="w-full max-w-[1200px] min-h-[60vh] flex flex-col md:flex-row relative z-20 mt-4 rounded-[30px] sm:rounded-[50px] border border-white/10 bg-[#151218]/90 p-5 sm:p-8 lg:p-12 overflow-hidden shadow-2xl">

                {/* LEFT SIDE: Lanyard & Draggable ID */}
                <div className="w-full md:w-1/2 flex items-start justify-center relative h-full min-h-[480px]">

                    <div className="absolute top-[-20px] text-white/40 text-xs sm:text-sm font-bold uppercase tracking-widest text-center pointer-events-none z-0">
                        <span className="block mb-2 text-white/70">DRAG OR CLICK TO REVEAL</span>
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
                        onDragStart={() => {
                            isDraggingRef.current = true;
                        }}
                        onDragEnd={() => {
                            setTimeout(() => {
                                isDraggingRef.current = false;
                            }, 120);
                        }}
                        onClick={handleCardClick}
                        onKeyDown={handleCardKeyDown}
                        role="button"
                        tabIndex={0}
                        aria-expanded={isRevealed}
                        aria-label="Toggle Deep Varkute and DeepVerse introduction"
                        style={{ x: cardX, y: cardY, rotate: cardRotate, marginTop: 120 }}
                        className="w-[248px] rounded-[2rem] p-[4px] shadow-2xl relative z-30 cursor-grab active:cursor-grabbing overflow-hidden hover:shadow-[0_0_50px_rgba(182,0,168,0.45)] transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF007F]"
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
                            animate={isInView ? { backgroundPosition: ['0% 0%', '0% 100%', '0% 0%'] } : { backgroundPosition: '0% 0%' }}
                            transition={isInView ? { duration: 3.5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
                        />

                        {/* Inner white ID card surface */}
                        <div className="w-full bg-[#E5E5E5] rounded-[calc(2rem-4px)] flex flex-col p-4 relative z-10">
                            <div className="w-12 h-2.5 bg-[#0C0C0C] rounded-full mx-auto mb-4 shadow-inner"></div>

                            <div className="w-full h-[220px] bg-gradient-to-tr from-[#18011F] to-[#7621B0] rounded-xl overflow-hidden mb-4 relative drop-shadow-md border-2 border-black/10">
                                <img src={deeepImg} className="w-full h-full object-cover object-center" alt="ID Photo" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
                            </div>

                            <div className="flex flex-col items-center text-center pb-1 text-[#0C0C0C]">
                                <h3 className="hero-heading font-black text-[14px] uppercase whitespace-nowrap tracking-tight">Deep Sadanand Varkute</h3>
                                <p className="text-[11px] font-bold text-[#BE4C00] uppercase tracking-wider mt-1 whitespace-nowrap">Founder – DeepVerse</p>

                                <a
                                    href={DeepResume}
                                    download="Deep_Varkute_Resume.jpg"
                                    onPointerDown={(e) => e.stopPropagation()}
                                    onClick={(e) => e.stopPropagation()}
                                    className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0C0C0C] hover:bg-[#B600A8] text-white text-[9.5px] font-bold uppercase tracking-[0.14em] transition-colors duration-200 shadow-sm cursor-pointer"
                                >
                                    <DownloadIcon />
                                    <span>Download Resume</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* RIGHT SIDE: Interactive "At a Glance" Reveal */}
                <div className="w-full md:w-1/2 flex flex-col justify-center items-start pt-8 md:pt-0 pl-0 md:pl-8 lg:pl-10 relative z-0 pointer-events-auto min-h-[380px]">
                    <motion.div
                        style={{ opacity: textOpacity, y: textYOffset }}
                        className="flex flex-col w-full justify-start"
                    >
                        <div className="text-white border-l-4 border-[#B600A8] pl-4 sm:pl-6 py-2 space-y-4">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#FF007F] mb-2">
                                    At a Glance · Founder &amp; Studio
                                </p>
                                <ul className="space-y-2.5">
                                    <li className="flex items-baseline gap-2.5">
                                        <span className="text-[#FF007F] text-xs shrink-0" aria-hidden="true">▶</span>
                                        <div>
                                            <span className="font-black text-base sm:text-lg text-white tracking-tight">Software &amp; Full-Stack Developer</span>
                                            <span className="block text-[12px] text-white/65">Website Development, REST APIs &amp; backend systems</span>
                                        </div>
                                    </li>
                                    <li className="flex items-baseline gap-2.5">
                                        <span className="text-[#FF007F] text-xs shrink-0" aria-hidden="true">▶</span>
                                        <div>
                                            <span className="font-black text-base sm:text-lg text-white tracking-tight">UI/UX Design Specialist</span>
                                            <span className="block text-[12px] text-white/65">Clean layouts, clarity &amp; human-friendly flows</span>
                                        </div>
                                    </li>
                                    <li className="flex items-baseline gap-2.5">
                                        <span className="text-[#B600A8] text-xs shrink-0" aria-hidden="true">▶</span>
                                        <div>
                                            <span className="font-black text-base sm:text-lg text-white tracking-tight">Founder – DeepVerse</span>
                                            <span className="block text-[12px] text-white/65">Turning ideas into functional digital products</span>
                                        </div>
                                    </li>
                                    <li className="flex items-baseline gap-2.5">
                                        <span className="text-[#B600A8] text-xs shrink-0" aria-hidden="true">▶</span>
                                        <div>
                                            <span className="font-black text-base sm:text-lg text-white tracking-tight">&ldquo;More Than Clients. One Family.&rdquo;</span>
                                            <span className="block text-[12px] text-white/65">Built on trust, transparency &amp; long-term care</span>
                                        </div>
                                    </li>
                                </ul>
                            </div>

                            <div className="pt-2 border-t border-white/10">
                                <p className="text-[11.5px] text-white/60 leading-relaxed">
                                    Explore the founder profile, DeepVerse Studio, and engineering principles below.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* 3-PART EDITORIAL BREAKDOWN (Awwwards-inspired Split Grid) */}
            <div className="w-full max-w-[1200px] relative z-20 mt-8 space-y-6">
                {/* Part 1 & Part 2 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* PART 1: The Engineer */}
                    <div className="rounded-[28px] border border-white/10 bg-[#151218]/95 p-6 sm:p-8 flex flex-col justify-between shadow-xl">
                        <div>
                            <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF007F]">
                                    Part 01 – The Engineer
                                </span>
                                <span className="text-[10px] font-mono uppercase tracking-widest text-white/45">
                                    Founder Profile
                                </span>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-4">
                                Deep Sadanand Varkute
                            </h3>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#B600A8] mt-1">
                                Founder – DeepVerse · Full-Stack Developer &amp; UI/UX Designer
                            </p>
                            <p className="text-[13px] sm:text-sm text-white/80 leading-relaxed mt-3">
                                I&apos;m a Software and Full-Stack Developer focused on Website Development, UI/UX Design, and scalable web engineering. I build responsive React and Tailwind CSS interfaces backed by Node.js, Express, FastAPI, REST APIs, and databases including MongoDB, MySQL, PostgreSQL, and Firebase.
                            </p>
                            <p className="text-[13px] sm:text-sm text-white/75 leading-relaxed mt-3">
                                Driven by clean architecture, thoughtful user journeys, and practical problem-solving, I enjoy creating dependable software applications that bridge sharp interface design with real-world engineering.
                            </p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                            {['Website Development', 'UI/UX Design', 'Full-Stack Dev', 'Software Engineering', 'Product Architecture'].map((item) => (
                                <span
                                    key={item}
                                    className="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-white/80"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* PART 2: The Studio */}
                    <div className="rounded-[28px] border border-white/10 bg-[#151218]/95 p-6 sm:p-8 flex flex-col justify-between shadow-xl">
                        <div>
                            <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#B600A8]">
                                    Part 02 – The Studio
                                </span>
                                <span className="text-[10px] font-mono uppercase tracking-widest text-white/45">
                                    Digital Studio
                                </span>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-4">
                                About DeepVerse
                            </h3>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#FF007F] mt-1">
                                Philosophy: &ldquo;More Than Clients. One Family.&rdquo;
                            </p>
                            <p className="text-[13px] sm:text-sm text-white/80 leading-relaxed mt-3">
                                DeepVerse is a digital studio founded by Deep Varkute, delivering Website Development, UI/UX Design, Full-Stack Development, Custom Web Applications, and Website Maintenance &amp; Redesign. We pair modern interface craft with reliable backend systems built for real-world performance.
                            </p>
                            <p className="text-[13px] sm:text-sm text-white/75 leading-relaxed mt-3">
                                Our vision is to transform ambitious ideas into functional digital reality. Guided by our philosophy—&ldquo;More Than Clients. One Family.&rdquo;—we partner closely with startups, businesses, and creators through transparent collaboration, shared ownership, and long-term care.
                            </p>
                        </div>
                        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                            {['Website Development', 'UI/UX Design', 'Full-Stack Web Apps', 'Custom Web Apps', 'Redesign & Support'].map((item) => (
                                <span
                                    key={item}
                                    className="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#B600A8]/15 border border-[#B600A8]/35 text-[#F3B6F0]"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* PART 3: My Development Approach (Awwwards Split Layout) */}
                <div className="rounded-[28px] border border-white/10 bg-[#151218]/95 p-6 sm:p-8 lg:p-10 shadow-xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                        {/* Left Column: At a Glance & Workflow */}
                        <div className="lg:col-span-5 lg:border-r lg:border-white/10 lg:pr-8">
                            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF007F]">
                                Part 03 · How It&apos;s Built
                            </span>
                            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-2">
                                My Development Approach
                            </h3>
                            <p className="text-[13px] sm:text-sm text-white/75 leading-relaxed mt-3">
                                Great digital products need more than a good visual layout. Every project is built with equal attention to user experience, clean frontend code, and dependable backend architecture.
                            </p>

                            <div className="mt-5 pt-4 border-t border-white/10">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-2.5">
                                    End-to-End Execution
                                </p>
                                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                                    {['Understand', 'Design', 'Develop', 'Test', 'Deploy'].map((step, index, arr) => (
                                        <React.Fragment key={step}>
                                            <span className="inline-flex items-center gap-1 bg-white/[0.04] border border-white/10 rounded-lg px-2 py-1 font-bold text-white whitespace-nowrap">
                                                <span className="text-[9.5px] text-[#FF007F] font-mono">0{index + 1}</span>
                                                {step}
                                            </span>
                                            {index < arr.length - 1 && (
                                                <span className="text-white/40 font-bold" aria-hidden="true">→</span>
                                            )}
                                        </React.Fragment>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: 5 Engineering Principles */}
                        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {[
                                {
                                    num: '01',
                                    title: 'Clean & Maintainable Code',
                                    desc: 'Modular components, clear structure, and readable code that stays easy to scale and update.',
                                },
                                {
                                    num: '02',
                                    title: 'User-Friendly Interfaces',
                                    desc: 'Thoughtful visual hierarchy, intuitive navigation, and flows users understand right away.',
                                },
                                {
                                    num: '03',
                                    title: 'Functional Backend Systems',
                                    desc: 'Structured REST APIs, authentication, validation, and dependable database integration.',
                                },
                                {
                                    num: '04',
                                    title: 'Responsive Design',
                                    desc: 'Adaptive layouts crafted and verified across desktop, tablet, and mobile screens.',
                                },
                                {
                                    num: '05',
                                    title: 'Performance & Usability',
                                    desc: 'Fast page loads, smooth interactions, and practical reliability for real-world usage.',
                                    fullWidth: true,
                                },
                            ].map((pillar) => (
                                <div
                                    key={pillar.num}
                                    className={`rounded-xl bg-white/[0.03] border border-white/10 p-4 ${pillar.fullWidth ? 'sm:col-span-2' : ''}`}
                                >
                                    <div className="flex items-center gap-2 mb-1.5">
                                        <span className="text-[#FF007F] text-[10px]" aria-hidden="true">▶</span>
                                        <span className="text-[10px] font-mono text-white/45">{pillar.num}</span>
                                        <h4 className="text-sm font-black text-white tracking-tight">{pillar.title}</h4>
                                    </div>
                                    <p className="text-[12px] text-white/70 leading-relaxed">{pillar.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
};
