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
        description: 'Selected work across frontend engineering, full-stack web apps, and UI/UX design.',
    },
    {
        id: 'frontend',
        label: 'Frontend',
        description: 'Responsive websites, component systems, and clean user-facing builds.',
    },
    {
        id: 'fullstack',
        label: 'Full-Stack',
        description: 'End-to-end applications powered by backend APIs, logic, and databases.',
    },
    {
        id: 'uiux',
        label: 'UI/UX',
        description: 'User journeys, wireframes, and interface design concepts and case studies.',
    },
];

export const CATEGORY_LABELS = {
    frontend: 'Frontend Projects',
    fullstack: 'Full-Stack Projects',
    uiux: 'UI/UX Projects',
};

export const projectsData = [
    // ==========================================
    // FRONTEND PROJECTS
    // ==========================================
    {
        slug: 'apsit-devops-club',
        name: 'APSIT DevOps Club – Official Website',
        category: 'fullstack',
        projectType: 'Full-Stack Web Development',
        scopeLabel: 'Team Collaborator',
        badge: 'Full-Stack · Team',
        audience: 'Recruiter',
        year: '2025',
        role: 'Collaborator · Frontend & Firebase Integration',
        shortDescription:
            'Official digital platform for the APSIT DevOps Club featuring club initiatives, events, hackathons, bulletins, and dynamic admin content management.',
        overview:
            'An official digital platform for the APSIT DevOps Club, created to showcase club information, events, hackathons and bulletins. It also provides an administrative interface for managing dynamic website content.',
        problemObjective:
            'The club needed a centralized online presence where students can explore technical events, annual brochures, hackathons, and bulletins while allowing authorized team members to keep content updated.',
        challenge:
            'The club needed an accessible, mobile-friendly portal to present club events cleanly while handling live registration forms without lag.',
        solution:
            'Developed responsive React.js interface sections paired with Firebase integration and dynamic content flows across Events, Hackathons, Bulletins, and Connect pages.',
        contributions: [
            'Collaborated within the APSIT DevOps Club web team on frontend website development using React.js and Tailwind CSS',
            'Contributed to React UI components, responsive page layouts, and Connect / registration form flows integrated with Firebase',
            'Helped verify multi-device layouts and registration submissions across desktop and mobile viewports',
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
            'AI-powered Static Application Security Testing platform designed to analyze source code and identify potential security vulnerabilities using deep learning.',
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
    {
        slug: 'restaurant-website-concept',
        name: 'Restaurant Website Concept',
        category: 'frontend',
        projectType: 'Concept Project',
        scopeLabel: 'Frontend Concept',
        badge: 'Concept Project',
        audience: 'Client',
        year: '2025',
        role: 'Frontend Developer & UI Designer',
        shortDescription:
            'Modern responsive restaurant frontend with interactive menu tabs, dish gallery, and table booking UI.',
        overview:
            'A responsive frontend website concept designed for restaurants and cafes to make digital menu discovery, dish galleries, and table enquiries effortless on every device.',
        problemObjective:
            'Many local restaurant websites rely on static PDF menus that break on phones and bury reservation actions, hurting diner trust and booking conversions.',
        challenge:
            'Traditional restaurant sites often use static PDFs that break mobile layouts and hide key reservation actions.',
        solution:
            'Built an interactive React and Tailwind CSS frontend with category-filtered menus, warm visual typography, and quick booking sections.',
        contributions: [
            'Designed and built the complete responsive React.js + Tailwind CSS frontend concept',
            'Implemented interactive category tabs for quick dish filtering without page reloads',
            'Structured mobile-first table booking CTA, timings, and location sections',
        ],
        designApproach:
            'Focused on editorial food photography paired with warm contrast, scannable menu cards, and sticky thumb-friendly reservation actions for diners browsing on mobile.',
        highlights: [
            'Category-filtered digital menu replacing static PDF downloads',
            'Smooth responsive animations built for mobile diners',
            'Clear location, timings, and direct WhatsApp table enquiry UI',
        ],
        frontendTech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'JavaScript'],
        backendDatabase: [],
        backendNote: '',
        techStack: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Responsive UI'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop',
                caption: 'Dining Ambiance & Hero Layout',
            },
            {
                url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1000&auto=format&fit=crop',
                caption: 'Interactive Dish & Menu Section',
            },
            {
                url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop',
                caption: 'Mobile Table Enquiry & Location View',
            },
        ],
    },
    {
        slug: 'gym-website-concept',
        name: 'Gym Website Concept',
        category: 'frontend',
        projectType: 'Concept Project',
        scopeLabel: 'Frontend Concept',
        badge: 'Concept Project',
        audience: 'Client',
        year: '2025',
        role: 'Frontend Developer & UI Designer',
        shortDescription:
            'High-energy fitness website frontend with training program cards, coach sections, and membership plans.',
        overview:
            'A responsive frontend website concept tailored for gyms and fitness studios to highlight workout programs, certified trainers, and transparent membership plans with crisp motion.',
        problemObjective:
            'Fitness studio sites often overwhelm new visitors with cluttered layouts while hiding transparent plan pricing and trial booking options.',
        challenge:
            'Fitness studio sites often clutter visitors with slow pages instead of presenting plans and trial options clearly.',
        solution:
            'Developed a clean, high-contrast React frontend featuring plan comparison cards, coach spotlights, and one-tap trial pass prompts.',
        contributions: [
            'Built the full responsive React.js interface with modular program, trainer, and pricing sections',
            'Crafted interactive hover transitions and lightweight GSAP scroll reveals',
            'Designed clear membership tier cards and trial pass enquiry touchpoints',
        ],
        designApproach:
            'Combined bold athletic typography and dark-and-accent contrast with uncluttered comparison cards so visitors can evaluate programs and plans in seconds.',
        highlights: [
            'Clean membership plan comparison with clear pricing tiers',
            'Interactive workout program and trainer spotlight sections',
            'Fast-loading responsive layout built for mobile signups',
        ],
        frontendTech: ['React.js', 'Tailwind CSS', 'GSAP', 'JavaScript'],
        backendDatabase: [],
        backendNote: '',
        techStack: ['React.js', 'Tailwind CSS', 'GSAP', 'Responsive UI'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
                caption: 'Fitness Brand Hero & Trial CTA',
            },
            {
                url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop',
                caption: 'Strength & Conditioning Program Cards',
            },
            {
                url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop',
                caption: 'Membership Tiers & Trainer Section',
            },
        ],
    },

    // ==========================================
    // FULL-STACK PROJECTS
    // ==========================================
    {
        slug: 'smart-habit-tracker',
        name: 'Smart Habit Tracker',
        category: 'fullstack',
        projectType: 'Full-Stack Project',
        scopeLabel: 'Personal Full-Stack Build',
        badge: 'Full-Stack Project',
        audience: 'Recruiter',
        year: '2025',
        role: 'Full-Stack Developer (Solo Build)',
        shortDescription:
            'Full-stack productivity web app with REST APIs, MongoDB persistence, daily streaks, and progress tracking.',
        overview:
            'A full-stack habit tracking application built end-to-end to help users log daily routines, maintain accurate consistency streaks, and inspect weekly completion trends.',
        problemObjective:
            'Client-only habit checklists lose progress when storage resets; the objective was building a fast daily check-in interface backed by persistent REST APIs and streak logic.',
        challenge:
            'Habit trackers need fast daily check-ins paired with reliable backend persistence so user streaks stay accurate across sessions.',
        solution:
            'Connected a React.js frontend to Node.js and Express.js REST APIs with MongoDB storage for CRUD habit management and automated streak calculations.',
        contributions: [
            'Designed and built the responsive React.js + Tailwind CSS daily tracker and weekly stats view',
            'Implemented RESTful API routes in Node.js and Express.js for habit CRUD and check-in history',
            'Modeled MongoDB schemas and server-side streak calculation logic for reliable multi-session state',
        ],
        designApproach:
            'Prioritized frictionless one-tap daily check-ins, clear streak counters, and distraction-free cards so logging habits takes under five seconds.',
        highlights: [
            'Full CRUD REST APIs built with Node.js, Express.js, and MongoDB',
            'Automatic streak calculation and weekly completion tracking',
            'Responsive frontend dashboard for quick daily check-ins',
        ],
        frontendTech: ['React.js', 'Tailwind CSS', 'JavaScript'],
        backendDatabase: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
        backendNote: 'Express.js REST endpoints handle habit creation, daily check-in logs, streak computation, and MongoDB persistence.',
        techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1000&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1000&auto=format&fit=crop',
                caption: 'Daily Habit Logging & Streak Tracker',
            },
            {
                url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
                caption: 'Weekly Progress & Consistency Charts',
            },
            {
                url: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=1000&auto=format&fit=crop',
                caption: 'Routine Organization & Backend Sync',
            },
        ],
    },
    {
        slug: 'restaurant-booking-system-demo',
        name: 'Restaurant Booking System',
        category: 'fullstack',
        projectType: 'Full-Stack Project',
        scopeLabel: 'Full-Stack Demo',
        badge: 'Full-Stack Project',
        audience: 'Client & Recruiter',
        year: '2025',
        role: 'Full-Stack Developer (Solo Demo)',
        shortDescription:
            'Full-stack table reservation demo featuring time-slot checks, guest booking forms, and admin status management.',
        overview:
            'A full-stack restaurant reservation demo built to streamline table bookings for guests while giving restaurant staff an organized dashboard to confirm, seat, or update upcoming reservations.',
        problemObjective:
            'Manual phone and WhatsApp table bookings easily lead to double-booked slots and missed peak-hour requests; the goal was creating a structured booking flow with live admin control.',
        challenge:
            'Manual phone and message bookings often lead to double-booked tables and missed peak-hour requests.',
        solution:
            'Engineered a structured booking flow with date/time slot validation, guest count handling, and an admin reservation board backed by Node.js and database storage.',
        contributions: [
            'Built the guest table booking form with date, time-slot, and party size validation in React.js',
            'Developed backend API endpoints in Node.js and Express.js for reservation storage and status updates',
            'Created an admin reservation board to confirm, reschedule, or mark guest arrivals',
        ],
        designApproach:
            'Separated the clean 3-step guest booking interface from a high-clarity staff queue view so diners book smoothly while staff scan upcoming reservations effortlessly.',
        highlights: [
            'Interactive guest reservation form with date, time-slot, and party size checks',
            'Staff management view to confirm, seat, or update booking statuses',
            'Clean API and database structure ready for real hospitality workflows',
        ],
        frontendTech: ['React.js', 'Tailwind CSS', 'JavaScript'],
        backendDatabase: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
        backendNote: 'Node.js + Express REST APIs manage time-slot validation, reservation creation, and MongoDB booking status persistence.',
        techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1000&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1000&auto=format&fit=crop',
                caption: 'Guest Table Reservation & Slot Selector',
            },
            {
                url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop',
                caption: 'Dining Floor & Time-Slot Availability',
            },
            {
                url: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=1000&auto=format&fit=crop',
                caption: 'Staff Reservation Queue & Status Controls',
            },
        ],
    },
    {
        slug: 'business-management-dashboard-demo',
        name: 'Business Management Dashboard',
        category: 'fullstack',
        projectType: 'Full-Stack Project',
        scopeLabel: 'Full-Stack Demo',
        badge: 'Full-Stack Project',
        audience: 'Client & Recruiter',
        year: '2025',
        role: 'Full-Stack Developer (Solo Demo)',
        shortDescription:
            'Full-stack operations dashboard demo for tracking client orders, inventory records, and role-based workflows.',
        overview:
            'A full-stack business management dashboard demo created to help small teams track customer records, service orders, and daily operational activity inside one unified portal.',
        problemObjective:
            'Growing small businesses often track orders, clients, and inventory across disconnected spreadsheets; the objective was unifying operational records inside one searchable dashboard.',
        challenge:
            'Growing businesses often rely on scattered spreadsheets across sales, inventory, and client follow-ups.',
        solution:
            'Built a modular React dashboard connected to RESTful backend endpoints for searchable records, status updates, and clean operational summaries.',
        contributions: [
            'Designed and built searchable operational tables, KPI summary cards, and order forms in React.js',
            'Implemented REST API routes in Node.js and Express.js for orders, client records, and status updates',
            'Structured relational/document database schemas designed for clean business reporting',
        ],
        designApproach:
            'Used clean data-table density, clear status pills, and consistent sidebar navigation so operators can search records and update order states without clutter.',
        highlights: [
            'Centralized records view for orders, clients, and inventory items',
            'Filterable tables with instant status updates and form validation',
            'Structured backend API design with clean role-ready architecture',
        ],
        frontendTech: ['React.js', 'Tailwind CSS', 'JavaScript'],
        backendDatabase: ['Node.js', 'Express.js', 'REST APIs', 'MySQL / MongoDB'],
        backendNote: 'REST API layer handles searchable operational records, order status transitions, and structured database storage.',
        techStack: ['React.js', 'Node.js', 'Express.js', 'MySQL / MongoDB', 'Tailwind CSS'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
                caption: 'Operations Overview & Activity Summary',
            },
            {
                url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
                caption: 'Searchable Order & Client Management Tables',
            },
            {
                url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop',
                caption: 'Team Workflow & Record Controls',
            },
        ],
    },

    // ==========================================
    // UI/UX PROJECTS
    // ==========================================
    {
        slug: 'restaurant-ui-ux-case-study',
        name: 'Restaurant UI/UX Case Study',
        category: 'uiux',
        projectType: 'UI/UX Case Study',
        scopeLabel: 'UI/UX Research & Prototype',
        badge: 'UI/UX Case Study',
        audience: 'Client & Recruiter',
        year: '2025',
        role: 'UI/UX Designer (Solo Case Study)',
        shortDescription:
            'End-to-end UI/UX case study redesigning mobile menu discovery, visual hierarchy, and table booking flow.',
        overview:
            'A focused UI/UX case study analyzing why restaurant visitors abandon mobile websites and redesigning the complete journey from menu browsing to table reservation.',
        problemObjective:
            'Diners on smartphones face pinching/zooming on PDF menus, slow navigation, and hidden reservation forms; the objective was simplifying discovery to a clear 3-step booking flow.',
        challenge:
            'Diners on mobile struggle with tiny multi-column PDFs, slow navigation, and unclear booking steps.',
        solution:
            'Mapped a simplified 3-step diner journey in Figma featuring thumb-friendly dish categories, clear dietary tags, and a persistent reservation action.',
        contributions: [
            'Audited mobile diner friction points and mapped an end-to-end 3-step reservation user flow',
            'Created low-fidelity wireframes and high-fidelity Figma screens with mobile typography scales',
            'Built a reusable component library for dish cards, dietary tags, and sticky booking CTAs',
        ],
        designApproach:
            'Prioritized thumb-zone ergonomics on mobile viewports, high-contrast menu readability, and minimal form fields to convert browsing visitors into table bookings.',
        highlights: [
            'User flow mapping from landing screen to completed table request',
            'Wireframes and high-contrast mobile menu typography system',
            'Reusable UI components designed for instant developer handoff',
        ],
        frontendTech: ['Figma', 'Wireframing', 'User Flows', 'Design Systems', 'Prototyping'],
        backendDatabase: [],
        backendNote: '',
        techStack: ['Figma', 'Wireframing', 'User Flows', 'Design Systems'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop',
                caption: 'Visual Direction & Dish Card Hierarchy',
            },
            {
                url: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=1000&auto=format&fit=crop',
                caption: 'Figma Wireframes & User Journey Mapping',
            },
            {
                url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop',
                caption: 'Mobile Reservation Flow Prototype',
            },
        ],
    },
    {
        slug: 'gym-website-ui-ux',
        name: 'Gym Website UI/UX',
        category: 'uiux',
        projectType: 'UI/UX Case Study',
        scopeLabel: 'Concept Case Study',
        badge: 'UI/UX Case Study',
        audience: 'Client',
        year: '2025',
        role: 'UI/UX Designer (Solo Concept)',
        shortDescription:
            'Fitness interface concept built around clear membership comparison, class schedules, and trial conversion.',
        overview:
            'A UI/UX design case study for fitness studios focused on simplifying membership tier comparison, weekly timetable scanning, and introductory trial bookings.',
        problemObjective:
            'Prospective gym members get confused when membership fees, timings, and trainer details sit on separate buried pages; the objective was clear single-scroll decision clarity.',
        challenge:
            'Prospective gym members feel overwhelmed when pricing, timings, and trainer details are buried across multiple pages.',
        solution:
            'Structured clean comparison cards, scannable weekly class tabs, and clear typography that balances high-energy visuals with readable pricing.',
        contributions: [
            'Restructured membership pricing comparison cards for faster tier evaluation',
            'Designed mobile-friendly weekly workout timetable tabs and trainer showcase blocks',
            'Built interactive Figma prototype screens with consistent spacing tokens and contrast',
        ],
        designApproach:
            'Paired bold athletic headings with structured pricing grids and clean visual separation so first-time visitors immediately see program value and trial booking CTAs.',
        highlights: [
            'Comparison-first membership layout reducing decision friction',
            'Clean weekly timetable pattern designed for mobile screens',
            'Consistent dark-and-accent visual language across components',
        ],
        frontendTech: ['Figma', 'UI Systems', 'Prototyping', 'Responsive Design'],
        backendDatabase: [],
        backendNote: '',
        techStack: ['Figma', 'UI Systems', 'Prototyping', 'Responsive Design'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop',
                caption: 'Hero Visual Hierarchy & Trial CTA',
            },
            {
                url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop',
                caption: 'Membership Comparison & Trainer Cards',
            },
            {
                url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop',
                caption: 'Mobile Class Timetable Prototype',
            },
        ],
    },
    {
        slug: 'coaching-platform-ui-ux',
        name: 'Coaching Platform UI/UX',
        category: 'uiux',
        projectType: 'UI/UX Case Study',
        scopeLabel: 'Concept Case Study',
        badge: 'UI/UX Case Study',
        audience: 'Client',
        year: '2025',
        role: 'UI/UX Designer (Solo Concept)',
        shortDescription:
            'Clean education & coaching UI/UX concept organizing courses, batch schedules, and student demo booking.',
        overview:
            'A student-and-parent friendly UI/UX case study for coaching institutes and learning platforms to simplify course discovery, faculty evaluation, and demo class registration.',
        problemObjective:
            'Students and parents often struggle with dense text walls on coaching websites when comparing batches, schedules, and faculty; the goal was structured clarity.',
        challenge:
            'Parents and students often get lost in text-heavy coaching portals when comparing batches, syllabus details, and schedules.',
        solution:
            'Designed structured course cards, concise faculty credibility blocks, and a distraction-free demo booking flow built for clarity on mobile and desktop.',
        contributions: [
            'Organized course, syllabus, and batch schedule hierarchy into clean scannable cards',
            'Designed faculty credibility blocks and trust-building student enquiry screens',
            'Created interactive Figma flows covering mobile course browsing to demo class booking',
        ],
        designApproach:
            'Focused on calm, structured academic typography, clear batch cards, and a low-friction enquiry flow tailored for both parents and students.',
        highlights: [
            'Scannable course and batch cards built for quick parent & student comparison',
            'Clear faculty and curriculum layout establishing immediate trust',
            'Streamlined demo class and admission enquiry interface',
        ],
        frontendTech: ['Figma', 'Wireframing', 'Design Systems', 'Prototyping'],
        backendDatabase: [],
        backendNote: '',
        techStack: ['Figma', 'Wireframing', 'Design Systems', 'Prototyping'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop',
                caption: 'Course Discovery & Hero Information Hierarchy',
            },
            {
                url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop',
                caption: 'Batch Schedules & Faculty Spotlight Layouts',
            },
            {
                url: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1000&auto=format&fit=crop',
                caption: 'Demo Class Booking & Admission Enquiry Flow',
            },
        ],
    },
];

// Preserved previous showcase items (kept intact without deletion)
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
