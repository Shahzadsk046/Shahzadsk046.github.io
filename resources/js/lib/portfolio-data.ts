export type ProjectImage = {
    thumb: string;
    full: string;
    alt: string;
};

export type Accent = 'cyan' | 'violet' | 'pink' | 'lime';

export type Project = {
    id: string;
    index: string;
    name: string;
    category: string;
    year: string;
    summary: string;
    highlights: string[];
    stack: string[];
    metrics: { value: string; label: string }[];
    images: ProjectImage[];
    url: string;
    accent: Accent;
    icon: 'pos' | 'crm' | 'portal';
};

export type WebProject = {
    name: string;
    category: string;
    description: string;
    image: ProjectImage;
    url: string;
    tags: string[];
    accent: Accent;
};

export type MoreProject = {
    name: string;
    description: string;
    metrics: string[];
    stack: string[];
    icon: 'erp' | 'accounting' | 'cashflow';
    accent: Accent;
};

export type Experience = {
    role: string;
    company: string;
    period: string;
    current?: boolean;
    summary: string;
    bullets: string[];
    stack: string[];
};

export type Education = {
    degree: string;
    school: string;
    period: string;
};

const image = (name: string, alt: string): ProjectImage => ({
    thumb: `images/projects/thumbs/${name}.jpg`,
    full: `images/projects/full/${name}.jpg`,
    alt,
});

export const profile = {
    name: 'Shehzad Khan',
    firstName: 'Shehzad',
    lastName: 'Khan',
    role: 'Full Stack Developer',
    tagline:
        'I build enterprise-grade platforms — ERP, POS, CRM and tax-compliant digital invoicing — that run real businesses.',
    location: 'Karachi, Pakistan',
    email: 'Shahzad.sk046@gmail.com',
    phone: '+92 302 2907313',
    phoneHref: '+923022907313',
    whatsapp: '923022907313',
    resume: 'shehzad-khan-resume.pdf',
    availability: 'Available for select projects',
    currentCompany: 'Nature Tech (Pvt) Ltd.',
};

export const roles = [
    'Full Stack Developer',
    'ERP & POS Architect',
    'Multi-tenant SaaS Engineer',
    'Digital Invoicing Specialist',
];

export const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'stack', label: 'Stack' },
    { id: 'work', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
];

export const heroStats = [
    { value: 4, suffix: '+', label: 'Years experience' },
    { value: 30, suffix: '+', label: 'Products shipped' },
    { value: 1500, suffix: '+', label: 'API endpoints' },
    { value: 6, suffix: '', label: 'Tax authorities' },
];

export const techMarquee = [
    'Laravel',
    'React',
    'Next.js',
    'TypeScript',
    'Inertia.js',
    'Vue 3',
    'Node.js',
    'NestJS',
    'MySQL',
    'PostgreSQL',
    'Redis',
    'Docker',
    'Prisma',
    'Tailwind CSS',
    'WebSockets',
    'Reverb',
    'Sanctum',
    'Spatie',
    'WordPress',
    'React Native',
];

export const aboutParagraphs = [
    'I am a full stack developer with 4+ years of experience designing and shipping web and mobile applications across the Laravel, React, Next.js, Node and NestJS ecosystems.',
    'Today I own end-to-end delivery across seven enterprise products at Nature Tech — a multi-tenant POS and digital invoicing platform, a CRM with project management and an omnichannel inbox, a modular ERP portal, a NestJS ERP, accounting systems and a cashflow platform.',
    'My favourite problems sit where product, data and compliance meet: tenant isolation, ledger correctness, gapless invoicing, tax-authority integrations and interfaces that stay fast under real load.',
];

export const principles = [
    {
        title: 'Ship the whole system',
        description:
            'From schema and API design to the last interaction detail — I own features end to end, not just tickets.',
    },
    {
        title: 'Correctness first',
        description:
            'Balanced ledgers, idempotent submissions and feature tests. Money and tax data deserve paranoia.',
    },
    {
        title: 'Built to scale',
        description:
            'Multi-tenancy, queues, caching and clean boundaries so the product grows without a rewrite.',
    },
];

