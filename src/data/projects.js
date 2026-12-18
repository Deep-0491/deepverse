export const PROJECT_FILTERS = [
    { id: 'all', label: 'All Projects' },
    { id: 'studio', label: 'Studio Projects' },
    { id: 'developer', label: 'Developer Projects' },
];

export const projectsData = [
    // ==========================================
    // STUDIO PROJECTS (Client-Focused Work)
    // ==========================================
    {
        slug: 'pulse-studio',
        name: 'Pulse Studio',
        category: 'studio',
        badge: 'Concept Project',
        audience: 'Client',
        year: '2025',
        role: 'Web Design & Frontend',
        shortDescription:
            'A motion-led creative studio website concept showcasing artists, projects, and visual culture.',
        overview:
            'A design and frontend concept built for an independent creative production studio. The layout pairs editorial typography with fluid scroll choreography to put visual work front and center.',
        challenge:
            'Creative agencies often struggle to stand out when their websites rely on generic templates that hide the personality of their work.',
        solution:
            'Crafted an expressive dark-and-light contrast layout with full-bleed media frames, smooth hover interactions, and uncluttered navigation tailored for brand storytelling.',
        highlights: [
            'Editorial showcase layout prioritizing large-format project visuals',
            'Smooth interactive hover states and fluid page transitions',
            'Clean responsive structure adaptable for studios and creative teams',
        ],
        techStack: ['React.js', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1600&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1600&auto=format&fit=crop',
                caption: 'Studio Showcase Hero & Visual Direction',
            },
            {
                url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1600&auto=format&fit=crop',
                caption: 'Artist & Culture Feature Cards',
            },
            {
                url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop',
                caption: 'Immersive Event & Media Presentation',
            },
        ],
    },
    {
        slug: 'restaurant-website-concept',
        name: 'Restaurant Website',
        category: 'studio',
        badge: 'Concept Project',
        audience: 'Client',
        year: '2025',
        role: 'Web Design & Frontend',
        shortDescription:
            'Warm editorial dining website concept with curated menu sections, ambiance gallery, and table booking.',
        overview:
            'A conversion-oriented restaurant website concept designed to translate a dining room’s atmosphere online while making menu browsing and table reservations effortless on mobile.',
        challenge:
            'Local restaurants lose potential diners when their sites rely on unreadable PDF menus or bury reservation buttons.',
        solution:
            'Designed a structured digital menu experience with dish highlights, chef story sections, location details, and one-click reservation prompts built for instant mobile usability.',
        highlights: [
            'Scannable interactive menu categories replacing static PDF downloads',
            'Prominent table booking and WhatsApp/call inquiry flow',
            'Atmosphere-first photography layout tailored for hospitality brands',
        ],
        techStack: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Responsive UI'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop',
                caption: 'Dining Ambiance & Hero Reservation Flow',
            },
            {
                url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop',
                caption: 'Curated Signature Menu Showcase',
            },
            {
                url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1600&auto=format&fit=crop',
                caption: 'Mobile Table Booking & Location Experience',
            },
        ],
    },
    {
        slug: 'gym-website-concept',
        name: 'Gym Website',
        category: 'studio',
        badge: 'Concept Project',
        audience: 'Client',
        year: '2025',
        role: 'Web Design & Frontend',
        shortDescription:
            'High-energy fitness studio website concept featuring class schedules, trainers, and membership plans.',
        overview:
            'A bold, performance-focused fitness brand website concept built to help gyms and training studios turn local visitors into trial members.',
        challenge:
            'Fitness websites often overwhelm visitors with cluttered pages instead of clearly presenting programs, pricing, and a friction-free free-trial CTA.',
        solution:
            'Created a high-contrast layout highlighting training programs, coach profiles, transparent membership tiers, and direct trial pass booking.',
        highlights: [
            'Clear membership tier comparison built for quick visitor decisions',
            'Program and trainer spotlight cards establishing immediate credibility',
            'Direct trial pass signup and WhatsApp inquiry integration',
        ],
        techStack: ['React.js', 'Tailwind CSS', 'GSAP', 'Responsive UI'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1600&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1600&auto=format&fit=crop',
                caption: 'Bold Fitness Brand Hero & Trial CTA',
            },
            {
                url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop',
                caption: 'Strength & Conditioning Program Cards',
            },
            {
                url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1600&auto=format&fit=crop',
                caption: 'Personal Coaching & Membership Plans',
            },
        ],
    },
    {
        slug: 'business-landing-page',
        name: 'Business Landing Page',
        category: 'studio',
        badge: 'Concept Project',
        audience: 'Client',
        year: '2025',
        role: 'Web Design & Frontend',
        shortDescription:
            'Clean, trust-focused corporate landing page built for small businesses and startups to capture leads.',
        overview:
            'A modern business landing page concept engineered around clarity, trust signals, and straightforward inquiry flows for growing companies and service brands.',
        challenge:
            'Small businesses and startups need an online presence that immediately communicates value, looks credible on every screen, and drives direct inquiries.',
        solution:
            'Structured a clear layout featuring a sharp value proposition, service breakdown, process transparency, FAQ clarity, and a fast direct-contact section.',
        highlights: [
            'Clear visual hierarchy guiding visitors from problem to inquiry CTA',
            'Trust-first sections for services and process transparency',
            'Lightweight, fast-loading responsive layout optimized for mobile leads',
        ],
        techStack: ['React.js', 'Tailwind CSS', 'Framer Motion', 'SEO Structure'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop',
                caption: 'Modern Corporate Hero & Value Proposition',
            },
            {
                url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop',
                caption: 'Service Breakdown & Clear Presentation',
            },
            {
                url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop',
                caption: 'Client Trust Signals & Lead Capture Flow',
            },
        ],
    },

    // ==========================================
    // DEVELOPER PROJECTS (Technical Builds)
    // ==========================================
    {
        slug: 'smart-habit-tracker',
        name: 'Smart Habit Tracker',
        category: 'developer',
        badge: 'Personal Project',
        audience: 'Recruiter',
        year: '2025',
        role: 'Full Stack Developer',
        shortDescription:
            'Full-stack productivity app with daily streak tracking, completion analytics, and persistent user state.',
        overview:
            'A clean, distraction-free habit tracking application built to help users establish daily routines, monitor consistency streaks, and visualize weekly progress trends through intuitive interactive cards.',
        challenge:
            'Most habit apps feel cluttered and slow down quick daily check-ins, causing users to abandon tracking after the first week.',
        solution:
            'Built a fast React frontend paired with RESTful Node.js/Express endpoints and MongoDB persistence for one-tap habit logging, automated streak calculations, and responsive progress summaries.',
        highlights: [
            'One-tap daily check-ins with automatic streak and completion-rate tracking',
            'Clean dashboard views grouped by daily routines',
            'Persistent backend storage with responsive mobile and desktop layouts',
        ],
        techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1600&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1600&auto=format&fit=crop',
                caption: 'Daily Routine & Streak Management Interface',
            },
            {
                url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop',
                caption: 'Weekly Consistency & Progress Analytics',
            },
            {
                url: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=1600&auto=format&fit=crop',
                caption: 'Minimal Goal Planning & Habit Checklists',
            },
        ],
    },
    {
        slug: 'apsit-devops-club',
        name: 'APSIT DevOps Club Website',
        category: 'developer',
        badge: 'Team Contribution',
        audience: 'Recruiter',
        year: '2025',
        role: 'Web Developer',
        shortDescription:
            'Official club platform with responsive UI, reusable components, and real-time Firebase registrations.',
        overview:
            'Developed the official APSIT DevOps Club website using React.js and Firebase, implementing responsive UI, reusable components, and real-time data integration for 60+ hackathon registrations.',
        challenge:
            'The club needed a fast, mobile-friendly web portal that could present event schedules, club initiatives, and handle real-time hackathon signups smoothly.',
        solution:
            'Engineered a component-driven React.js frontend backed by Firebase for live registration persistence, clean event sections, and responsive campus-wide access.',
        highlights: [
            'Real-time Firebase integration supporting 60+ hackathon registrations',
            'Modular, reusable React UI components for events and club updates',
            'Responsive layout built for smooth mobile and desktop access',
        ],
        techStack: ['React.js', 'Firebase', 'Tailwind CSS', 'JavaScript'],
        liveUrl: 'https://devopsclub.apsit.edu.in/',
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop',
                caption: 'Core Web Platform & Event Architecture',
            },
            {
                url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1600&auto=format&fit=crop',
                caption: 'Hackathon Registration Flow & Community Hub',
            },
            {
                url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1600&auto=format&fit=crop',
                caption: 'Responsive Engineering & Component System',
            },
        ],
    },
    {
        slug: 'codearmour-ai',
        name: 'CodeArmour AI',
        category: 'developer',
        badge: 'Team Project',
        audience: 'Recruiter',
        year: '2026',
        role: 'Full Stack Developer',
        shortDescription:
            'Source code vulnerability detection platform flagging SQLi, XSS, and Buffer Overflow patterns.',
        overview:
            'Developed an AI-powered vulnerability detection platform using CodeBERT, React.js, FastAPI, Firebase, and Docker for automated source code analysis and detection of SQLi, XSS, and Buffer Overflow vulnerabilities.',
        challenge:
            'Manual code security reviews are time-consuming and can miss patterns such as SQL Injection, Cross-Site Scripting (XSS), and Buffer Overflows during rapid development.',
        solution:
            'Integrated a containerized FastAPI service with CodeBERT, MLflow tracking, Firebase storage, and a React.js scan dashboard so developers can inspect structured vulnerability reports cleanly.',
        highlights: [
            'Automated detection for SQLi, XSS, and Buffer Overflow vulnerability patterns',
            'Containerized FastAPI backend with Docker and MLflow pipeline tracking',
            'Interactive React.js scan dashboard backed by Firebase and Vercel hosting',
        ],
        techStack: ['React.js', 'FastAPI', 'CodeBERT', 'Docker', 'Firebase', 'MLflow'],
        liveUrl: 'https://code-armour-ai.vercel.app/',
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1600&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1600&auto=format&fit=crop',
                caption: 'Vulnerability Detection & Security Analysis Engine',
            },
            {
                url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop',
                caption: 'Automated Source Code Inspection Pipeline',
            },
            {
                url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1600&auto=format&fit=crop',
                caption: 'Risk Classification & Developer Report View',
            },
        ],
    },
    {
        slug: 'travel-plans',
        name: 'Travel-Plans',
        category: 'developer',
        badge: 'Personal Project',
        audience: 'Recruiter',
        year: '2025',
        role: 'Frontend & Full Stack Developer',
        shortDescription:
            'Interactive trip planner for organizing destinations, day-by-day itineraries, and travel checklists.',
        overview:
            'A responsive travel planning web application engineered to simplify multi-day trip organization, destination discovery, and itinerary scheduling in one structured workspace.',
        challenge:
            'Travelers frequently juggle scattered notes, maps, and expense lists when planning group or solo trips.',
        solution:
            'Created an intuitive React.js application with clean day-wise itinerary cards, destination filtering, and structured trip summaries designed for effortless planning across devices.',
        highlights: [
            'Day-by-day itinerary builder with clear stop ordering and activity notes',
            'Destination discovery cards with curated highlights and travel summaries',
            'Responsive UI engineered for quick edits on desktop and mobile',
        ],
        techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Firebase'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1600&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1600&auto=format&fit=crop',
                caption: 'Destination Discovery & Route Planning',
            },
            {
                url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1600&auto=format&fit=crop',
                caption: 'Day-by-Day Itinerary Organization',
            },
            {
                url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop',
                caption: 'Curated Trip Highlights & Saved Spots',
            },
        ],
    },
    {
        slug: 'resqmesh-ai',
        name: 'ResQMesh-AI',
        category: 'developer',
        badge: 'Team Contribution',
        audience: 'Recruiter',
        year: '2026',
        role: 'Web & Systems Developer',
        shortDescription:
            'Resilient emergency coordination and mesh communication dashboard for rapid response workflows.',
        overview:
            'ResQMesh-AI is a collaborative disaster-response and resilient mesh coordination project built to keep critical alerts, incident statuses, and responder communication organized when traditional networks are strained.',
        challenge:
            'During emergencies or connectivity disruptions, responders struggle with fragmented status updates and unclear resource routing.',
        solution:
            'Built a clean real-time coordination interface displaying incident priorities, node/responder availability, and structured alert routing for fast decision-making.',
        highlights: [
            'Structured incident and alert feed built for high-clarity triage',
            'Mesh node & responder coordination view with status indicators',
            'Clean, responsive dashboard architecture built for rapid field access',
        ],
        techStack: ['React.js', 'JavaScript', 'Node.js', 'Tailwind CSS', 'REST APIs'],
        liveUrl: null,
        githubUrl: 'https://github.com/Deep-0491',
        imgUrl:
            'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop',
        gallery: [
            {
                url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop',
                caption: 'Mesh Network & Emergency Coordination Overview',
            },
            {
                url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
                caption: 'Node Status & Incident Priority Routing',
            },
            {
                url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop',
                caption: 'Responder Communication & Triage Interface',
            },
        ],
    },
];

// Preserved legacy showcase items (kept intact without deletion)
export const legacyProjects = [
    {
        slug: 'myworker-ai',
        name: 'MyWorker AI',
        description: 'AI platform simplifying hiring, management, and workforce scaling.',
        imgUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop',
    },
    {
        slug: 'loftloom',
        name: 'Loftloom',
        description: 'Seamless real estate platform for effortless property discovery.',
        imgUrl: 'https://images.unsplash.com/photo-1628744448840-77983ea1caeb?q=80&w=2000&auto=format&fit=crop',
    },
];
