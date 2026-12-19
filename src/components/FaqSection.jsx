import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ_ITEMS = [
    {
        question: 'What services does DeepVerse offer?',
        answer:
            'DeepVerse offers five core services: Website Development, UI/UX Design, Full-Stack Development, Custom Web Applications, and Website Maintenance & Redesign. Whether you need a modern business website, a Figma prototype, or an end-to-end web application, every project is built around clarity and usability.',
    },
    {
        question: 'Do you develop full-stack web applications?',
        answer:
            'Yes. Alongside frontend websites built with React.js, Tailwind CSS, and modern JavaScript or TypeScript, DeepVerse develops complete full-stack web applications with backend server logic, API endpoints, databases, admin dashboards, and user workflows.',
    },
    {
        question: 'Can you build custom backend systems and APIs?',
        answer:
            'Yes. We build structured REST APIs and custom backend business logic using Node.js, Express.js, and FastAPI to power booking flows, enquiry systems, admin management panels, and automated workflows tailored to your requirements.',
    },
    {
        question: 'Can you integrate databases and authentication?',
        answer:
            'Yes. We design and integrate databases including MongoDB, MySQL, PostgreSQL, and Firebase, paired with secure user authentication and role-based access control using JWT or Firebase Auth so user and business data stays organized and protected.',
    },
    {
        question: 'How much does a website or web application cost?',
        answer:
            'Pricing depends on project scope, number of pages, UI/UX requirements, and whether backend APIs or database integrations are needed. After a brief discovery call about your goals, we share a clear fixed-scope quote upfront with no hidden charges.',
    },
    {
        question: 'How long does a project take?',
        answer:
            'A focused landing page or simple business website typically takes 5 to 10 days once content and direction are finalized. Multi-page websites or full-stack web applications with custom backend features usually take 2 to 5 weeks depending on complexity.',
    },
    {
        question: 'Do you provide website maintenance?',
        answer:
            'Yes. After launch, we provide ongoing website maintenance, UI/UX refreshes, speed and mobile fixes, bug resolution, and backend or database feature upgrades whenever your business needs updates.',
    },
    {
        question: 'How can I start a project with DeepVerse?',
        answer:
            'Use the Contact section below to select your enquiry type, service required, and share a brief description of your idea, or message directly on WhatsApp. We review your requirements and get back quickly to schedule a short discovery discussion.',
    },
];

const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const scrollToContact = () => {
        const el = document.getElementById('contact');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section
            id="faq"
            className="w-full bg-white text-[#0C0C0C] relative z-30 py-20 sm:py-24 px-6 md:px-12 lg:px-20 border-t border-black/10"
        >
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-[#B600A8] mb-3">
                            Working with DeepVerse
                        </span>
                        <h2 className="font-black uppercase tracking-tight leading-none text-[clamp(2.4rem,5.5vw,68px)] text-[#0C0C0C]">
                            Got <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7621B0] to-[#FF007F]">Questions?</span>
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={scrollToContact}
                        className="text-xs font-bold uppercase tracking-widest text-[#0C0C0C]/70 hover:text-[#B600A8] border-b border-black/20 hover:border-[#B600A8] pb-1 transition-colors cursor-pointer w-max"
                    >
                        Ask Directly on WhatsApp →
                    </button>
                </div>

                {/* Accordion List */}
                <div className="space-y-3.5">
                    {FAQ_ITEMS.map((item, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div
                                key={item.question}
                                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                                    isOpen
                                        ? 'bg-[#F9F7FC] border-[#B600A8]/50 shadow-[0_10px_30px_rgba(182,0,168,0.08)]'
                                        : 'bg-[#F5F5F5]/60 border-black/10 hover:border-black/25'
                                }`}
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                                >
                                    <span className="text-sm sm:text-base font-bold text-[#0C0C0C] leading-snug">
                                        {item.question}
                                    </span>
                                    <span
                                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold transition-all duration-300 ${
                                            isOpen
                                                ? 'bg-[#0C0C0C] text-white rotate-45'
                                                : 'bg-white border border-black/15 text-[#0C0C0C]'
                                        }`}
                                    >
                                        +
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25, ease: 'easeOut' }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-6 pb-5 text-xs sm:text-sm text-[#0C0C0C]/70 leading-relaxed font-medium">
                                                {item.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FaqSection;
