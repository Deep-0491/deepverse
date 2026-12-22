import apnaHomeDesktopImg from '../assets/projects/apnabasket/home-desktop.png';
import apnaShopCatalogImg from '../assets/projects/apnabasket/shop-catalog.png';
import apnaProductDetailImg from '../assets/projects/apnabasket/product-detail.png';
import apnaCartGuestImg from '../assets/projects/apnabasket/cart-guest.png';
import apnaMobileResponsiveImg from '../assets/projects/apnabasket/mobile-responsive.png';

import fitflowHomeDesktopImg from '../assets/projects/fitflow/home-desktop.png';
import fitflowProgramsDesktopImg from '../assets/projects/fitflow/programs-desktop.png';
import fitflowTrainersDesktopImg from '../assets/projects/fitflow/trainers-desktop.png';
import fitflowMembershipDesktopImg from '../assets/projects/fitflow/membership-desktop.png';
import fitflowMobileResponsiveImg from '../assets/projects/fitflow/mobile-responsive.png';

import savoreHomeDesktopImg from '../assets/projects/savore/home-desktop.png';
import savoreStoryDesktopImg from '../assets/projects/savore/story-desktop.png';
import savoreMenuDesktopImg from '../assets/projects/savore/menu-desktop.png';
import savoreGalleryDesktopImg from '../assets/projects/savore/gallery-desktop.png';
import savoreReservationsDesktopImg from '../assets/projects/savore/reservations-desktop.png';
import savoreMobileResponsiveImg from '../assets/projects/savore/mobile-responsive.png';

import devopsCoverHeroImg from '../assets/projects/devops-club/01-cover-hero.jpg';
import devopsHomeRedHatImg from '../assets/projects/devops-club/02-home-redhat.jpg';
import devopsAboutPrinciplesImg from '../assets/projects/devops-club/03-about-principles.png';
import devopsEventsBrochuresImg from '../assets/projects/devops-club/04-events-brochures.jpg';
import devopsConnectPageImg from '../assets/projects/devops-club/05-connect-page.png';
import devopsBulletinsPageImg from '../assets/projects/devops-club/06-bulletins-page.png';
import devopsHackathonsPageImg from '../assets/projects/devops-club/07-hackathons-page.png';
import devopsFooterSectionImg from '../assets/projects/devops-club/08-footer-section.png';

import codeArmourCoverImg from '../assets/projects/codearmour-ai/01-cover-home.jpg';
import codeArmourHomeImg from '../assets/projects/codearmour-ai/02-home-why-detect.png';
import codeArmourScannerImg from '../assets/projects/codearmour-ai/03-scanner-results.jpg';
import codeArmourHistoryImg from '../assets/projects/codearmour-ai/04-scan-history.png';
import codeArmourAboutImg from '../assets/projects/codearmour-ai/05-about-workflow.jpg';

export const PROJECT_FILTERS = [
    {
        id: 'all',
        label: 'All Projects',
        description: 'Selected work across full-stack engineering and frontend web concepts.',
    },
    {
        id: 'fullstack',
        label: 'Full-Stack',
        description: 'End-to-end applications powered by authentication, APIs, cloud databases, and admin tooling.',
    },
    {
        id: 'frontend',
        label: 'Frontend',
        description: 'Responsive brand websites, interactive showcases, and modern UI engineering.',
    },
];

export const CATEGORY_LABELS = {
    frontend: 'Frontend Development',
    fullstack: 'Full-Stack Development',
};

