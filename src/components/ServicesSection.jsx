import React from 'react';
import { motion } from 'framer-motion';

const WebsiteDevPreview = () => (
    <div className="w-full h-full bg-[#090B14] relative overflow-hidden p-4 sm:p-5 flex items-center justify-center">
        {/* Ambient corner glow */}
        <div
            className="absolute -top-10 -right-10 w-44 h-44 rounded-full opacity-35 blur-2xl pointer-events-none"
            style={{ background: 'radial-gradient(circle, #7621B0 0%, #B600A8 50%, transparent 75%)' }}
        />

        {/* Desktop Browser Frame */}
        <div className="w-[88%] h-[88%] rounded-xl bg-[#0F1424] border border-white/15 shadow-2xl overflow-hidden flex flex-col group-hover:-translate-y-1 transition-transform duration-500">
            <div className="h-6 bg-[#161B2E] border-b border-white/10 px-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                    <span className="w-2 h-2 rounded-full bg-white/25" />
                </div>
                <span className="text-[8px] font-bold uppercase tracking-widest text-white/40">deepverse.studio</span>
                <span className="px-2 py-0.5 rounded-full text-[7px] font-bold bg-[#7621B0]/60 text-white">Live</span>
            </div>

            <div className="flex-1 p-4 flex flex-col justify-between bg-gradient-to-br from-[#0F1424] via-[#131932] to-[#1D1030]">
                <div className="max-w-[72%]">
                    <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#FF007F] block mb-1">
                        Full-Stack Build
                    </span>
                    <div className="text-sm sm:text-base font-extrabold text-white leading-tight">
                        Building Smarter{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B600A8] to-[#FF007F]">
                            Businesses
                        </span>
                    </div>
                    <p className="text-[9px] text-white/60 mt-1.5 leading-snug">
                        Fast, scalable React &amp; Node.js platforms engineered for real users.
                    </p>
                    <div className="flex gap-1.5 mt-3">
                        <span className="px-2.5 py-1 rounded-full text-[8px] font-bold bg-white text-[#0C0C0C]">
                            Get Started
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[8px] font-semibold border border-white/20 text-white/80">
                            View Stack
                        </span>
                    </div>
                </div>

                {/* Feature mini tiles */}
                <div className="grid grid-cols-3 gap-2 mt-3">
                    <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2">
                        <div className="w-4 h-1 rounded-full bg-[#FF007F] mb-1.5" />
                        <div className="text-[8px] font-bold text-white">React UI</div>
                        <div className="text-[7px] text-white/45">Responsive</div>
                    </div>
                    <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2">
                        <div className="w-4 h-1 rounded-full bg-[#B600A8] mb-1.5" />
                        <div className="text-[8px] font-bold text-white">Clean APIs</div>
                        <div className="text-[7px] text-white/45">Node &amp; FastAPI</div>
                    </div>
                    <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2">
                        <div className="w-4 h-1 rounded-full bg-[#7621B0] mb-1.5" />
                        <div className="text-[8px] font-bold text-white">Cloud Ready</div>
                        <div className="text-[7px] text-white/45">Vercel &amp; Firebase</div>
                    </div>
                </div>
            </div>
        </div>

        {/* Overlapping Responsive Mobile Frame */}
        <div className="absolute right-4 sm:right-6 bottom-3 w-[28%] max-w-[115px] h-[66%] rounded-2xl bg-[#0B0E1A] border-2 border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.8)] p-2.5 flex flex-col justify-between group-hover:translate-y-1 transition-transform duration-500">
            <div>
                <div className="w-6 h-1 rounded-full bg-white/20 mx-auto mb-2" />
                <div className="text-[8px] font-extrabold text-white leading-tight">
                    Mobile Ready
                </div>
                <div className="w-full h-1.5 rounded bg-white/10 mt-1.5" />
                <div className="w-3/4 h-1.5 rounded bg-white/10 mt-1" />
            </div>
            <div className="space-y-1.5">
                <div className="h-7 rounded-lg bg-gradient-to-r from-[#7621B0]/60 to-[#FF007F]/50 border border-white/15" />
                <div className="h-5 rounded-md bg-white/5 border border-white/10" />
            </div>
        </div>
    </div>
);

const UiUxPreview = () => (
    <div className="w-full h-full bg-gradient-to-br from-[#EFE7FF] via-[#F7F4FF] to-[#E6F7FF] relative overflow-hidden p-3 sm:p-5 flex flex-col justify-between text-[#0C0C0C]">
        <div className="text-center">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-tight text-[#0C0C0C] block">
                Interface &amp; System Design
            </span>
            <span className="text-[7px] sm:text-[8px] font-bold uppercase tracking-[0.2em] text-[#7621B0]">
                ✦ UI / UX • Figma Prototypes ✦
            </span>
        </div>

        {/* Light SaaS Dashboard Frame */}
        <div className="w-full flex-1 mt-2 sm:mt-3 rounded-xl bg-white border border-black/10 shadow-lg p-2.5 sm:p-3 flex flex-col justify-between overflow-hidden group-hover:-translate-y-1 transition-transform duration-500">
            <div className="flex items-center justify-between border-b border-black/5 pb-1.5 sm:pb-2">
                <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-md bg-[#7621B0]" />
                    <span className="text-[9px] font-extrabold text-[#0C0C0C]">Design System</span>
                </div>
                <div className="flex items-center gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-[#B600A8]/10 text-[#B600A8] text-[7px] font-bold">
                        Wireframe
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-black/5 text-[#0C0C0C]/60 text-[7px] font-bold">
                        Prototype
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 my-1.5 sm:my-2">
                <div className="rounded-lg bg-[#F8F7FC] border border-black/5 p-1.5 sm:p-2">
                    <span className="text-[7px] font-semibold text-black/50 block">Flow Clarity</span>
                    <span className="text-[10px] sm:text-[11px] font-black text-[#0C0C0C]">Structured</span>
                </div>
                <div className="rounded-lg bg-[#F8F7FC] border border-black/5 p-1.5 sm:p-2">
                    <span className="text-[7px] font-semibold text-black/50 block">Components</span>
                    <span className="text-[10px] sm:text-[11px] font-black text-[#7621B0]">Reusable</span>
                </div>
                <div className="rounded-lg bg-[#F8F7FC] border border-black/5 p-1.5 sm:p-2">
                    <span className="text-[7px] font-semibold text-black/50 block">Handoff</span>
                    <span className="text-[10px] sm:text-[11px] font-black text-[#B600A8]">Dev-Ready</span>
                </div>
            </div>

            {/* Simulated visual bar curve */}
            <div className="flex items-end gap-1.5 h-8 sm:h-12 bg-[#F8F7FC] rounded-lg px-2.5 py-1.5 sm:py-2 border border-black/5">
                {[38, 62, 48, 84, 68, 92, 74, 96].map((h, idx) => (
                    <div
                        key={idx}
                        className="flex-1 rounded-t-sm"
                        style={{
                            height: `${h}%`,
                            background: idx >= 5 ? 'linear-gradient(180deg, #FF007F 0%, #7621B0 100%)' : 'rgba(118,33,176,0.22)',
                        }}
                    />
                ))}
            </div>
        </div>
    </div>
);

const LandingPagePreview = () => (
    <div className="w-full h-full bg-gradient-to-br from-[#D8B4FE]/40 via-[#F5F5F5] to-[#FBCFE8]/50 relative overflow-hidden p-4 sm:p-5 flex items-center justify-center">
        <div className="w-full h-full rounded-xl bg-white border border-black/10 shadow-xl p-4 flex flex-col justify-between text-[#0C0C0C] group-hover:-translate-y-1 transition-transform duration-500">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#0C0C0C]" />
                    <span className="text-[9px] font-bold tracking-tight">DeepVerse Studio</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#0C0C0C] text-white text-[7px] font-bold uppercase tracking-wider">
                    Launch
                </span>
            </div>

            <div className="my-2">
                <div className="flex flex-wrap gap-1 mb-2">
                    {['Fast Load', 'Clear CTA', 'Mobile First', 'SEO Ready'].map((tag) => (
                        <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full border border-black/15 text-[7px] font-semibold text-black/70"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
                <div className="text-lg sm:text-xl font-black uppercase tracking-tight leading-[0.95] text-[#0C0C0C]">
                    BUILT TO{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7621B0] to-[#FF007F]">
                        CONVERT
                    </span>{' '}
                    VISITORS
                </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
                <div className="h-14 rounded-lg bg-gradient-to-tr from-[#18011F] via-[#7621B0] to-[#FF007F] p-2.5 flex flex-col justify-end">
                    <span className="text-[8px] font-bold uppercase tracking-wider text-white">Hero Hook</span>
                </div>
                <div className="h-14 rounded-lg bg-[#F5F5F5] border border-black/10 p-2.5 flex flex-col justify-between">
                    <span className="text-[8px] font-extrabold text-[#0C0C0C]">Focused Funnel</span>
                    <span className="text-[7px] text-black/55">Direct WhatsApp &amp; Lead Forms</span>
                </div>
            </div>
        </div>
    </div>
);

const RedesignPreview = () => (
    <div className="w-full h-full bg-[#EAEAEF] relative overflow-hidden p-4 sm:p-5 flex items-center justify-between gap-3 text-[#0C0C0C]">
        {/* Left: Legacy screens */}
        <div className="w-[44%] h-full flex flex-col justify-between gap-2">
            <div className="text-[8px] font-bold uppercase tracking-widest text-black/45">Before</div>
            {[1, 2, 3].map((item) => (
                <div
                    key={item}
                    className="flex-1 rounded-lg bg-white/80 border border-black/10 p-2 flex flex-col justify-between opacity-75"
                >
                    <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-black/25" />
                        <span className="w-10 h-1 rounded bg-black/20" />
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                        <div className="h-3 rounded bg-black/10" />
                        <div className="h-3 rounded bg-black/10" />
                        <div className="h-3 rounded bg-black/10" />
                    </div>
                </div>
            ))}
        </div>

        {/* Center Transition Arrow */}
        <div className="w-7 h-7 rounded-full bg-white border border-[#B600A8]/40 shadow-md flex items-center justify-center text-[#B600A8] font-black text-xs flex-shrink-0 group-hover:scale-110 transition-transform">
            →
        </div>

        {/* Right: Modern Redesigned Frame */}
        <div className="w-[46%] h-full rounded-xl bg-white border border-black/10 shadow-xl p-3 flex flex-col justify-between group-hover:-translate-y-1 transition-transform duration-500">
            <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold uppercase tracking-widest text-[#B600A8]">After</span>
                <span className="w-2 h-2 rounded-full bg-[#25D366]" />
            </div>
            <div className="h-12 rounded-lg bg-gradient-to-r from-[#18011F] via-[#7621B0] to-[#B600A8] p-2 flex items-end">
                <span className="text-[8px] font-bold text-white">Modern Visual Hero</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
                <div className="h-7 rounded bg-[#F5F5F5] border border-black/5" />
                <div className="h-7 rounded bg-[#F5F5F5] border border-black/5" />
            </div>
            <div className="h-5 rounded-full bg-[#0C0C0C] flex items-center justify-center text-[7px] font-bold uppercase tracking-wider text-white">
                Clean &amp; Fast UX
            </div>
        </div>
    </div>
);

const SERVICES_DATA = [
    {
        id: 'website-development',
        title: 'Website Development',
        subtitle: 'Business websites, portfolios and web applications.',
        tag: 'Full-Stack & Frontend',
        serviceOption: 'Website Development',
        Preview: WebsiteDevPreview,
    },
    {
        id: 'ui-ux-design',
        title: 'UI/UX Design',
        subtitle: 'Wireframes, prototypes and intuitive interfaces.',
        tag: 'Figma & Interface Systems',
        serviceOption: 'UI/UX Design',
        Preview: UiUxPreview,
    },
    {
        id: 'landing-pages',
        title: 'Landing Page Development',
        subtitle: 'Clean, focused pages built to turn visitors into real enquiries.',
        tag: 'Launches & Campaigns',
        serviceOption: 'Landing Page Development',
        Preview: LandingPagePreview,
    },
    {
        id: 'website-redesign',
        title: 'Website Redesign',
        subtitle: 'Updating outdated websites for better clarity, speed and customer trust.',
        tag: 'Visual & UX Upgrade',
        serviceOption: 'Website Redesign',
        Preview: RedesignPreview,
    },
];

const ServicesSection = ({ onSelectService }) => {
    const handleServiceClick = (serviceOption) => {
        if (onSelectService) {
            onSelectService(serviceOption);
        }
        const contactEl = document.getElementById('contact');
        if (contactEl) {
            contactEl.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section
            id="services"
            className="w-full bg-[#0C0C0C] text-[#D7E2EA] relative z-10 py-20 sm:py-24 px-6 md:px-12 lg:px-20 border-t border-[rgba(182,0,168,0.18)] overflow-hidden"
        >
            {/* Subtle Ambient Purple/Pink Aura */}
            <div
                className="absolute top-[15%] right-[5%] w-[360px] h-[360px] rounded-full opacity-15 blur-[120px] pointer-events-none"
                style={{ background: 'radial-gradient(circle, #B600A8 0%, transparent 70%)' }}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
                    <div>
                        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.25em] text-[#FF007F] mb-3">
                            What We Do
                        </span>
                        <h2 className="font-black uppercase tracking-tight leading-none text-[clamp(2.4rem,6vw,76px)] text-[#D7E2EA]">
                            Our <span className="text-[#B600A8]">Services</span>
                        </h2>
                    </div>

                    <p className="text-sm sm:text-base text-white/65 max-w-md font-medium leading-relaxed">
                        Thoughtful web development and UI/UX design tailored for startups, creators, and growing businesses.
                    </p>
                </div>

                {/* 2x2 Showcase Card Grid (matching reference visual layout) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                    {SERVICES_DATA.map((service, index) => {
                        const PreviewComponent = service.Preview;
                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                onClick={() => handleServiceClick(service.serviceOption)}
                                className="group cursor-pointer flex flex-col"
                            >
                                {/* Visual Preview Card */}
                                <div className="w-full aspect-[16/10] rounded-[22px] sm:rounded-[26px] overflow-hidden border border-white/10 group-hover:border-[#B600A8]/70 shadow-[0_20px_50px_rgba(0,0,0,0.45)] group-hover:shadow-[0_20px_55px_rgba(182,0,168,0.2)] transition-all duration-500 relative">
                                    <PreviewComponent />
                                </div>

                                {/* Title + Subtitle below preview */}
                                <div className="mt-4 sm:mt-5 flex items-start justify-between gap-4 px-1">
                                    <div>
                                        <div className="flex items-center gap-2.5 flex-wrap">
                                            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#FF007F] transition-colors">
                                                {service.title}
                                            </h3>
                                            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/60">
                                                {service.tag}
                                            </span>
                                        </div>
                                        <p className="text-sm text-white/60 font-medium mt-1 leading-relaxed">
                                            {service.subtitle}
                                        </p>
                                    </div>

                                    <span className="w-9 h-9 rounded-full border border-white/15 bg-white/5 group-hover:bg-[#B600A8] group-hover:border-[#B600A8] flex items-center justify-center text-white/70 group-hover:text-white text-sm flex-shrink-0 transition-all duration-300 mt-0.5">
                                        →
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