export const skillGroups = [
    {
        title: 'Frontend',
        icon: 'code',
        accent: 'cyan' as Accent,
        items: [
            'React 19',
            'Next.js 16',
            'TypeScript',
            'Inertia.js',
            'Vue 3',
            'Tailwind CSS',
            'Material UI',
            'React Native',
        ],
    },
    {
        title: 'Backend',
        icon: 'server',
        accent: 'violet' as Accent,
        items: [
            'Laravel 5 → 13',
            'PHP 8.3',
            'Node.js',
            'NestJS',
            'Express',
            'REST APIs',
            'Sanctum / Passport',
            'JWT',
        ],
    },
    {
        title: 'Data & Infrastructure',
        icon: 'database',
        accent: 'pink' as Accent,
        items: [
            'MySQL',
            'PostgreSQL',
            'MongoDB',
            'Prisma',
            'Redis',
            'Docker',
            'Queues & schedulers',
            'WebSockets / Reverb',
        ],
    },
    {
        title: 'Domain & Architecture',
        icon: 'layers',
        accent: 'lime' as Accent,
        items: [
            'Multi-tenancy',
            'RBAC / Spatie',
            'ERP & accounting',
            'POS & inventory',
            'Digital invoicing',
            'Payroll',
            'Manufacturing',
            'PWA & Web Push',
        ],
    },
];

export const featuredProjects: Project[] = [
    {
        id: 'new-digitex',
        index: '01',
        name: 'New Digitex',
        category: 'Multi-tenant POS & digital invoicing',
        year: '2026',
        summary:
            'A complete point-of-sale and invoicing SaaS with tenant → business → branch → machine isolation, offline-aware terminals and direct FBR / PRA e-invoicing.',
        highlights: [
            '399 API endpoints, 76 models, 127 migrations and 82 service-layer classes',
            'Register open/close, held orders, barcode & scale parsing, multi-payment checkout and receipt printing',
            'Queued FBR / PRA submissions with retries, idempotency, duplicate-posting protection and payload logs',
            'Event-driven accounting: automatic journals, reversals, trial balance and financial statements',
            'Restaurant KOT, Stripe / JazzCash / Easypaisa payment links and WhatsApp notifications',
        ],
        stack: [
            'Laravel 13',
            'Next.js 16',
            'React 19',
            'MySQL',
            'Redis',
            'Stancl Tenancy',
            'Sanctum',
            'Docker',
        ],
        metrics: [
            { value: '399', label: 'API endpoints' },
            { value: '127', label: 'Migrations' },
            { value: '36', label: 'Frontend modules' },
        ],
        images: [
            image('digitex-login', 'New Digitex sign-in screen'),
            image('digitex-users', 'New Digitex user management list'),
            image('digitex-products', 'New Digitex product catalogue'),
        ],
        url: 'https://digitex.naturetech.ltd/',
        accent: 'cyan',
        icon: 'pos',
    },
    {
        id: 'naturetech-crm',
        index: '02',
        name: 'NatureTech CRM',
        category: 'CRM · Project management · OmniChannel',
        year: '2025 — 2026',
        summary:
            'An all-in-one CRM with Jira-style project management, HRMS, geofenced attendance and a multi-channel inbox for WhatsApp, Facebook, Instagram and live chat.',
        highlights: [
            '154 controllers, ~166 tables, 12 roles and 183 permissions with branch-aware session scoping',
            'Kanban boards with WIP limits and swimlanes, sprints, JQL search, Gantt, burndown and velocity reports',
            'OmniChannel inbox, AI autoresponders, knowledge base and unanswered-question analytics',
            'Geofenced auto check-in with Haversine validation and browser notifications',
            'Real-time Luckysheet spreadsheets, five queues, ten scheduled jobs and an offline PWA',
        ],
        stack: [
            'Laravel 12',
            'Inertia.js',
            'Vue 3',
            'MySQL',
            'Redis',
            'Reverb',
            'Docker',
            'Spatie',
        ],
        metrics: [
            { value: '166', label: 'Database tables' },
            { value: '183', label: 'Permissions' },
            { value: '12', label: 'Roles' },
        ],
        images: [
            image('crm-dashboard', 'NatureTech CRM main dashboard'),
            image('crm-hr', 'NatureTech CRM HR dashboard'),
            image(
                'crm-kanban',
                'NatureTech CRM project management Kanban board',
            ),
        ],
        url: 'https://crm.naturetech.ltd/',
        accent: 'violet',
        icon: 'crm',
    },
    {
        id: 'digitex-portal',
        index: '03',
        name: 'Digitex Portal',
        category: 'Multi-business ERP & e-invoicing',
        year: '2024 — 2026',
        summary:
            'A modular multi-business POS / ERP portal with sixteen business modules and provider-based e-invoicing for FBR and five provincial tax authorities.',
        highlights: [
            '16 modules, 1,364 runtime routes, 1,177 Blade views, 504 migrations and 235 controller files',
            'FBR, PRA, SRB, KPRA, BRA and AJK integrations with per-business tokens and idempotent USIN submissions',
            'POS, accounting, inventory, CRM, HRM, projects, repair, manufacturing and asset management',
            'Queued draft-to-final conversion, recurring invoices, FBR retries and subscription billing',
            'Payment gateways including Stripe, PayPal, Razorpay, Paystack and Flutterwave',
        ],
        stack: [
            'Laravel 12',
            'nwidart Modules',
            'Passport',
            'MySQL',
            'Blade',
            'jQuery',
            'Bootstrap',
            'Queues',
        ],
        metrics: [
            { value: '16', label: 'Business modules' },
            { value: '1,364', label: 'Runtime routes' },
            { value: '504', label: 'Migrations' },
        ],
        images: [
            image('portal-dashboard', 'Digitex Portal dashboard'),
            image('portal-sales', 'Digitex Portal sale invoice list'),
            image('portal-pos', 'Digitex Portal POS sale screen'),
        ],
        url: 'https://portal.naturetech.ltd/',
        accent: 'pink',
        icon: 'portal',
    },
];