export const projectsData = [
    // ==========================================
    // 1. APNABASKET (Primary Full-Stack Featured Project)
    // ==========================================
    {
        slug: 'apnabasket',
        name: 'ApnaBasket',
        category: 'fullstack',
        projectType: 'Full-Stack Development',
        scopeLabel: 'Featured Full-Stack Demo',
        badge: 'Full-Stack · Featured',
        isFeatured: true,
        audience: 'Recruiter & Client',
        year: '2026',
        role: 'Full-Stack Developer',
        shortDescription:
            'A single-store grocery e-commerce and Click & Collect platform featuring customer authentication, product browsing, product variants, shopping cart, wishlist, pickup scheduling, order management and a comprehensive admin dashboard.',
        overview:
            'ApnaBasket is a portfolio/software demonstration application modeled as a single-store grocery e-commerce and Click & Collect platform. Customers can authenticate, browse categorized groceries, select product variants, manage a shopping cart and wishlist, schedule store pickup slots, and place simulated Pay at Store orders alongside an admin dashboard for store management.',
        problemObjective:
            'Build a cohesive single-store Click & Collect grocery software demo demonstrating end-to-end customer ordering state, pickup scheduling, Cloud Firestore synchronization, and administrative product and order workflows.',
        challenge:
            'Synchronizing multi-variant catalog browsing, persistent cart and wishlist state, pickup slot scheduling, and admin order tracking across Firebase and Cloudflare edge infrastructure.',
        solution:
            'Engineered a TypeScript React frontend using Zustand and React Router backed by Firebase Authentication, Cloud Firestore, and Cloudflare Workers deployed on Cloudflare Pages with simulated Pay at Store checkout.',
        contributions: [
            'Developed the customer storefront, variant selector, cart, wishlist, and Click & Collect pickup scheduling interface in React, TypeScript, and Tailwind CSS',
            'Integrated Firebase Authentication and Cloud Firestore for user sessions, catalog products, wishlist persistence, and order management',
            'Built admin dashboard workflows for single-store product and order management, paired with Cloudflare Workers & Cloudflare Pages deployment',
        ],
        designApproach:
            'Structured a clear grocery storefront hierarchy with visual category browsing, instant variant switching, persistent cart visibility, and mobile-responsive layouts across desktop and phone viewports.',
        highlights: [
            'Single-store Click & Collect grocery demo with simulated Pay at Store checkout',
            'Customer authentication, product variants, persistent shopping cart, and wishlist',
            'Pickup scheduling and customer order tracking backed by Cloud Firestore',
            'Admin dashboard for catalog, inventory, and order management workflows',
        ],
        frontendTech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'React Router'],
        backendDatabase: ['Firebase Authentication', 'Cloud Firestore', 'Cloudflare Workers', 'Cloudflare Pages'],
        backendNote:
            'Uses Firebase Authentication and Cloud Firestore for auth/data storage alongside Cloudflare Workers & Cloudflare Pages; checkout is simulated Pay at Store for portfolio demonstration.',
        techStack: [
            'React',
            'TypeScript',
            'Vite',
            'Tailwind CSS',
            'Firebase Authentication',
            'Cloud Firestore',
            'Cloudflare Workers',
            'Cloudflare Pages',
            'Zustand',
            'React Router',
        ],
        liveUrl: 'https://apnabasket.pages.dev',
        githubUrl: 'https://github.com/Deep-0491/apnabasket',
        imgUrl: apnaHomeDesktopImg,
        gallery: [
            {
                url: apnaHomeDesktopImg,
                caption: 'Desktop Homepage — Single-Store Grocery Storefront & Categories',
            },
            {
                url: apnaShopCatalogImg,
                caption: 'Shop Catalog — Product Grid, Filtering & Browsing',
            },
            {
                url: apnaProductDetailImg,
                caption: 'Product Detail — Variant Selection & Item Information',
            },
            {
                url: apnaCartGuestImg,
                caption: 'Cart Workflow — Shopping Bag & Simulated Pay at Store Click & Collect Flow',
            },
            {
                url: apnaMobileResponsiveImg,
                caption: 'Mobile Responsive View — Adaptive Storefront on Small Screens',
                isMobile: true,
            },
        ],
    },

    // ==========================================
    // 2. FITFLOW STRENGTH CLUB (Frontend Development)
    // ==========================================
    {
        slug: 'fitflow-strength-club',
        name: 'FitFlow Strength Club',
        category: 'frontend',
        projectType: 'Frontend Development',
        scopeLabel: 'Frontend Concept Showcase',
        badge: 'Frontend Development',
        audience: 'Client & Recruiter',
        year: '2026',
        role: 'Frontend Developer & UI Designer',
        shortDescription:
            'A modern fitness club website concept showcasing a fitness-focused digital experience with responsive layouts and visually engaging sections.',
        overview:
            'FitFlow Strength Club is a frontend website concept for a strength and conditioning studio, built with dark obsidian surfaces, crimson lighting accents, training zone showcases, a coaching collective, interactive membership billing toggles, a filterable gallery lightbox, and client-side enquiry modals.',
        problemObjective:
            'Present high-energy gym branding, training tracks, trainer spotlights, and transparent membership billing comparisons in one fast, responsive frontend showcase.',
        challenge:
            'Organizing multiple fitness programs, sample coach profiles, pricing cadences, and media galleries on a dark interface without cluttering desktop or mobile viewports.',
        solution:
            'Built a modular React and TypeScript interface styled with Tailwind CSS v4 and Framer Motion, adding interactive Monthly/Quarterly/Yearly pricing calculators, gallery category filters, and Zod-validated client-side demo enquiry forms.',
        contributions: [
            'Built the multi-section dark fitness UI using React, TypeScript, Vite, and Tailwind CSS',
            'Implemented smooth section animations with Framer Motion, gallery category filters, lightbox viewing, and Member Portal preview / Membership Enquiry UI dialogs',
            'Added client-side form validation with React Hook Form and Zod for the concept enquiry form',
        ],
        designApproach:
            'Paired bold display typography (Oswald, Space Grotesk, Inter, Manrope) with obsidian surfaces (#090909 / #111111) and crisp crimson (#E32636) accents to highlight training zones and membership tiers cleanly.',
        highlights: [
            'Training zones, specialized fitness tracks, and sample coaching collective cards',
            'Interactive Monthly / Quarterly / Yearly membership billing switcher & enquiry UI modal',
            'Filterable 9-item Visual Atmosphere gallery with full-screen lightbox',
            'Client-side validated demo contact form (React Hook Form + Zod, frontend-only showcase)',
        ],
        frontendTech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'React Hook Form', 'Zod'],
        backendDatabase: [],
        backendNote: '',
        techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'React Hook Form', 'Zod'],
        liveUrl: 'https://fitflow-strength-club.vercel.app/',
        githubUrl: 'https://github.com/Deep-0491/FitFlow-Strength-Club',
        imgUrl: fitflowHomeDesktopImg,
        gallery: [
            {
                url: fitflowHomeDesktopImg,
                caption: 'Homepage Hero (1440×1000) — Shape Your Dream Body & Training Zones',
            },
            {
                url: fitflowProgramsDesktopImg,
                caption: 'Training Architecture — Specialized Fitness Programs Showcase',
            },
            {
                url: fitflowTrainersDesktopImg,
                caption: 'Coaching Collective — Trainer Profiles & Specialties',
            },
            {
                url: fitflowMembershipDesktopImg,
                caption: 'Membership Plans — Interactive Billing Cycle Comparison',
            },
            {
                url: fitflowMobileResponsiveImg,
                caption: 'Mobile Responsive Layout (390×844) — Compact Navigation & Hero',
                isMobile: true,
            },
        ],
    },

    // ==========================================
    // 3. SAVORÉ RESTAURANT (Frontend Development)
    // ==========================================
    {
        slug: 'savore-restaurant',
        name: 'SAVORÉ Restaurant',
        category: 'frontend',
        projectType: 'Frontend Development',
        scopeLabel: 'Frontend Concept Showcase',
        badge: 'Frontend Development',
        audience: 'Client & Recruiter',
        year: '2026',
        role: 'Frontend Developer & UI Designer',
        shortDescription:
            'A visually engaging restaurant website concept designed to showcase restaurant branding, food presentation, menu browsing and a refined user experience.',
        overview:
            'SAVORÉ Restaurant is a modern dining website concept crafted around warm ivory tones, editorial serif typography, live multilingual switching (English, Hindi, Marathi), a categorized signature menu, chef tasting courses, a gallery lightbox, and a client-side table reservation UI/demo form.',
        problemObjective:
            'Deliver an inviting editorial hospitality experience where visitors can switch languages seamlessly, filter seasonal dishes cleanly, explore culinary photography, and preview a reservation UI across desktop and mobile.',
        challenge:
            'Balancing fine-dining visual storytelling, 3-language content switching, multi-category menu browsing, and interactive form validation inside a purely frontend codebase.',
        solution:
            'Developed a React and TypeScript interface with Tailwind CSS v4, Framer Motion transitions, Context-driven EN/हिन्दी/मराठी translations, interactive dish/gallery filters, and a Zod-validated frontend reservation UI/demo.',
        contributions: [
            'Built the editorial dining experience using React, TypeScript, Vite, Tailwind CSS, and Framer Motion',
            'Implemented live English, Hindi, and Marathi switching, Signature Menu category filtering, Chef Tasting course selector, and Visual Archive lightbox',
            'Created the frontend table reservation UI/demo with client-side React Hook Form and Zod validation',
        ],
        designApproach:
            'Combined warm linen (#F6F3EC) and charcoal (#141311) contrast surfaces with brushed gold (#B8924E) accents and Cormorant Garamond + Plus Jakarta Sans + Noto Devanagari typography.',
        highlights: [
            'Live multilingual UI switcher across English, Hindi (हिन्दी), and Marathi (मराठी)',
            'Categorized 12-item Signature Menu (Starters, Main Course, Desserts, Beverages) & Chef Tasting Table',
            '6-frame Visual Archive with interactive keyboard-accessible lightbox',
            'Frontend-only Table Reservation UI/Demo with React Hook Form + Zod validation',
        ],
        frontendTech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'React Hook Form', 'Zod'],
        backendDatabase: [],
        backendNote: '',
        techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'React Hook Form', 'Zod'],
        liveUrl: 'https://savor-restaurant-website.vercel.app/',
        githubUrl: 'https://github.com/Deep-0491/SAVOR-RESTAURANT-WEBSITE',
        imgUrl: savoreHomeDesktopImg,
        gallery: [
            {
                url: savoreHomeDesktopImg,
                caption: 'Homepage Hero (1440×1000) — SAVORÉ Dining Showcase & Language Switcher',
            },
            {
                url: savoreStoryDesktopImg,
                caption: 'Our Story & Philosophy — Culinary Heritage & Studio Highlights',
            },
            {
                url: savoreMenuDesktopImg,
                caption: 'Signature Menu — Category Tabs & Seasonal Dish Cards',
            },
            {
                url: savoreGalleryDesktopImg,
                caption: 'Visual Archive — Curated Dining Photography Grid & Lightbox',
            },
            {
                url: savoreReservationsDesktopImg,
                caption: 'Reservations UI/Demo — Client-Side Table Request Form & Seating Details',
            },
            {
                url: savoreMobileResponsiveImg,
                caption: 'Mobile Responsive Layout (390×844) — Compact Header & Mobile Switcher',
                isMobile: true,
            },
        ],
    },

    // ==========================================
    // 4. APSIT DEVOPS CLUB (Preserved Full-Stack Club Platform)
    // ==========================================
    {
        slug: 'apsit-devops-club',
        name: 'APSIT DevOps Club',
        category: 'fullstack',
        projectType: 'Full-Stack Web Development',
        scopeLabel: 'Club Team Member',
        badge: 'Full-Stack · Club Platform',
        audience: 'Recruiter',
        year: '2025',
        role: 'Club Team Member (Volunteer → Student Coordinator → Photography & Cinematography Head)',
        shortDescription:
            'A React and Firebase-powered community website for DevOps Club, featuring events, hackathons, bulletins and an admin interface.',
        overview:
            'A React and Firebase-powered community website for the APSIT DevOps Club, created to showcase club information, events, hackathons and bulletins alongside an administrative interface for managing dynamic website content.',
        problemObjective:
            'The club needed a centralized online presence where students can explore technical events, annual brochures, hackathons, and bulletins while allowing team coordinators to keep content updated.',
        challenge:
            'The club needed an accessible, mobile-friendly portal to present club events cleanly while handling live registration forms without lag.',
        solution:
            'Developed responsive React.js interface sections paired with Firebase integration and dynamic content flows across Events, Hackathons, Bulletins, and Connect pages.',
        contributions: [
            'Contributed as a club team member and progressed through Volunteer, Student Coordinator, and Photography & Cinematography Head',
            'Collaborated within the club web team on React.js and Tailwind CSS frontend UI components and responsive page layouts',
            'Contributed to Connect and registration form flows integrated with Firebase and verified layouts across desktop and mobile viewports',
        ],
        designApproach:
            'Structured around a crisp engineering grid aesthetic with high-contrast navy-and-white typography, section index markers (01), and clean navigation between Home, About, Events, Connect, Bulletins, Hackathons, and Admin.',
        highlights: [
            'Club Information & Red Hat Academy Partnership Showcase',
            'Events Showcase with Search, Feedback & Annual Brochures',
            'Dedicated Hackathons & Bulletins / Announcements Pages',
            'Connect & Enquiry Form Flows with Firebase Integration',
            'Administrative Interface for Managing Events, Hackathons & Bulletins',
        ],
        frontendTech: ['React.js', 'Tailwind CSS', 'JavaScript'],
        backendDatabase: ['Firebase'],
        toolsTech: ['Git', 'GitHub', 'Vercel'],
        backendNote: 'Firebase integration supports dynamic club data and event registration/form persistence.',
        techStack: ['React.js', 'Tailwind CSS', 'JavaScript', 'Firebase', 'Vercel'],
        liveUrl: 'https://devopsapsit.vercel.app/',
        githubUrl: 'https://github.com/vinay-suryarao/DevOps',
        imgUrl: devopsCoverHeroImg,
        gallery: [
            {
                id: 'cover-hero',
                section: 'Cover & Homepage Hero',
                url: devopsCoverHeroImg,
                caption: 'Homepage Hero — Navigation bar, DevOps Club introduction, Events/Connect CTAs, and CI/CD ticker.',
            },
            {
                id: 'home-redhat',
                section: 'Homepage Showcase',
                url: devopsHomeRedHatImg,
                caption: 'Homepage Showcase — APSIT Red Hat Academy premier academic partnership & program highlights.',
            },
            {
                id: 'about-principles',
                section: 'About Page',
                url: devopsAboutPrinciplesImg,
                caption: 'About Page — Club guiding principles covering Vision, Mission, and Core Values.',
            },
            {
                id: 'events-brochures',
                section: 'Events Page',
                url: devopsEventsBrochuresImg,
                caption: 'Events Page — Event search, feedback prompt, and annual brochure & magazine downloads.',
            },
            {
                id: 'connect-page',
                section: 'Connect Page',
                url: devopsConnectPageImg,
                caption: 'Connect Page — Official email, WhatsApp, Instagram, LinkedIn channels, and Send a Message form.',
            },
            {
                id: 'bulletins-page',
                section: 'Bulletins Page',
                url: devopsBulletinsPageImg,
                caption: 'Bulletins Page — DevOps announcements interface with title search and date filtering.',
            },
            {
                id: 'hackathons-page',
                section: 'Hackathons Page',
                url: devopsHackathonsPageImg,
                caption: 'Hackathons Page — Dedicated upcoming hackathons schedule and event presentation.',
            },
            {
                id: 'footer-section',
                section: 'Footer Architecture',
                url: devopsFooterSectionImg,
                caption: 'Footer — Quick links, club contact details, GitHub/LinkedIn network links, and Back to Top.',
            },
        ],
    },

    // ==========================================
    // 5. CODEARMOUR AI (Preserved AI Code Security Platform)
    // ==========================================
    {
        slug: 'codearmour-ai',
        name: 'CodeArmour AI',
        category: 'fullstack',
        projectType: 'AI-Powered Application Security | Static Application Security Testing (SAST)',
        scopeLabel: 'Frontend & UI/UX Contribution',
        badge: 'Full-Stack · AI Security',
        audience: 'Recruiter',
        year: '2025',
        role: 'Frontend Developer & UI/UX Designer',
        shortDescription:
            'An AI-powered code security analysis platform designed to help identify potential security vulnerabilities in code.',
        overview:
            'CodeArmour AI focuses on improving source code security through AI-assisted vulnerability analysis. Users can enter code or upload a file, select a programming language, run a security scan and review the resulting findings with severity levels. The platform also provides scan history to access previously analyzed code submissions.',
        problemObjective:
            'Developers need an accessible interface to paste or upload source code, inspect potential security vulnerabilities with clear severity indicators, and track past scans without complex CLI setup.',
        challenge:
            'Presenting code editing, multi-language scanning controls, severity-ranked findings, and cloud scan history in one intuitive security workflow.',
        solution:
            'Helped shape the user-facing React + Tailwind interface pairing a Monaco-based code scanner with clear severity buckets, English/Hindi language support, Light/Dark themes, and structured history tracking.',
        contributions: [
            'Contributed to frontend interface development using React.',
            'Worked on UI components and visual presentation.',
            'Focused on interface usability and user experience.',
            'Contributed to the design and frontend experience of the platform.',
        ],
        designApproach:
            'Focused on clear visual hierarchy, high-contrast dark security aesthetics with focused red severity accents, intuitive editor-to-results split layout, and bilingual English/Hindi + Light/Dark theme accessibility.',
        highlights: [
            'Code Editor powered by Monaco Editor & File Upload',
            'Multiple Programming Language Selection & Security Scanning',
            'Severity-Based Vulnerability Findings (Critical, High, Medium, Low, Info)',
            'Cloud-Based Scan History Management with Refresh & Clear Controls',
            'English & Hindi Interface alongside Light & Dark Theme Support',
        ],
        frontendTech: ['React', 'Tailwind CSS', 'Monaco Editor'],
        backendDatabase: ['FastAPI', 'Firebase / Cloud Firestore'],
        techStack: ['React', 'Tailwind CSS', 'Monaco Editor', 'FastAPI', 'CodeBERT', 'PyTorch', 'Firebase'],
        liveUrl: 'https://code-armour-ai.vercel.app/',
        githubUrl: null,
        imgUrl: codeArmourCoverImg,
        gallery: [
            {
                id: 'home-hero',
                section: 'Home Page · Hero & Navigation',
                url: codeArmourCoverImg,
                caption: 'Home Hero — AI-Powered Security Scanner introduction, navigation bar, Start Scanning CTA, and Learn More entry.',
            },
            {
                id: 'home-overview',
                section: 'Home Page · Capabilities & Vulnerabilities',
                url: codeArmourHomeImg,
                caption: 'Platform Overview — Why CodeArmour AI? pillars and supported vulnerability categories.',
            },
            {
                id: 'scanner-results',
                section: 'Security Scanner & Analysis Results',
                url: codeArmourScannerImg,
                caption: 'Security Scanner — Monaco code editor, language selection, Upload/Clear/Scan Code actions, and SQL Injection & Hardcoded Credentials findings.',
            },
            {
                id: 'scan-history',
                section: 'Cloud Scan History',
                url: codeArmourHistoryImg,
                caption: 'Scan History — Previously scanned files with timestamps, language, line counts, severity counts, Refresh, and Clear History.',
            },
            {
                id: 'about-workflow',
                section: 'About & Workflow Architecture',
                url: codeArmourAboutImg,
                caption: 'About CodeArmour AI — Three-step Input Code → AI Analysis → Get Results workflow and full Technology Stack.',
            },
        ],
    },
];

