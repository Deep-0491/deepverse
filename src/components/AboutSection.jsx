import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useMotionValueEvent } from 'framer-motion';
import { FadeIn } from './FadeIn';

export const AboutSection = () => {
    const cardX = useMotionValue(0);
    const cardY = useMotionValue(0);
    const textOpacity = useMotionValue(0);
    const textYOffset = useMotionValue(20);
    const lineRef = useRef(null);

    const updateReveal = () => {
        const x = cardX.get();
        const y = cardY.get();
        const dist = Math.sqrt(x ** 2 + y ** 2);

        // Appear text when dragged further than 30px from origin
        const opacity = dist > 30 ? Math.min((dist - 30) / 100, 1) : 0;
        textOpacity.set(opacity);
        textYOffset.set(20 - (opacity * 20));

        // Directly mutate SVG line using DOM for 60fps physics sync
        if (lineRef.current) {
            lineRef.current.setAttribute('x2', `calc(50% + ${x}px)`);
            lineRef.current.setAttribute('y2', `${y + 120}px`); // 120px is the starting top margin
        }
    };

    useMotionValueEvent(cardX, "change", updateReveal);
    useMotionValueEvent(cardY, "change", updateReveal);

    // Add playful rotation when swinging left/right
    const cardRotate = useTransform(cardX, [-300, 300], [-35, 35]);

    const constraintsRef = useRef(null);

    return (
        <section id="about" className="min-h-screen w-full relative flex flex-col items-center justify-start px-5 sm:px-8 md:px-10 py-10 bg-[#0C0C0C] overflow-hidden" ref={constraintsRef}>

            {/* Decorative Corner Images */}
            <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[80px] sm:w-[120px] md:w-[150px] pointer-events-none">
                <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" className="w-full h-auto" alt="Moon" />
            </FadeIn>
            <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[80px] sm:w-[100px] md:w-[120px] pointer-events-none">
                <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" className="w-full h-auto" alt="3D Object" />
            </FadeIn>

            <FadeIn delay={0} y={40} className="w-full flex justify-center mb-10 z-10">
                <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(2.5rem,8vw,120px)] mt-4">
                    About me
                </h2>
            </FadeIn>

            {/* Interactive Box - Made much bigger */}
            <div className="w-full max-w-[1400px] min-h-[70vh] flex-1 flex flex-col md:flex-row relative z-20 mt-6 rounded-[40px] sm:rounded-[60px] border border-white/10 bg-white/5 backdrop-blur-sm p-4 sm:p-14 mb-20 overflow-hidden shadow-2xl">

                {/* LEFT SIDE: Lanyard & Draggable ID */}
                <div className="w-full md:w-1/2 flex items-start justify-center relative h-full min-h-[500px]">

                    <div className="absolute top-[-30px] sm:top-[-40px] text-white/50 text-xs sm:text-sm font-bold uppercase tracking-widest text-center pointer-events-none">
                        <span className="block mb-2 text-white/80 drop-shadow-md">DRAG TO REVEAL</span>
                        ⤬
                    </div>

                    {/* Pure physics SVG String (White Ribbon) */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-10">
                        <line
                            ref={lineRef}
                            x1="50%"
                            y1="0"
                            x2="50%"
                            y2="120px"
                            stroke="white"
                            strokeWidth="5"
                            strokeLinecap="round"
                            className="drop-shadow-lg"
                        />
                    </svg>

                    {/* Draggable Card (360 degrees) */}
                    <motion.div
                        drag
                        dragConstraints={{ top: -20, bottom: 400, left: -300, right: 300 }}
                        dragSnapToOrigin={true}
                        dragElastic={0.5}
                        style={{ x: cardX, y: cardY, rotate: cardRotate, marginTop: 120 }}
                        className="w-[220px] sm:w-[260px] bg-[#F2F2F2] rounded-3xl shadow-2xl flex flex-col p-5 relative z-30 cursor-grab active:cursor-grabbing border-4 border-[#18011F] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] transition-shadow duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {/* Punch Hole connecting to ribbon */}
                        <div className="w-14 h-3.5 bg-[#0C0C0C] rounded-full mx-auto mb-5 shadow-inner border border-white/10"></div>

                        {/* ID Picture */}
                        <div className="w-full h-[200px] sm:h-[260px] bg-gradient-to-tr from-[#18011F] to-[#7621B0] rounded-2xl overflow-hidden mb-4 relative drop-shadow-md">
                            <img src="/deepu-removebg-preview.png" className="w-full h-full object-cover scale-110 translate-y-4" alt="ID Photo" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                        </div>

                        {/* ID Details */}
                        <div className="flex flex-col items-center text-center pb-2">
                            <h3 className="hero-heading font-black text-3xl uppercase text-[#0C0C0C]">
                                Deep
                            </h3>
                            <p className="text-sm font-bold text-[#BE4C00] uppercase tracking-wider mt-1">3D Creator / Staff</p>

                            <div className="w-full flex justify-between items-end mt-6 pt-3 border-t-2 border-black/10">
                                <span className="font-mono text-xs font-bold text-gray-500 uppercase">ID: N-2026-X</span>
                                {/* Fake Barcode */}
                                <div className="flex gap-[3px] h-7">
                                    <div className="w-1.5 bg-black"></div><div className="w-2.5 bg-black"></div><div className="w-1 bg-black"></div><div className="w-1.5 bg-black"></div><div className="w-2 bg-black"></div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* RIGHT SIDE: Info Reveal */}
                <div className="w-full md:w-1/2 flex flex-col justify-center items-start pt-10 md:pt-0 pl-0 md:pl-10 relative z-0 pointer-events-none">
                    <motion.div
                        style={{ opacity: textOpacity, y: textYOffset }}
                        className="flex flex-col w-full h-full justify-center"
                    >
                        <p className="text-[#D7E2EA] font-medium leading-relaxed max-w-[540px] text-[clamp(1.1rem,2vw,1.5rem)]">
                            With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