export const webProjects: WebProject[] = [
    {
        name: 'NatureTech',
        category: 'Corporate website',
        description:
            'The company website presenting seven enterprise products, digital invoicing and the engineering team behind them.',
        image: image('naturetech-site', 'NatureTech corporate website'),
        url: 'https://naturetech.ltd/',
        tags: ['Responsive', 'Corporate', 'Product showcase'],
        accent: 'cyan',
    },
    {
        name: 'Hamdam',
        category: 'Brand website',
        description:
            'A clean, content-led brand website built around storytelling, service clarity and fast mobile delivery.',
        image: image('hamdam-site', 'Hamdam brand website'),
        url: 'https://hamdam.net/',
        tags: ['Responsive', 'Brand', 'Content'],
        accent: 'violet',
    },
    {
        name: 'The Division',
        category: 'Agency website',
        description:
            'A bold agency site with a confident visual language, layered sections and a strong portfolio narrative.',
        image: image('division-site', 'The Division agency website'),
        url: 'https://thedivision.ltd/',
        tags: ['Responsive', 'Agency', 'Visual design'],
        accent: 'pink',
    },
];

export const moreProjects: MoreProject[] = [
    {
        name: 'NatureTech ERP',
        description:
            'A multi-tenant NestJS ERP re-platform: per-tenant databases, accounting, procurement, inventory, manufacturing, payroll and CRM.',
        metrics: [
            '204 Prisma models · 1,360 endpoints',
            '689 permission definitions',
            '23 modules · 166 controllers',
        ],
        stack: [
            'NestJS 11',
            'Prisma 6',
            'PostgreSQL',
            'Next.js 16',
            'Socket.IO',
        ],
        icon: 'erp',
        accent: 'violet',
    },
    {
        name: 'Tele ERP & Access Accounting',
        description:
            'One accounting system with two switchable experiences: a modern dashboard and a legacy MS Access-style desktop UI with hotkeys.',
        metrics: [
            '115 models · 373 Blade views',
            '60 Access-style reports',
            'FBR digital invoices · MRP',
        ],
        stack: ['Laravel 9', 'Blade', 'Bootstrap 5', 'MySQL', 'PhpSpreadsheet'],
        icon: 'accounting',
        accent: 'cyan',
    },
    {
        name: 'NatureTech Cashflow',
        description:
            'A multi-tenant cash-flow and financial operations platform: banking, reconciliation, letters of credit and receivables.',
        metrics: [
            '214 endpoints · 87 frontend routes',
            '12 bank-statement formats',
            '9 report types · LC exposure',
        ],
        stack: ['Laravel 13', 'Next.js 16', 'TypeScript', 'MySQL', 'DomPDF'],
        icon: 'cashflow',
        accent: 'pink',
    },
];

