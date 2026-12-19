import React, { memo, useCallback, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const PROCESS_STEPS = [
    {
        number: '01',
        title: 'Discover',
        tagline: 'We start by understanding your business requirements, goals, and target users.',
        description:
            'Through a focused discovery discussion, we clarify your business requirements, core objectives, and target users so every design and technical decision serves a real purpose.',
        deliverable: 'Clear Project Brief',
    },
    {
        number: '02',
        title: 'Plan',
        tagline: 'A clear blueprint covering pages, features, architecture, and timeline.',
        description:
            'We outline the pages, core features, application architecture, and realistic delivery timeline so you know exactly what is being built and when each milestone ships.',
        deliverable: 'Architecture & Timeline',
    },
    {
        number: '03',
        title: 'Design',
        tagline: 'Wireframes, intuitive UI/UX, and responsive layouts tailored to your brand.',
        description:
            'We design clean wireframes, user-friendly UI/UX flows, and responsive layouts across desktop and mobile, refining screens with your feedback before coding begins.',
        deliverable: 'Wireframes & UI/UX',
    },
    {
        number: '04',
        title: 'Develop',
        tagline: 'Building responsive frontends paired with backend systems, APIs, and databases.',
        description:
            'We develop clean frontend interfaces alongside backend logic, REST APIs, database integration, and secure authentication so both websites and full-stack apps work seamlessly.',
        deliverable: 'Frontend & Backend Build',
    },
    {
        number: '05',
        title: 'Test',
        tagline: 'Thoroughly verifying UI, functionality, APIs, database flows, and responsiveness.',
        description:
            'Before launch, we test every UI screen, feature workflow, backend API endpoint, database integration, and mobile/desktop breakpoint to catch issues early.',
        deliverable: 'QA & Device Check',
    },
    {
        number: '06',
        title: 'Launch',
        tagline: 'Smooth deployment, domain configuration, and final handover with ongoing support.',
        description:
            'We handle production deployment, custom domain setup, and final project handover cleanly, while staying available for future updates and maintenance.',
        deliverable: 'Deploy & Handover',
    },
];

const ProcessStepRow = memo(({ step, idx, isSelected, onFocusStep }) => {
    const rowRef = useRef(null);
    const isLeft = idx % 2 === 0;
    const enterX = isLeft ? -60 : 60;

    // Bidirectional scroll-linked progress:
    // 0 -> entering from bottom, 0.3..0.7 -> center focal zone, 1 -> exiting at top
    const { scrollYProgress } = useScroll({
        target: rowRef,
        offset: ['start 95%', 'end 8%'],
    });

    const x = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [enterX, 0, 0, enterX * 0.45]);
    const opacity = useTransform(scrollYProgress, [0, 0.24, 0.72, 1], [0.22, 1, 1, 0.3]);
    const scale = useTransform(scrollYProgress, [0, 0.25, 0.72, 1], [0.94, 1, 1, 0.95]);

    useMotionValueEvent(scrollYProgress, 'change', (latest) => {
        if (latest >= 0.32 && latest <= 0.68) {
            onFocusStep(idx);
        }
    });

    return (
        <div
            ref={rowRef}
            id={`process-step-${step.number}`}
            className={`relative flex flex-col md:flex-row items-center ${
                isLeft ? 'md:justify-start' : 'md:justify-end'
            }`}
        >
            {/* Center Node Dot */}
            <div
                aria-hidden="true"
                className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 transition-all duration-300 z-10 ${
                    isSelected
                        ? 'bg-[#FF007F] border-white scale-125 shadow-[0_0_16px_#FF007F]'
                        : 'bg-[#0C0C0C] border-[#B600A8]'
                }`}
            />

            <motion.div
                style={{ x, opacity, scale }}
                onClick={() => onFocusStep(idx)}
                className={`w-full md:w-[46%] rounded-2xl p-6 sm:p-7 border cursor-pointer transition-[border-color,background-color,box-shadow,filter] duration-300 will-change-transform ${
                    isSelected
                        ? 'bg-white/[0.06] border-[#B600A8]/70 shadow-[0_14px_40px_rgba(182,0,168,0.2)] blur-0'
                        : 'bg-white/[0.025] border-white/10 hover:border-white/25 hover:bg-white/[0.04] md:blur-[1.5px]'
                }`}
            >
                <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                        <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-[#B600A8]/20 border border-[#B600A8]/45 text-[#FF007F] tracking-widest">
                            STEP {step.number}
                        </span>
                        <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">
                            {step.title}
                        </h3>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/60">
                        {step.deliverable}
                    </span>
                </div>

                <p className="text-sm sm:text-base font-bold text-white/95 mb-1.5">
                    {step.tagline}
                </p>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                    {step.description}
                </p>
            </motion.div>
        </div>
    );
});

const ProcessSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const handleFocusStep = useCallback((idx) => {
        setActiveIndex((prev) => (prev === idx ? prev : idx));
    }, []);

    const handleStepJump = (idx, number) => {
        setActiveIndex(idx);
        const cardEl = document.getElementById(`process-step-${number}`);
        if (cardEl) {
            cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    return (
        <section
            id="process"
            className="w-full bg-[#0C0C0C] text-[#D7E2EA] relative z-20 py-20 sm:py-24 px-6 md:px-12 lg:px-20 border-t border-[rgba(182,0,168,0.2)] overflow-x-clip [contain:layout_style]"
        >
            {/* Pre-feathered Ambient Glow */}
            <div
                className="absolute top-[15%] left-[-5%] w-[460px] h-[460px] rounded-full opacity-25 pointer-events-none transform-gpu"
                style={{ background: 'radial-gradient(circle, rgba(118,33,176,0.55) 0%, rgba(118,33,176,0.16) 40%, transparent 72%)' }}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF007F] mb-3">
                            How We Work
                        </span>
                        <h2 className="font-black uppercase tracking-tight leading-none text-[clamp(2.4rem,6vw,76px)] text-[#D7E2EA]">
                            Our <span className="text-[#B600A8]">Process</span>
                        </h2>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                        className="text-sm sm:text-base text-white/65 max-w-md font-medium leading-relaxed"
                    >
                        From the first idea to a fully functional digital experience, we follow a clear and transparent development process.
                    </motion.p>
                </div>

                {/* Compact Quick-Jump Flow Bar */}
                <div className="flex flex-wrap items-center gap-2 mb-12 md:mb-14">
                    {PROCESS_STEPS.map((step, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                            <React.Fragment key={step.number}>
                                <button
                                    type="button"
                                    onClick={() => handleStepJump(idx, step.number)}
                                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide cursor-pointer transition-all duration-300 flex items-center gap-1.5 ${
                                        isActive
                                            ? 'bg-gradient-to-r from-[#7621B0]/60 to-[#FF007F]/50 text-white border border-[#FF007F]/70 shadow-[0_4px_18px_rgba(182,0,168,0.25)]'
                                            : 'bg-white/[0.04] text-white/70 border border-white/10 hover:border-white/30 hover:text-white'
                                    }`}
                                >
                                    <span className="text-[#FF007F] text-[10px]">{step.number}</span>
                                    <span>{step.title}</span>
                                </button>
                                {idx < PROCESS_STEPS.length - 1 && (
                                    <span className="text-white/25 text-xs hidden sm:inline">→</span>
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>

                {/* Single Clean Alternating Left ↔ Right Timeline with Scroll Focus & Blur */}
                <div className="relative">
                    {/* Center Glowing Spine (Desktop) */}
                    <div
                        aria-hidden="true"
                        className="hidden md:block absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#7621B0] via-[#B600A8] to-[#FF007F] opacity-35"
                    />

                    <div className="space-y-8 md:space-y-10">
                        {PROCESS_STEPS.map((step, idx) => (
                            <ProcessStepRow
                                key={step.number}
                                step={step}
                                idx={idx}
                                isSelected={idx === activeIndex}
                                onFocusStep={handleFocusStep}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;
