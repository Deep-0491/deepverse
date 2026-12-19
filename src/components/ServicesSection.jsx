import React from 'react';
import { Link } from 'react-router-dom';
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
                        <div className="text-[8px] font-bold text-white">Frontend UI</div>
                        <div className="text-[7px] text-white/45">React &amp; Tailwind</div>
                    </div>
                    <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2">
                        <div className="w-4 h-1 rounded-full bg-[#B600A8] mb-1.5" />
                        <div className="text-[8px] font-bold text-white">Backend APIs</div>
                        <div className="text-[7px] text-white/45">Node &amp; FastAPI</div>
                    </div>
                    <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2">
                        <div className="w-4 h-1 rounded-full bg-[#7621B0] mb-1.5" />
                        <div className="text-[8px] font-bold text-white">Auth &amp; DB</div>
                        <div className="text-[7px] text-white/45">Mongo, MySQL, Firebase</div>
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

const CustomWebAppsPreview = () => (
    <div className="w-full h-full bg-[#0A0D18] relative overflow-hidden p-4 sm:p-5 flex flex-col justify-between text-white">
        <div
            className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full opacity-30 blur-2xl pointer-events-none"
            style={{ background: 'radial-gradient(circle, #FF007F 0%, #7621B0 55%, transparent 80%)' }}
        />
        <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF007F]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/75">
                    Custom Operations Portal
                </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-white/10 text-[7px] font-bold text-[#FF007F] uppercase">
                Role-Based
            </span>
        </div>

        <div className="flex-1 mt-3 rounded-xl bg-[#111629] border border-white/15 shadow-2xl p-3 sm:p-3.5 flex flex-col justify-between relative z-10 group-hover:-translate-y-1 transition-transform duration-500">
            <div className="grid grid-cols-3 gap-2">
                {[
                    { label: 'Active Users', val: 'Portal Auth', accent: '#FF007F' },
                    { label: 'Workflows', val: 'Automated', accent: '#B600A8' },
                    { label: 'Database', val: 'Live Sync', accent: '#7621B0' },
                ].map((stat) => (
                    <div key={stat.label} className="rounded-lg bg-white/[0.04] border border-white/10 p-2">
                        <span className="text-[7px] uppercase tracking-wider text-white/50 block">{stat.label}</span>
                        <span className="text-[9px] sm:text-[10px] font-extrabold text-white mt-0.5 block">{stat.val}</span>
                        <div className="w-6 h-0.5 rounded-full mt-1" style={{ background: stat.accent }} />
                    </div>
                ))}
            </div>

            <div className="space-y-1.5 my-2">
                {[
                    { name: 'Booking & Schedule Module', badge: 'API Active' },
                    { name: 'Client & Admin Dashboard', badge: 'Role Guard' },
                ].map((row) => (
                    <div
                        key={row.name}
                        className="flex items-center justify-between rounded-lg bg-white/[0.03] border border-white/10 px-2.5 py-1.5"
                    >
                        <span className="text-[8.5px] font-semibold text-white/85">{row.name}</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#B600A8]/25 text-[#F3B6F0] text-[7px] font-bold">
                            {row.badge}
                        </span>
                    </div>
                ))}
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
        subtitle:
            'Responsive business websites, portfolio sites, and focused landing pages built for speed, clarity, and enquiries.',
        tag: 'Web & Landing Pages',
        serviceOption: 'Website Development',
        projectsUrl: '/projects?category=frontend',
        includes: [
            'Responsive multi-device layouts',
            'Business & landing page builds',
            'Contact & WhatsApp enquiry flows',
            'Fast performance & SEO structure',
        ],
        techs: ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3'],
        Preview: LandingPagePreview,
    },
    {
        id: 'ui-ux-design',
        title: 'UI/UX Design',
        subtitle:
            'Wireframes, interactive prototypes, and modern user interfaces crafted for clarity, trust, and smooth user journeys.',
        tag: 'Figma & User Flows',
        serviceOption: 'UI/UX Design',
        projectsUrl: '/projects?category=uiux',
        includes: [
            'User flow & sitemap planning',
            'Wireframes & visual concepts',
            'Interactive Figma prototypes',
            'Reusable component systems',
        ],
        techs: ['Figma', 'UI Systems', 'Prototyping', 'Responsive Grids'],
        Preview: UiUxPreview,
    },
    {
        id: 'full-stack-development',
        title: 'Full-Stack Development',
        subtitle:
            'End-to-end web development connecting polished frontend interfaces with secure, scalable backend systems and databases.',
        tag: 'Frontend + Backend',
        serviceOption: 'Full-Stack Development',
        projectsUrl: '/projects?category=fullstack',
        includes: [
            'REST API development',
            'Database integration',
            'Authentication',
            'Admin dashboards',
            'Backend business logic',
        ],
        techs: ['React.js', 'Node.js', 'Express', 'FastAPI', 'MongoDB', 'PostgreSQL', 'JWT'],
        Preview: WebsiteDevPreview,
    },
    {
        id: 'custom-web-applications',
        title: 'Custom Web Applications',
        subtitle:
            'Tailored web applications built around custom business workflows, booking systems, client portals, and real-time data.',
        tag: 'Tailored Platforms',
        serviceOption: 'Custom Web Applications',
        projectsUrl: '/projects?category=fullstack',
        includes: [
            'Role-based user & admin portals',
            'Booking & workflow automation',
            'Custom business dashboards',
            'Cloud database sync & APIs',
        ],
        techs: ['React.js', 'TypeScript', 'Node.js', 'Firebase', 'MySQL', 'REST APIs'],
        Preview: CustomWebAppsPreview,
    },
    {
        id: 'website-maintenance-redesign',
        title: 'Website Maintenance & Redesign',
        subtitle:
            'Modernizing outdated websites with cleaner UI/UX, responsive fixes, speed optimization, and ongoing backend upgrades.',
        tag: 'Refresh & Support',
        serviceOption: 'Website Maintenance & Redesign',
        projectsUrl: '/projects?category=frontend',
        includes: [
            'Modern UI/UX & layout refresh',
            'Mobile & speed optimization',
            'Backend & database upgrades',
            'Ongoing updates & bug fixes',
        ],
        techs: ['React.js', 'Tailwind CSS', 'Vite', 'Firebase', 'Git'],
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
            className="w-full bg-[#0C0C0C] text-[#D7E2EA] relative z-10 py-20 sm:py-24 px-6 md:px-12 lg:px-20 border-t border-[rgba(182,0,168,0.18)] overflow-hidden [contain:layout_style]"
        >
            {/* Pre-feathered Subtle Ambient Purple/Pink Aura */}
            <div
                className="absolute top-[10%] right-[2%] w-[460px] h-[460px] rounded-full opacity-25 pointer-events-none transform-gpu"
                style={{ background: 'radial-gradient(circle, rgba(182,0,168,0.5) 0%, rgba(182,0,168,0.14) 42%, transparent 72%)' }}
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
                        From custom business websites to full-stack web applications, we design and build digital products that work end-to-end.
                    </p>
                </div>

                {/* Showcase Card Grid (preserving original card frame & styling) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                    {SERVICES_DATA.map((service, index) => {
                        const PreviewComponent = service.Preview;
                        const isLastOddCard =
                            SERVICES_DATA.length % 2 === 1 && index === SERVICES_DATA.length - 1;
                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                className={`group flex flex-col ${
                                    isLastOddCard ? 'md:col-span-2 md:w-[calc(50%-1rem)] lg:w-[calc(50%-1.25rem)] md:mx-auto' : ''
                                }`}
                            >
                                {/* Visual Preview Card */}
                                <div
                                    onClick={() => handleServiceClick(service.serviceOption)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            handleServiceClick(service.serviceOption);
                                        }
                                    }}
                                    aria-label={`Discuss ${service.title}`}
                                    className="cursor-pointer w-full aspect-[16/10] rounded-[22px] sm:rounded-[26px] overflow-hidden border border-white/10 group-hover:border-[#B600A8]/70 shadow-[0_20px_50px_rgba(0,0,0,0.45)] group-hover:shadow-[0_20px_55px_rgba(182,0,168,0.2)] transition-all duration-500 relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF007F]"
                                >
                                    <PreviewComponent />
                                </div>

                                {/* Title + Subtitle + Deliverables + Stack + CTAs below preview */}
                                <div className="mt-4 sm:mt-5 flex flex-col gap-3.5 px-1 flex-1 justify-between">
                                    <div>
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <div className="flex items-center gap-2.5 flex-wrap">
                                                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#FF007F] transition-colors">
                                                        {service.title}
                                                    </h3>
                                                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/60">
                                                        {service.tag}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-white/65 font-medium mt-1.5 leading-relaxed">
                                                    {service.subtitle}
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => handleServiceClick(service.serviceOption)}
                                                aria-label={`Select ${service.title} in contact form`}
                                                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 group-hover:bg-[#B600A8] group-hover:border-[#B600A8] flex items-center justify-center text-white/70 group-hover:text-white text-sm flex-shrink-0 transition-all duration-300 mt-0.5 cursor-pointer"
                                            >
                                                →
                                            </button>
                                        </div>

                                        {/* What is included */}
                                        <div className="mt-3.5 pt-3 border-t border-white/10">
                                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45 block mb-2">
                                                What&apos;s Included
                                            </span>
                                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                                                {service.includes.map((item) => (
                                                    <li
                                                        key={item}
                                                        className="flex items-center gap-1.5 text-[12px] text-white/80 font-medium"
                                                    >
                                                        <span className="text-[#FF007F] text-[10px] leading-none" aria-hidden="true">
                                                            ✓
                                                        </span>
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Relevant technologies */}
                                        <div className="mt-3 flex flex-wrap gap-1.5">
                                            {service.techs.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-white/70"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Dual CTAs: View Projects / Discuss Project */}
                                    <div className="pt-2 flex flex-wrap items-center gap-2.5">
                                        <Link
                                            to={service.projectsUrl}
                                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/10 text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
                                        >
                                            <span>View Projects</span>
                                            <span aria-hidden="true">↗</span>
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => handleServiceClick(service.serviceOption)}
                                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#B600A8] to-[#7621B0] hover:from-[#FF007F] hover:to-[#B600A8] text-white text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-[#B600A8]/20"
                                        >
                                            <span>Discuss Project</span>
                                            <span aria-hidden="true">→</span>
                                        </button>
                                    </div>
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