// Preserved previous showcase items (kept intact in file without deleting code)
export const legacyProjects = [
    {
        slug: 'codearmour-ai',
        name: 'CodeArmour AI',
        description:
            'AI-powered source code vulnerability detection platform flagging SQLi, XSS, and Buffer Overflow patterns.',
        liveUrl: 'https://code-armour-ai.vercel.app/',
        imgUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop',
    },
    {
        slug: 'travel-plans',
        name: 'Travel-Plans',
        description: 'Interactive trip planner for organizing destinations, day-by-day itineraries, and checklists.',
        imgUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1000&auto=format&fit=crop',
    },
    {
        slug: 'resqmesh-ai',
        name: 'ResQMesh-AI',
        description: 'Emergency coordination and mesh communication dashboard built for rapid response teams.',
        imgUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
    },
    {
        slug: 'business-landing-page',
        name: 'Business Landing Page',
        description: 'Clean corporate landing page concept built for small businesses and startups.',
        imgUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop',
    },
    {
        slug: 'pulse-studio',
        name: 'Pulse Studio',
        description: 'A motion-led creative studio website concept showcasing artists, projects, and visual culture.',
        imgUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1000&auto=format&fit=crop',
    },
    {
        slug: 'myworker-ai',
        name: 'MyWorker AI',
        description: 'AI platform simplifying hiring, management, and workforce scaling.',
        imgUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
    },
    {
        slug: 'loftloom',
        name: 'Loftloom',
        description: 'Seamless real estate platform for effortless property discovery.',
        imgUrl: 'https://images.unsplash.com/photo-1628744448840-77983ea1caeb?q=80&w=1000&auto=format&fit=crop',
    },
];