export const experiences: Experience[] = [
    {
        role: 'Software Developer',
        company: 'Nature Tech (Pvt) Ltd.',
        period: 'Feb 2026 — Present',
        current: true,
        summary:
            'Owning end-to-end delivery across seven enterprise products, from architecture and API design to deployment.',
        bullets: [
            'Architected multi-tenant SaaS platforms with tenant / branch isolation, granular permissions, module gating and subscription provisioning.',
            'Implemented tax-compliant digital invoicing for FBR, PRA, SRB, KPRA, BRA and AJK with queued retries and idempotency.',
            'Built event-driven accounting and ledger posting, inventory, manufacturing and payroll workflows across ERP and POS.',
            'Shipped real-time features with WebSockets and queues, PWAs, bulk Excel pipelines and payment / SMS / WhatsApp integrations.',
        ],
        stack: [
            'Laravel 13',
            'Next.js 16',
            'NestJS',
            'MySQL',
            'Redis',
            'Docker',
        ],
    },
    {
        role: 'Full Stack Developer',
        company: 'Four Secure',
        period: 'Jun 2025 — Jan 2026',
        summary:
            'Built a multi-tenant cybersecurity platform with alert automation, GRC, e-learning and incident workflows.',
        bullets: [
            'Developed the platform with Laravel 11, React 18, Inertia.js and stancl/tenancy.',
            'Integrated the Vuexy React admin template for a modern, optimized SaaS experience.',
            'Delivered risk analysis, incident management and compliance workflows end to end.',
        ],
        stack: ['Laravel 11', 'React 18', 'Inertia.js', 'stancl/tenancy'],
    },
    {
        role: 'Full Stack Developer',
        company: 'HMCS Corporation',
        period: 'Feb 2024 — Dec 2024',
        summary:
            'Delivered 30+ web and mobile applications and led cross-functional delivery.',
        bullets: [
            'Shipped applications with WordPress, Laravel, Next.js, React and React Native.',
            'Led requirement definition and ensured responsive, user-friendly interfaces.',
            'Provided technical leadership, mentored developers and owned production deployments.',
        ],
        stack: ['Laravel', 'Next.js', 'React Native', 'WordPress'],
    },
    {
        role: 'PHP Developer',
        company: '4 Ace Technologies',
        period: 'Mar 2022 — Jan 2024',
        summary:
            'Built Laravel and React applications, APIs and secure authentication systems.',
        bullets: [
            'Developed web applications with PHP Laravel, MySQL, React.js, Next.js and WordPress.',
            'Created RESTful APIs, integrated third-party services and implemented secure authentication.',
            'Wrote unit and integration tests, deployed to production and optimized database performance.',
        ],
        stack: ['Laravel', 'MySQL', 'React.js', 'REST APIs'],
    },
];

export const education: Education[] = [
    {
        degree: 'BS Computer Science',
        school: 'Sindh Madressatul Islam University, Karachi',
        period: '2019 — 2023',
    },
    {
        degree: 'D.A.E in Computer Information Technology',
        school: 'Y.M.C.A Polytechnic Institute, Karachi',
        period: '2015 — 2018',
    },
    {
        degree: 'Matriculation in Science',
        school: 'Indus Valley Secondary School, Karachi',
        period: '2013 — 2015',
    },
];

export const taxAuthorities = ['FBR', 'PRA', 'SRB', 'KPRA', 'BRA', 'AJK'];
