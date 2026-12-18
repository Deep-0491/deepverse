import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ_ITEMS = [
    {
        question: 'How does pricing work for a website or UI/UX project?',
        answer:
            'Pricing depends on what your website needs, such as a focused landing page, a multi-page business website, or a custom web application. After a quick discussion about your goals and pages, we share a clear fixed quote upfront with no surprise costs.',
    },
    {
        question: 'How long does it take to design and launch a website?',
        answer:
            'A single landing page usually takes around 5 to 7 days once your content and direction are ready. Full business websites or custom React web applications typically take 2 to 4 weeks from planning to launch.',
    },
    {
        question: 'How many design or content revisions are included?',
        answer:
            'We share design previews before writing production code so you can review layouts, colors, and text early. Reasonable feedback rounds are included at both the design and pre-launch testing stages.',
    },
    {
        question: 'Do you help with maintenance and updates after launch?',
        answer:
            'Yes. Once your website goes live, we stay available for text or image updates, adding new sections, performance checks, and hosting support whenever you need changes.',
    },
    {
        question: 'What do you need from me before we start?',
        answer:
            'Just your business idea, any logo or brand colors you already use, and a couple of websites whose look you like. If your text or structure is not ready yet, we help organize it together during the discovery step.',
    },
    {
        question: 'Can recruiters or teams also reach out for roles or collaborations?',
        answer:
            'Yes. Whether you are hiring for a Frontend or Full Stack Developer role, or want to collaborate on a software product, simply choose Job Opportunity or Collaboration in the contact form below.',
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
