/* ==========================================================================
       2. SEEDED DATA (P0 - P4)
       ========================================================================== */
    const STORAGE_KEY = 'devspace_prototype_v2';

    const SEED_DISCIPLINES = [
      { id: 'Frontend', name: 'Frontend', desc: 'Accessible interfaces, design systems, state architecture, and high-FPS web applications.' },
      { id: 'Backend', name: 'Backend', desc: 'Distributed APIs, relational/columnar databases, event pipelines, and server infrastructure.' },
      { id: 'Fullstack', name: 'Fullstack', desc: 'End-to-end product engineering bridging database modeling, APIs, and responsive UI.' },
      { id: 'Mobile', name: 'Mobile', desc: 'Native iOS/Android and cross-platform apps engineered for offline-first reliability.' },
      { id: 'UI/UX', name: 'UI/UX', desc: 'User research, wireframing, interactive prototyping, and tokenized visual systems.' },
      { id: 'AI/ML', name: 'AI/ML', desc: 'Applied machine learning, grounded RAG pipelines, evaluation harnesses, and inference APIs.' },
      { id: 'Cybersecurity', name: 'Cybersecurity', desc: 'Threat modeling, AppSec audits, OAuth2/OIDC hardening, and zero-trust architecture.' },
      { id: 'DevOps & Cloud', name: 'DevOps & Cloud', desc: 'CI/CD pipelines, Kubernetes orchestration, Infrastructure-as-Code, and observability.' }
    ];

    const SEED_DEVELOPERS = [
      {
        id: 'dev-1', handle: 'nadia', name: 'Nadia Pramudita', title: 'Principal Frontend Architect',
        specialization: 'Frontend', disciplineFilter: 'Frontend',
        bio: 'Building resilient design systems, accessible web interfaces, and zero-runtime CSS architectures for engineering teams.',
        experience: '8 years in frontend architecture & design systems',
        skills: ['TypeScript', 'React', 'CSS Architecture', 'Web Accessibility', 'GraphQL', 'JavaScript ES6+'],
        languages: ['TypeScript', 'JavaScript', 'HTML/CSS'],
        availability: 'Available', activeDaysAgo: 0, color: '#7C8CFF',
        github: 'https://github.com/nadiapramudita-demo', portfolio: 'https://nadiapramudita.dev',
        role: 'approved_member',
        visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Public', portfolio: 'Public' },
        services: [
          { id: 'srv-1', title: 'Design System & Component Architecture', desc: 'Tokenized UI library, WCAG AA accessibility compliance, and developer docs.', priceRange: '$2,400 – $4,800', delivery: '2–3 weeks', published: true },
          { id: 'srv-2', title: 'Frontend Performance & Core Web Vitals Audit', desc: 'Bundle reduction, rendering optimization, and runtime profiling.', priceRange: '$1,200 – $2,000', delivery: '1 week', published: true }
        ]
      },
      {
        id: 'dev-2', handle: 'raka', name: 'Raka Mahendra', title: 'Staff Backend & Distributed Systems Engineer',
        specialization: 'Backend', disciplineFilter: 'Backend',
        bio: 'Designing high-throughput Go and PostgreSQL services, event-driven workers, and multi-tenant API gateways.',
        experience: '9 years in backend infrastructure & fintech APIs',
        skills: ['Go', 'PostgreSQL', 'Redis', 'Kafka', 'gRPC', 'Docker'],
        languages: ['Go', 'SQL', 'Python'],
        availability: 'Available', activeDaysAgo: 1, color: '#43B581',
        github: 'https://github.com/rakamahendra-demo', portfolio: 'https://rakamahendra.io',
        role: 'project_lead',
        visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Public', portfolio: 'Public' },
        services: [
          { id: 'srv-3', title: 'High-Throughput REST / gRPC API Engineering', desc: 'Production backend architecture with automated integration testing and OpenAPI specs.', priceRange: '$3,000 – $6,500', delivery: '3–4 weeks', published: true }
        ]
      },
      {
        id: 'dev-3', handle: 'claire', name: 'Claire Lindqvist', title: 'Fullstack Product Engineer',
        specialization: 'Fullstack', disciplineFilter: 'Fullstack',
        bio: 'Taking early-stage B2B products from database schema design to polished customer-facing web applications.',
        experience: '6 years across startups and developer tooling',
        skills: ['Node.js', 'TypeScript', 'PostgreSQL', 'React', 'Prisma', 'Stripe API'],
        languages: ['TypeScript', 'JavaScript', 'SQL'],
        availability: 'Limited', activeDaysAgo: 0, color: '#E7B65C',
        github: 'https://github.com/clairelindqvist-demo', portfolio: 'https://claire.codes',
        role: 'approved_member',
        visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Public', portfolio: 'Public' },
        services: [
          { id: 'srv-4', title: 'MVP Fullstack Web Application Build', desc: 'End-to-end SaaS MVP including auth, billing workflows, and admin dashboard.', priceRange: '$4,500 – $9,000', delivery: '4–6 weeks', published: true }
        ]
      },
      {
        id: 'dev-4', handle: 'tariq', name: 'Tariq Al-Mansoor', title: 'Senior Mobile Systems Developer',
        specialization: 'Mobile', disciplineFilter: 'Mobile',
        bio: 'Crafting offline-first iOS and Android applications with smooth 60fps gestures and local SQLite sync engines.',
        experience: '7 years in native and cross-platform mobile',
        skills: ['Swift', 'Kotlin', 'React Native', 'SQLite', 'BLE', 'Push Infrastructure'],
        languages: ['Swift', 'Kotlin', 'TypeScript'],
        availability: 'Available', activeDaysAgo: 2, color: '#7C8CFF',
        github: 'https://github.com/tariqmobile-demo', portfolio: 'https://tariqapps.dev',
        role: 'approved_member',
        visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Public', portfolio: 'Public' },
        services: [
          { id: 'srv-5', title: 'Cross-Platform iOS & Android App Development', desc: 'Store-ready mobile application with offline delta synchronization.', priceRange: '$4,000 – $8,500', delivery: '4–6 weeks', published: true }
        ]
      },
      {
        id: 'dev-5', handle: 'sylvie', name: 'Sylvie Kurniadi', title: 'Lead Product & UI/UX Designer',
        specialization: 'UI/UX', disciplineFilter: 'UI/UX',
        bio: 'Translating complex technical workflows into calm, intuitive interfaces backed by structured design tokens.',
        experience: '7 years in SaaS product design & UX research',
        skills: ['Figma', 'Design Tokens', 'User Research', 'Prototyping', 'Information Architecture', 'Accessibility'],
        languages: ['HTML/CSS', 'SVG'],
        availability: 'Available', activeDaysAgo: 1, color: '#E46F75',
        github: 'https://github.com/sylviek-demo', portfolio: 'https://sylviekurniadi.design',
        role: 'approved_member',
        visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Community Only', portfolio: 'Public' },
        services: [
          { id: 'srv-6', title: 'End-to-End SaaS Product UI/UX Redesign', desc: 'UX audit, user flows, clickable prototypes, and developer handoff specs.', priceRange: '$2,200 – $4,500', delivery: '2–3 weeks', published: true }
        ]
      },
      {
        id: 'dev-6', handle: 'kenji', name: 'Kenji Takahashi', title: 'Applied AI & ML Systems Engineer',
        specialization: 'AI/ML', disciplineFilter: 'AI Engineer',
        bio: 'Building retrieval-augmented generation pipelines, semantic search engines, and deterministic evaluation harnesses.',
        experience: '5 years in NLP, vector retrieval, and ML ops',
        skills: ['Python', 'PyTorch', 'RAG Pipelines', 'pgvector', 'FastAPI', 'Model Evaluation'],
        languages: ['Python', 'SQL', 'C++'],
        availability: 'Limited', activeDaysAgo: 3, color: '#43B581',
        github: 'https://github.com/kenjitakahashi-demo', portfolio: 'https://kenji-ml.dev',
        role: 'approved_member',
        visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Public', portfolio: 'Public' },
        services: [
          { id: 'srv-7', title: 'Enterprise Knowledge Search & RAG Integration', desc: 'Private document indexing, citation-backed retrieval, and accuracy benchmarks.', priceRange: '$3,500 – $7,000', delivery: '3–4 weeks', published: true }
        ]
      },
      {
        id: 'dev-7', handle: 'elena', name: 'Elena Voronina', title: 'Application Security & Cryptography Specialist',
        specialization: 'Cybersecurity', disciplineFilter: 'Cybersecurity',
        bio: 'Hardening web APIs, OAuth2/OIDC flows, and cloud infrastructure against modern threat vectors.',
        experience: '8 years in offensive & defensive AppSec',
        skills: ['Threat Modeling', 'OAuth2 / OIDC', 'Penetration Testing', 'Rust', 'Zero Trust', 'OWASP ASVS'],
        languages: ['Rust', 'Python', 'Go'],
        availability: 'Available', activeDaysAgo: 2, color: '#E46F75',
        github: 'https://github.com/elenasec-demo', portfolio: 'https://voronina.sec',
        role: 'approved_member',
        visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Public', portfolio: 'Public' },
        services: [
          { id: 'srv-8', title: 'Web Application & API Security Assessment', desc: 'Comprehensive code + runtime security audit with actionable remediation report.', priceRange: '$2,800 – $5,200', delivery: '1–2 weeks', published: true }
        ]
      },
      {
        id: 'dev-8', handle: 'dimas', name: 'Dimas Prakoso', title: 'Principal DevOps & Cloud Platform Engineer',
        specialization: 'DevOps & Cloud', disciplineFilter: 'DevOps',
        bio: 'Automating multi-region Kubernetes clusters, Terraform modules, and OpenTelemetry observability stacks.',
        experience: '9 years in SRE and cloud platform engineering',
        skills: ['Kubernetes', 'Terraform', 'AWS', 'GitHub Actions', 'OpenTelemetry', 'Linux'],
        languages: ['HCL', 'Bash', 'Go', 'Python'],
        availability: 'Available', activeDaysAgo: 0, color: '#E7B65C',
        github: 'https://github.com/dimascloud-demo', portfolio: 'https://dimasprakoso.cloud',
        role: 'approved_member',
        visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Public', portfolio: 'Public' },
        services: [
          { id: 'srv-9', title: 'Cloud Infrastructure & CI/CD Modernization', desc: 'IaC setup, zero-downtime deployments, and automated cost & uptime alerts.', priceRange: '$2,500 – $5,500', delivery: '2–3 weeks', published: true }
        ]
      },
      {
        id: 'dev-9', handle: 'mateo', name: 'Mateo Silva', title: 'Frontend & Data Visualization Engineer',
        specialization: 'Frontend', disciplineFilter: 'Frontend',
        bio: 'Interactive telemetry dashboards, SVG/Canvas rendering engines, and real-time WebSocket interfaces.',
        experience: '5 years in analytical interfaces & developer tools',
        skills: ['JavaScript ES6+', 'SVG / Canvas', 'WebSockets', 'D3', 'Performance'],
        languages: ['JavaScript', 'TypeScript', 'HTML/CSS'],
        availability: 'Available', activeDaysAgo: 4, color: '#7C8CFF',
        github: 'https://github.com/mateosilva-demo', portfolio: 'https://mateosilva.dev',
        role: 'approved_member',
        visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Public', portfolio: 'Public' },
        services: [
          { id: 'srv-10', title: 'Custom Analytics & Telemetry Dashboard UI', desc: 'Real-time charting, responsive tables, and clean dark themes.', priceRange: '$2,000 – $4,000', delivery: '2 weeks', published: true }
        ]
      },
      {
        id: 'dev-10', handle: 'amara', name: 'Amara Okafor', title: 'Backend & Commerce Systems Architect',
        specialization: 'Backend', disciplineFilter: 'Backend',
        bio: 'Specializing in headless commerce engines, inventory ledger consistency, and webhook orchestration.',
        experience: '6 years in e-commerce & payment platforms',
        skills: ['Node.js', 'PostgreSQL', 'Redis', 'Stripe API', 'Event Sourcing', 'REST APIs'],
        languages: ['TypeScript', 'SQL', 'Python'],
        availability: 'Booked', activeDaysAgo: 5, color: '#43B581',
        github: 'https://github.com/amaraokafor-demo', portfolio: 'https://amaraokafor.dev',
        role: 'approved_member',
        visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Public', portfolio: 'Private' },
        services: [
          { id: 'srv-11', title: 'Headless Commerce Backend & Checkout Engine', desc: 'Idempotent order processing, multi-currency pricing, and ERP webhooks.', priceRange: '$3,800 – $7,200', delivery: '3–4 weeks', published: false }
        ]
      },
      {
        id: 'dev-11', handle: 'lukas', name: 'Lukas Novak', title: 'Fullstack & Open Source Maintainer',
        specialization: 'Fullstack', disciplineFilter: 'Fullstack',
        bio: 'Maintaining open-source CLI utilities, documentation engines, and lightweight collaborative web apps.',
        experience: '7 years in developer experience & fullstack web',
        skills: ['Rust', 'TypeScript', 'SQLite', 'CLI Tooling', 'WebAssembly'],
        languages: ['Rust', 'TypeScript', 'C'],
        availability: 'Available', activeDaysAgo: 1, color: '#7C8CFF',
        github: 'https://github.com/lukasnovak-demo', portfolio: 'https://lukasnovak.org',
        role: 'approved_member',
        visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Public', portfolio: 'Public' },
        services: [
          { id: 'srv-12', title: 'Developer Portal & Documentation Platform', desc: 'Fast searchable docs, interactive API playground, and custom theme.', priceRange: '$1,800 – $3,600', delivery: '2 weeks', published: true }
        ]
      },
      {
        id: 'dev-12', handle: 'hana', name: 'Hana Watanabe', title: 'Mobile & Cross-Platform UI Engineer',
        specialization: 'Mobile', disciplineFilter: 'Mobile',
        bio: 'Designing fluid mobile commerce and field-operations apps with biometric auth and offline queues.',
        experience: '5 years in Flutter & native iOS development',
        skills: ['Flutter', 'Dart', 'SwiftUI', 'GraphQL', 'CI/CD Mobile'],
        languages: ['Dart', 'Swift', 'TypeScript'],
        availability: 'Available', activeDaysAgo: 3, color: '#E7B65C',
        github: 'https://github.com/hanawatanabe-demo', portfolio: 'https://hanamobile.dev',
        role: 'pending_member',
        visibility: { profile: 'Public', skills: 'Public', projects: 'Public', collaborations: 'Public', github: 'Public', portfolio: 'Public' },
        services: [
          { id: 'srv-13', title: 'Flutter Mobile App MVP & Store Deployment', desc: 'Single codebase iOS/Android app with clean architecture and push alerts.', priceRange: '$3,200 – $6,000', delivery: '3–5 weeks', published: true }
        ]
      }
    ];

    const SEED_PROJECTS = [
      {
        id: 'proj-1', title: 'Kestrel Telemetry Cloud', category: 'Web Application', status: 'Completed',
        visibility: 'Public', showcaseApproved: true, showcaseRequested: false, accent: '#7C8CFF',
        summary: 'Real-time distributed log ingestion and OpenTelemetry trace explorer built for lean engineering teams.',
        overview: 'Kestrel Telemetry Cloud unifies metrics, structured logs, and distributed traces into a low-latency dark workspace without heavy agent overhead.',
        objectives: 'Reduce trace query latency below 250ms on 50M+ spans while providing keyboard-first filtering.',
        problems: 'Existing observability suites suffered from sluggish browser rendering and unpredictable per-host pricing.',
        approach: 'Built a columnar ingestion pipeline in Go paired with a virtualized SVG flamegraph renderer in TypeScript.',
        technologies: ['Go', 'TypeScript', 'ClickHouse', 'React', 'OpenTelemetry'],
        contributors: [
          { devId: 'dev-2', role: 'Backend & Ingestion Lead' },
          { devId: 'dev-1', role: 'Frontend & Flamegraph UI' },
          { devId: 'dev-8', role: 'Kubernetes & Helm Deployment' }
        ],
        timeline: '14 Weeks', results: 'Achieved p95 query response under 190ms and smooth 60fps rendering for 10,000-span traces.',
        liveDemo: 'https://kestrel-telemetry.example.dev', githubUrl: 'https://github.com/devspace-demo/kestrel-telemetry',
        progress: 100, startDate: '2026-01-10', deadline: '2026-04-18', ownerId: 'dev-2',
        notes: 'All v1.4 milestones completed. Public showcase approved.'
      },
      {
        id: 'proj-2', title: 'Veloce Headless Commerce Suite', category: 'E-Commerce', status: 'Completed',
        visibility: 'Public', showcaseApproved: true, showcaseRequested: false, accent: '#43B581',
        summary: 'Composable storefront and idempotent checkout engine tailored for multi-region direct-to-consumer brands.',
        overview: 'A modular e-commerce platform separating catalog edge caching from transactional inventory locking.',
        objectives: 'Eliminate overselling during flash drops while maintaining sub-second storefront navigation.',
        problems: 'Monolithic store templates caused checkout bottlenecks and high mobile bounce rates.',
        approach: 'Implemented Redis Lua inventory reservations, Stripe webhook state machines, and an accessible storefront UI.',
        technologies: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe API'],
        contributors: [
          { devId: 'dev-10', role: 'Commerce Backend Architect' },
          { devId: 'dev-3', role: 'Fullstack Storefront Engineer' },
          { devId: 'dev-5', role: 'Checkout UX Designer' }
        ],
        timeline: '10 Weeks', results: 'Zero inventory race conditions across load tests and 99/100 Lighthouse mobile score.',
        liveDemo: 'https://veloce-commerce.example.dev', githubUrl: 'https://github.com/devspace-demo/veloce-commerce',
        progress: 100, startDate: '2026-02-01', deadline: '2026-04-12', ownerId: 'dev-3',
        notes: 'Reference architecture documented for Marketplace clients.'
      },
      {
        id: 'proj-3', title: 'FieldPulse Offline Ops Mobile', category: 'Mobile Application', status: 'In Progress',
        visibility: 'Public', showcaseApproved: true, showcaseRequested: false, accent: '#E7B65C',
        summary: 'Offline-first inspection and asset maintenance app with deterministic CRDT background synchronization.',
        overview: 'Enables field engineers to log equipment diagnostics underground or in remote zones without connectivity.',
        objectives: 'Guarantee zero data loss offline and conflict-free background sync upon reconnection.',
        problems: 'Standard REST mobile forms failed silently when cellular connections dropped mid-inspection.',
        approach: 'Local SQLite persistence with queued delta mutations and biometric session unlocking.',
        technologies: ['Swift', 'Kotlin', 'SQLite', 'GraphQL', 'TypeScript'],
        contributors: [
          { devId: 'dev-4', role: 'Mobile Sync Architect' },
          { devId: 'dev-12', role: 'Cross-Platform UI Engineer' }
        ],
        timeline: '12 Weeks', results: 'Tested across 4,000+ offline mutations with deterministic merge resolution.',
        liveDemo: 'https://fieldpulse-preview.example.dev', githubUrl: 'https://github.com/devspace-demo/fieldpulse-mobile',
        progress: 82, startDate: '2026-03-01', deadline: '2026-05-24', ownerId: 'dev-4',
        notes: 'Beta build v0.9 deployed to internal testers.'
      },
      {
        id: 'proj-4', title: 'DocuSynth Citation RAG Engine', category: 'AI/ML', status: 'Completed',
        visibility: 'Public', showcaseApproved: true, showcaseRequested: false, accent: '#7C8CFF',
        summary: 'Auditable technical documentation assistant that enforces sentence-level source citations.',
        overview: 'Connects engineering RFCs, runbooks, and API specs into a hybrid lexical + vector retrieval pipeline.',
        objectives: 'Prevent unsupported answers by requiring verifiable paragraph anchors for every generated claim.',
        problems: 'Generic chat wrappers hallucinated configuration flags and outdated CLI parameters.',
        approach: 'Combined BM25 keyword scoring with pgvector embeddings and a strict verifier pass.',
        technologies: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'TypeScript'],
        contributors: [
          { devId: 'dev-6', role: 'AI/ML Pipeline Lead' },
          { devId: 'dev-11', role: 'Docs UI & CLI Integration' }
        ],
        timeline: '8 Weeks', results: '96.4% grounded citation accuracy on internal 1,200-question engineering benchmark.',
        liveDemo: 'https://docusynth.example.dev', githubUrl: 'https://github.com/devspace-demo/docusynth-rag',
        progress: 100, startDate: '2026-01-15', deadline: '2026-03-12', ownerId: 'dev-6',
        notes: 'Open-sourced evaluation dataset alongside core engine.'
      },
      {
        id: 'proj-5', title: 'Aegis OAuth2 & Token Hardening Kit', category: 'Open Source', status: 'Completed',
        visibility: 'Public', showcaseApproved: true, showcaseRequested: false, accent: '#E46F75',
        summary: 'Zero-dependency Rust and TypeScript middleware for strict PKCE, DPoP, and session rotation.',
        overview: 'Provides drop-in security primitives for teams implementing modern OAuth 2.1 authorization flows.',
        objectives: 'Eliminate common token replay and CSRF pitfalls through secure-by-default configuration.',
        problems: 'Custom authentication wrappers frequently misconfigured cookie flags and refresh token reuse detection.',
        approach: 'Formal state-machine modeling of token lifecycles with exhaustive property-based test suites.',
        technologies: ['Rust', 'TypeScript', 'OAuth2 / OIDC', 'WebAssembly'],
        contributors: [
          { devId: 'dev-7', role: 'Security Architect & Author' },
          { devId: 'dev-11', role: 'WASM Bindings & Docs' }
        ],
        timeline: '6 Weeks', results: 'Published v1.0 crate and npm package with 100% branch coverage on token rotation logic.',
        liveDemo: 'https://aegis-kit.example.dev', githubUrl: 'https://github.com/devspace-demo/aegis-oauth-kit',
        progress: 100, startDate: '2026-02-10', deadline: '2026-03-25', ownerId: 'dev-7',
        notes: 'Featured in CFD Security Working Group.'
      },
      {
        id: 'proj-6', title: 'Monolith Design System & Token Studio', category: 'UI/UX', status: 'Completed',
        visibility: 'Public', showcaseApproved: true, showcaseRequested: false, accent: '#E46F75',
        summary: 'Multi-brand dark/light design system with automated Figma-to-CSS variable synchronization.',
        overview: 'A cohesive set of 38 accessible primitives, keyboard navigation patterns, and semantic color tokens.',
        objectives: 'Bridge design and frontend engineering with single-source-of-truth JSON design tokens.',
        problems: 'Inconsistent spacing, contrast regressions, and duplicated modal/table implementations across squads.',
        approach: 'W3C design token schema compiled into CSS custom properties and typed primitives.',
        technologies: ['Figma', 'CSS Architecture', 'TypeScript', 'Web Accessibility', 'SVG'],
        contributors: [
          { devId: 'dev-5', role: 'Design System Lead' },
          { devId: 'dev-1', role: 'Component Engineering Lead' }
        ],
        timeline: '9 Weeks', results: 'Cut new feature UI assembly time by 40% while passing WCAG 2.1 AA contrast checks.',
        liveDemo: 'https://monolith-ds.example.dev', githubUrl: 'https://github.com/devspace-demo/monolith-design-system',
        progress: 100, startDate: '2026-01-20', deadline: '2026-03-24', ownerId: 'dev-5',
        notes: 'Adopted as baseline reference for CFD Studio.'
      },
      {
        id: 'proj-7', title: 'Northstar B2B Corporate Platform', category: 'Website', status: 'Completed',
        visibility: 'Public', showcaseApproved: true, showcaseRequested: false, accent: '#43B581',
        summary: 'High-conversion technical marketing website, interactive ROI calculator, and MDX resource hub.',
        overview: 'Redesigned corporate web presence engineered for technical buyers and enterprise procurement teams.',
        objectives: 'Achieve instant page transitions, clear architectural storytelling, and structured lead capture.',
        problems: 'Legacy CMS site suffered from 4.8s load times and fragmented product documentation.',
        approach: 'Static-first semantic HTML/CSS architecture with interactive SVG architecture diagrams.',
        technologies: ['TypeScript', 'HTML/CSS', 'SVG', 'Cloudflare Pages'],
        contributors: [
          { devId: 'dev-9', role: 'Frontend & Interactive SVG' },
          { devId: 'dev-5', role: 'Visual & UX Direction' }
        ],
        timeline: '5 Weeks', results: '0.4s First Contentful Paint globally and 100/100 SEO & Accessibility audits.',
        liveDemo: 'https://northstar-web.example.dev', githubUrl: 'https://github.com/devspace-demo/northstar-platform',
        progress: 100, startDate: '2026-03-05', deadline: '2026-04-10', ownerId: 'dev-9',
        notes: 'Delivered ahead of schedule.'
      },
      {
        id: 'proj-8', title: 'HarborGrid Multi-Region Terraform Blueprint', category: 'Other', status: 'Review',
        visibility: 'Public', showcaseApproved: true, showcaseRequested: false, accent: '#E7B65C',
        summary: 'Production-hardened Infrastructure-as-Code modules for zero-downtime Kubernetes deployments.',
        overview: 'Opinionated Terraform blueprints covering VPC isolation, GitOps runners, and automated RDS failover.',
        objectives: 'Enable teams to provision auditable multi-AZ environments in under 25 minutes.',
        problems: 'Manual cloud console setups led to configuration drift and unencrypted internal traffic.',
        approach: 'Composable Terraform modules verified with automated Terratest suites in ephemeral sandboxes.',
        technologies: ['Terraform', 'Kubernetes', 'AWS', 'GitHub Actions', 'Go'],
        contributors: [
          { devId: 'dev-8', role: 'Cloud Infrastructure Lead' },
          { devId: 'dev-7', role: 'Network & IAM Hardening' }
        ],
        timeline: '7 Weeks', results: 'Validated across 3 AWS regions with automated CIS benchmark compliance checks.',
        liveDemo: 'https://harborgrid-docs.example.dev', githubUrl: 'https://github.com/devspace-demo/harborgrid-iac',
        progress: 92, startDate: '2026-03-15', deadline: '2026-05-05', ownerId: 'dev-8',
        notes: 'Final peer security review in progress.'
      },
      {
        id: 'proj-9', title: 'CFD Internal Mentor Matcher', category: 'Web Application', status: 'In Progress',
        visibility: 'Community Only', showcaseApproved: false, showcaseRequested: false, accent: '#7C8CFF',
        summary: 'Internal pairing tool matching junior community members with senior code reviewers.',
        overview: 'Private community initiative to streamline weekly architecture office hours and PR feedback.',
        objectives: 'Balance reviewer load across timezones and technical disciplines.',
        problems: 'Ad-hoc mentoring requests in chat channels were easy to miss.',
        approach: 'Constraint-based matching algorithm built by CFD members.',
        technologies: ['TypeScript', 'Node.js', 'PostgreSQL'],
        contributors: [
          { devId: 'dev-1', role: 'Frontend Lead' },
          { devId: 'dev-3', role: 'Fullstack Engineer' }
        ],
        timeline: '6 Weeks', results: 'Currently in internal community beta.',
        liveDemo: '', githubUrl: 'https://github.com/devspace-demo/mentor-matcher-internal',
        progress: 65, startDate: '2026-04-01', deadline: '2026-05-15', ownerId: 'dev-1',
        notes: 'Awaiting completion before submitting for public showcase.'
      }
    ];

    const SEED_COLLABORATIONS = [
      {
        id: 'collab-1', title: 'Kestrel Telemetry Cloud — Cross-Discipline Build', approved: true, visibility: 'Public', duration: '14 Weeks',
        summary: 'Three CFD specialists collaborated across backend ingestion, flamegraph UI, and Kubernetes orchestration to ship a low-latency observability platform.',
        overview: 'Formed inside CFD to solve high-cardinality trace visualization without heavy browser memory consumption.',
        team: [
          { devId: 'dev-2', role: 'Backend & Ingestion Lead' },
          { devId: 'dev-1', role: 'Frontend & Visualization Architect' },
          { devId: 'dev-8', role: 'Cloud & Kubernetes Engineer' }
        ],
        technologies: ['Go', 'ClickHouse', 'TypeScript', 'React', 'OpenTelemetry', 'Kubernetes'],
        process: 'Weekly architecture RFCs, shared OpenTelemetry protobuf contracts from day one, and continuous load testing.',
        challenges: 'Rendering 10,000+ nested spans caused DOM layout thrashing in early prototypes.',
        solutions: 'Replaced nested DOM nodes with a spatial-indexed SVG viewport renderer and worker-thread aggregation.',
        results: 'Sub-190ms p95 trace queries and smooth 60fps pan/zoom interactions.',
        relatedProjectIds: ['proj-1']
      },
      {
        id: 'collab-2', title: 'Veloce Headless Commerce — Studio Delivery', approved: true, visibility: 'Public', duration: '10 Weeks',
        summary: 'A fullstack, backend, and UI/UX squad engineered an atomic-inventory commerce engine and streamlined checkout flow.',
        overview: 'Commissioned through CFD Studio to replace a slow monolithic storefront ahead of seasonal peak traffic.',
        team: [
          { devId: 'dev-10', role: 'Commerce Backend Architect' },
          { devId: 'dev-3', role: 'Fullstack Storefront Developer' },
          { devId: 'dev-5', role: 'Lead Product & Checkout Designer' }
        ],
        technologies: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe API', 'Figma'],
        process: 'Two-week discovery and checkout UX prototyping followed by four iterative two-week delivery sprints.',
        challenges: 'Concurrent flash-sale checkouts risked negative stock counts and duplicate webhook fulfillment.',
        solutions: 'Implemented atomic Redis Lua stock locks paired with idempotency keys in PostgreSQL.',
        results: '100% inventory accuracy under concurrent load simulation and 42% faster mobile checkout.',
        relatedProjectIds: ['proj-2']
      },
      {
        id: 'collab-3', title: 'DocuSynth RAG — AI & Developer Experience Partnership', approved: true, visibility: 'Public', duration: '8 Weeks',
        summary: 'AI/ML and Developer Experience engineers teamed up to build a citation-enforced documentation assistant and CLI.',
        overview: 'Focused on eliminating LLM hallucinations in technical support by anchoring every answer to verified Markdown sections.',
        team: [
          { devId: 'dev-6', role: 'AI/ML Retrieval Engineer' },
          { devId: 'dev-11', role: 'Rust CLI & Docs Frontend Engineer' }
        ],
        technologies: ['Python', 'FastAPI', 'pgvector', 'Rust', 'TypeScript'],
        process: 'Curated a 1,200-question evaluation benchmark first, iterating on chunking and citation thresholds.',
        challenges: 'Pure vector similarity missed exact CLI flag names and error codes.',
        solutions: 'Built a reciprocal-rank fusion pipeline combining BM25 lexical search with dense embeddings.',
        results: '96.4% verifiable citation accuracy and sub-second CLI query responses.',
        relatedProjectIds: ['proj-4']
      },
      {
        id: 'collab-4', title: 'Aegis OAuth2 & HarborGrid Security Hardening', approved: true, visibility: 'Public', duration: '6 Weeks',
        summary: 'Cybersecurity and Cloud Platform engineers collaborated on open-source OAuth 2.1 primitives and hardened cloud baselines.',
        overview: 'Created reusable security building blocks for CFD teams deploying multi-tenant SaaS applications.',
        team: [
          { devId: 'dev-7', role: 'Application Security Lead' },
          { devId: 'dev-8', role: 'Cloud Infrastructure Architect' }
        ],
        technologies: ['Rust', 'TypeScript', 'Terraform', 'AWS', 'OAuth2 / OIDC'],
        process: 'Threat-modeled token storage and service-to-service mTLS boundaries before writing reusable modules.',
        challenges: 'Balancing strict short-lived token rotation with seamless multi-tab browser UX.',
        solutions: 'Designed a BroadcastChannel-synchronized refresh lock preventing concurrent refresh token invalidation.',
        results: 'Adopted across 4 CFD projects with zero token-race regressions.',
        relatedProjectIds: ['proj-5', 'proj-8']
      }
    ];

    const SEED_EVENTS = [
      {
        id: 'evt-1', title: 'System Design Clinic: High-Throughput Event Pipelines', category: 'Architecture Workshop',
        date: '2026-12-12', time: '19:00 – 21:00 UTC+7', format: 'Live Online & Interactive Whiteboard', hostId: 'dev-2',
        summary: 'Deep-dive architectural walkthrough on idempotent consumers, backpressure handling, and PostgreSQL outbox patterns.',
        description: 'Join Raka Mahendra and senior backend members as we dissect real failure modes in distributed event pipelines, dead-letter queue recovery strategies, and observability instrumentation.',
        agenda: ['19:00 — Transactional Outbox vs CDC trade-offs', '19:45 — Idempotency keys & retry storm prevention', '20:30 — Live Q&A and architecture critique']
      },
      {
        id: 'evt-2', title: 'Design Systems & Accessible Dark Interfaces', category: 'UI/UX & Frontend',
        date: '2026-12-18', time: '20:00 – 21:30 UTC+7', format: 'Live Online Session', hostId: 'dev-1',
        summary: 'How to structure semantic surface tokens, contrast ladders, and keyboard navigation without framework bloat.',
        description: 'Nadia Pramudita and Sylvie Kurniadi demonstrate practical token layering for dark-first developer tools, covering focus rings, elevation borders, and screen-reader ergonomics.',
        agenda: ['20:00 — Elevation without drop-shadow muddiness', '20:35 — Building accessible dialogs & comboboxes', '21:05 — Community portfolio UI review']
      },
      {
        id: 'evt-3', title: 'CFD Winter Build Sprint Kickoff', category: 'Community Hackathon',
        date: '2027-01-09', time: '10:00 UTC+7 (48-Hour Sprint)', format: 'Remote Squads via CFD Workspace', hostId: 'dev-3',
        summary: 'Form cross-functional squads of 2–4 developers and ship an open-source developer utility over one weekend.',
        description: 'Our quarterly collaborative build sprint pairs frontend, backend, mobile, and UI/UX members to ship working prototypes with full case studies.',
        agenda: ['Day 1 10:00 — Problem pitches & squad formation', 'Day 1 18:00 — Architecture mentor check-ins', 'Day 2 17:00 — Live demos & showcase nominations']
      },
      {
        id: 'evt-4', title: 'Practical AppSec: Auditing OAuth 2.1 & API Gateways', category: 'Cybersecurity',
        date: '2027-01-22', time: '19:30 – 21:00 UTC+7', format: 'Technical Lab', hostId: 'dev-7',
        summary: 'Hands-on walkthrough identifying broken object-level authorization, SSRF vectors, and PKCE misconfigurations.',
        description: 'Elena Voronina leads a structured security review session using realistic vulnerable API scenarios and remediation checklists.',
        agenda: ['19:30 — Top 5 API auth flaws in modern SaaS', '20:10 — Interactive token flow audit', '20:45 — Hardening checklist Q&A']
      }
    ];

    const SEED_POSTS = [
      {
        id: 'post-1', authorId: 'dev-1', category: 'Technical Sharing', visibility: 'Public',
        createdAt: '2 hours ago', timestamp: Date.now() - 7200000,
        content: 'Just wrapped up an audit on dark-mode elevation contrast. Stepping surface luminance by 4–6% (#14161B → #191B21 → #20232A) paired with crisp 1px #292D36 borders keeps dense engineering UIs legible and fatigue-free. Curious how @raka and @sylvie structure token scales.',
        codeSnippet: ':root {\n  --bg: #101114;\n  --surface: #191B21;\n  --elevated: #20232A;\n  --border: #292D36;\n}',
        link: { url: 'https://monolith-ds.example.dev', title: 'Monolith Design System — Surface Token Spec' },
        images: [], tags: ['CSS Architecture', 'Design Systems', 'UI/UX', 'Frontend'],
        likes: ['dev-2', 'dev-3', 'dev-5', 'dev-9'], bookmarks: ['dev-3'], repostOf: null,
        comments: [
          {
            id: 'cmt-101', authorId: 'dev-5',
            content: 'Completely agree @nadia — 1px structural borders carry hierarchy far better than heavy drop shadows in dark themes.',
            createdAt: '1 hour ago', deleted: false,
            replies: [
              {
                id: 'cmt-102', authorId: 'dev-1',
                content: '@sylvie Exactly! And it keeps GPU compositing layers minimal on lower-powered laptops.',
                createdAt: '45 mins ago', deleted: false,
                replies: [
                  {
                    id: 'cmt-103', authorId: 'dev-9',
                    content: '@nadia Measured a 15% frame-time improvement on our telemetry tables after dropping box-shadow blur.',
                    createdAt: '20 mins ago', deleted: false, replies: []
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'post-2', authorId: 'dev-2', category: 'Project Updates', visibility: 'Community Only',
        createdAt: '5 hours ago', timestamp: Date.now() - 18000000,
        content: 'Kestrel Telemetry Cloud v1.4 benchmark results are in. Moving span aggregation to a dedicated worker + ClickHouse materialized views dropped p95 query latency from 640ms down to 185ms across 50M spans. Shoutout to @dimas for tuning the NVMe volume IOPS.',
        codeSnippet: 'SELECT service_name, quantile(0.95)(duration_ms) AS p95_ms\nFROM otel_spans\nWHERE timestamp >= now() - INTERVAL 1 HOUR\nGROUP BY service_name;',
        link: null, images: [], tags: ['Go', 'ClickHouse', 'OpenTelemetry', 'Backend'],
        likes: ['dev-1', 'dev-8', 'dev-6'], bookmarks: ['dev-1'], repostOf: null,
        comments: [
          {
            id: 'cmt-201', authorId: 'dev-8',
            content: 'Those p95 numbers are rock solid. Ready to promote the Helm chart to stable whenever you are.',
            createdAt: '3 hours ago', deleted: false, replies: []
          }
        ]
      },
      {
        id: 'post-3', authorId: 'dev-6', category: 'Resource Sharing', visibility: 'Public',
        createdAt: '1 day ago', timestamp: Date.now() - 86400000,
        content: 'Published our deterministic RAG citation evaluation checklist from the DocuSynth build. Measuring exact paragraph attribution before tweaking prompts saves weeks of guesswork.',
        codeSnippet: '', link: { url: 'https://docusynth.example.dev', title: 'DocuSynth Grounded Citation Benchmark' },
        images: [], tags: ['AI/ML', 'Python', 'pgvector', 'RAG Pipelines'],
        likes: ['dev-1', 'dev-3', 'dev-11'], bookmarks: [], repostOf: null, comments: []
      },
      {
        id: 'post-4', authorId: 'dev-7', category: 'Questions', visibility: 'Community Only',
        createdAt: '1 day ago', timestamp: Date.now() - 92000000,
        content: 'For teams running multi-tab SPAs with rotating OAuth2 refresh tokens: are you coordinating refresh locks via BroadcastChannel or Web Locks API (`navigator.locks`)?',
        codeSnippet: 'await navigator.locks.request(\'oauth_token_refresh\', async () => {\n  return await rotateRefreshToken();\n});',
        link: null, images: [], tags: ['Cybersecurity', 'OAuth2 / OIDC', 'TypeScript'],
        likes: ['dev-1', 'dev-11'], bookmarks: ['dev-1'], repostOf: null, comments: []
      }
    ];

    const SEED_DISCUSSIONS = [
      {
        id: 'disc-1', title: 'Best practices for zero-downtime PostgreSQL enum & column migrations at scale?',
        category: 'Backend', authorId: 'dev-3', createdAt: '3 hours ago',
        tags: ['PostgreSQL', 'Database', 'Migrations'], solved: true, bestAnswerId: 'ans-102',
        body: 'We are splitting a legacy `status` column into a normalized state history table with ~80M rows. What dual-write + backfill sequence has worked cleanest without taking `ACCESS EXCLUSIVE` locks?',
        codeSnippet: 'ALTER TABLE orders ADD COLUMN status_v2 text;\nCREATE INDEX CONCURRENTLY idx_orders_status_v2 ON orders(status_v2);',
        replies: [
          {
            id: 'ans-101', authorId: 'dev-10', createdAt: '2 hours ago',
            body: 'Avoid `ALTER TYPE ... ADD VALUE` inside a transaction block. Add the nullable column first, deploy dual-write in application code, then run batched cursor backfills of 5,000 rows.',
            codeSnippet: ''
          },
          {
            id: 'ans-102', authorId: 'dev-2', createdAt: '1 hour ago',
            body: 'Seconding @amara: (1) Add nullable column + `CREATE INDEX CONCURRENTLY`, (2) Dual-write on create/update, (3) Backfill in keyset-paginated batches (`WHERE id > $last_id LIMIT 5000`), (4) Add `NOT VALID` check constraint and `VALIDATE CONSTRAINT` separately.',
            codeSnippet: 'ALTER TABLE orders ADD CONSTRAINT chk_status_v2 CHECK (status_v2 IS NOT NULL) NOT VALID;\nALTER TABLE orders VALIDATE CONSTRAINT chk_status_v2;'
          }
        ]
      },
      {
        id: 'disc-2', title: 'Structuring keyboard navigation & focus restoration in dependency-free modal dialogs',
        category: 'Frontend', authorId: 'dev-9', createdAt: '1 day ago',
        tags: ['Web Accessibility', 'JavaScript', 'Frontend'], solved: false, bestAnswerId: null,
        body: 'When building lightweight vanilla JS modals, what is the cleanest way to restore focus to the triggering element after async form submission closes the modal?',
        codeSnippet: 'const previousFocus = document.activeElement;\n// On close:\npreviousFocus?.focus();',
        replies: [
          {
            id: 'ans-201', authorId: 'dev-1', createdAt: '18 hours ago',
            body: 'Store `document.activeElement` before mounting the modal, trap `Tab` and `Shift+Tab` inside the dialog container, and invoke `previousFocus.focus()` inside `requestAnimationFrame` on unmount.',
            codeSnippet: ''
          }
        ]
      },
      {
        id: 'disc-3', title: 'Evaluating hybrid BM25 + pgvector vs dedicated vector stores under 2M chunks',
        category: 'AI/ML', authorId: 'dev-6', createdAt: '2 days ago',
        tags: ['AI/ML', 'pgvector', 'PostgreSQL'], solved: true, bestAnswerId: 'ans-301',
        body: 'For teams already running PostgreSQL 16+, at what corpus size does staying on `pgvector` HNSW + `tsvector` stop making operational sense?',
        codeSnippet: '',
        replies: [
          {
            id: 'ans-301', authorId: 'dev-2', createdAt: '1 day ago',
            body: 'Up to ~5M 1536-dim vectors with scalar quantization and tuned `maintenance_work_mem`, keeping relational filters + full-text search in one Postgres instance avoids dual-write complexity.',
            codeSnippet: ''
          }
        ]
      },
      {
        id: 'disc-4', title: 'Hardening GitHub Actions OIDC deployments to AWS without long-lived secrets',
        category: 'DevOps', authorId: 'dev-8', createdAt: '3 days ago',
        tags: ['DevOps', 'AWS', 'Cybersecurity'], solved: false, bestAnswerId: null,
        body: 'Sharing our IAM trust policy condition pattern restricting `sub` claims to specific environments (`environment:production`).',
        codeSnippet: '"StringEquals": {\n  "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",\n  "token.actions.githubusercontent.com:sub": "repo:org/app:environment:production"\n}',
        replies: []
      }
    ];

    const SEED_NOTIFICATIONS = [
      { id: 'notif-1', userId: 'dev-1', type: 'mention', text: 'Sylvie Kurniadi replied to your post on dark-mode surface tokens.', targetRoute: '#ws/feed', read: false, time: '1h ago' },
      { id: 'notif-2', userId: 'dev-1', type: 'like', text: 'Raka Mahendra liked your Technical Sharing post.', targetRoute: '#ws/feed', read: false, time: '2h ago' },
      { id: 'notif-3', userId: 'dev-1', type: 'event', text: 'New event announced: System Design Clinic on Dec 12.', targetRoute: '#ws/events', read: true, time: '1d ago' },
      { id: 'notif-4', userId: 'dev-2', type: 'like', text: 'Nadia Pramudita liked your Kestrel Telemetry v1.4 update.', targetRoute: '#ws/feed', read: false, time: '4h ago' }
    ];

    const SEED_MESSAGES = [
      { id: 'msg-1', fromId: 'dev-2', toId: 'dev-1', text: 'Hey Nadia, could you review the flamegraph legend contrast tokens on Kestrel v1.4 before Friday?', time: '10:24 AM' },
      { id: 'msg-2', fromId: 'dev-1', toId: 'dev-2', text: 'Sure thing! I will pull the branch this afternoon and check the span tooltip contrast ratios.', time: '10:31 AM' },
      { id: 'msg-3', fromId: 'dev-5', toId: 'dev-1', text: 'Shared the updated Figma token JSON in the Monolith workspace notes.', time: 'Yesterday' }
    ];

    const STUDIO_SERVICES = [
      {
        id: 'website-development', title: 'Website Development',
        tagline: 'Fast, accessible, search-engineered web platforms built with clean semantic architecture.',
        overview: 'We engineer modern marketing websites, developer portals, and technical product hubs designed for instant load speeds, clear information hierarchy, and maintainable codebases.',
        problemsSolved: ['Slow CMS templates hurting search rankings and developer credibility.', 'Inconsistent responsive layouts across mobile, tablet, and desktop.', 'Fragile third-party plugin dependencies that break on updates.'],
        capabilities: ['Semantic HTML5 & Modern CSS Architecture', 'Interactive SVG Diagrams & Product Demos', 'Technical SEO & Core Web Vitals Optimization', 'Headless CMS & MDX Documentation'],
        process: ['Discovery & Content Architecture', 'Wireframing & Visual System', 'Component Engineering & Accessibility QA', 'Performance Audit & Production Launch'],
        deliverables: ['Responsive Production Codebase', 'Design Token & Component Guide', 'Lighthouse 95+ Performance Verification', 'Deployment Documentation'],
        relatedProjectIds: ['proj-7', 'proj-6'], teamRoles: ['Project Lead', 'UI/UX Designer', 'Frontend Developer', 'QA Engineer']
      },
      {
        id: 'ecommerce-development', title: 'E-Commerce Development',
        tagline: 'Resilient headless storefronts and atomic checkout pipelines built for conversion and scale.',
        overview: 'From custom product configurators to high-concurrency inventory reservation and payment webhooks, we build commerce platforms tailored to your operational workflows.',
        problemsSolved: ['Inventory overselling during flash launches and promotional spikes.', 'High mobile cart abandonment caused by checkout friction.', 'Disconnected ERP, fulfillment, and tax/shipping calculation workflows.'],
        capabilities: ['Headless Storefront Engineering', 'Stripe & Multi-Gateway Payment Orchestration', 'Atomic Inventory & Order State Machines', 'Webhook & ERP Integrations'],
        process: ['Commerce Flow & Data Modeling', 'Checkout UX Prototyping', 'Backend Ledger & Payment Integration', 'Load Testing, Security Audit & Launch'],
        deliverables: ['Custom Storefront & Admin Operations Panel', 'Idempotent Payment & Webhook Engine', 'Automated Order Test Suite', 'Post-Launch Runbook'],
        relatedProjectIds: ['proj-2'], teamRoles: ['Project Lead', 'UI/UX Designer', 'Frontend Developer', 'Backend Developer', 'QA Engineer']
      },
      {
        id: 'custom-web-applications', title: 'Custom Web Applications',
        tagline: 'Full-stack SaaS products, internal operational tools, and data-intensive web software.',
        overview: 'We partner with founders and engineering leaders to design, architect, and ship custom web applications with clear domain modeling, role-based access, and responsive interfaces.',
        problemsSolved: ['Outgrowing spreadsheets and disconnected internal tools.', 'Need to validate and launch an investor- or customer-ready B2B SaaS MVP.', 'Complex real-time dashboards requiring low-latency visualization.'],
        capabilities: ['Multi-Tenant SaaS Architecture', 'REST / GraphQL / WebSocket APIs', 'Role-Based Permissions & Audit Logs', 'Interactive Data Visualization'],
        process: ['Technical Scoping & RFC Specification', 'Interactive Prototype & Schema Design', 'Iterative Two-Week Engineering Sprints', 'Security Hardening, UAT & Rollout'],
        deliverables: ['Full-Stack Source & Infrastructure Config', 'OpenAPI / Schema Documentation', 'Automated Integration & E2E Tests', 'CI/CD Pipeline & Handover'],
        relatedProjectIds: ['proj-1', 'proj-4'], teamRoles: ['Project Lead', 'UI/UX Designer', 'Frontend Developer', 'Backend Developer', 'QA Engineer']
      },
      {
        id: 'website-redesign', title: 'Website Redesign',
        tagline: 'Elevate legacy interfaces into mature, accessible, high-clarity digital experiences.',
        overview: 'We audit your existing product or website to eliminate UX friction, modernize visual hierarchy, unify fragmented UI patterns, and dramatically improve runtime speed.',
        problemsSolved: ['Dated visual presentation that undermines product maturity.', 'Accumulated UI inconsistencies across pages and breakpoints.', 'Poor accessibility contrast and confusing user journeys.'],
        capabilities: ['Comprehensive UX & Accessibility Audit', 'Design Token & Component Modernization', 'Zero-Downtime Incremental Migration', 'Mobile Responsiveness Polish'],
        process: ['Heuristic & Performance Audit', 'Information Architecture & Visual Direction', 'Design System & Page Re-Engineering', 'Cross-Browser QA & Redirect Verification'],
        deliverables: ['Redesigned Responsive Interface', 'Reusable UI Component Library', 'Before/After Accessibility & Speed Report', 'SEO Preservation Map'],
        relatedProjectIds: ['proj-6', 'proj-7'], teamRoles: ['Project Lead', 'UI/UX Designer', 'Frontend Developer']
      },
      {
        id: 'maintenance-technical-support', title: 'Maintenance & Technical Support',
        tagline: 'Proactive dependency upgrades, security patching, performance tuning, and feature iteration.',
        overview: 'Keep your production web applications healthy, secure, and evolving without hiring a full-time internal platform team.',
        problemsSolved: ['Accumulating technical debt and outdated framework versions.', 'Unmonitored uptime, slow queries, or regressions after hotfixes.', 'Lack of dedicated engineering capacity for ongoing enhancements.'],
        capabilities: ['Scheduled Dependency & Security Patching', 'Database & Frontend Performance Profiling', 'Uptime & Error Telemetry Setup', 'Monthly Engineering Retainer Hours'],
        process: ['Codebase & Infrastructure Health Assessment', 'Monitoring & Staging Pipeline Setup', 'Monthly Maintenance & Enhancement Cycles', 'Transparent Changelog & Health Reporting'],
        deliverables: ['Monthly Health, Security & Uptime Summary', 'Upgraded & Tested Dependency Releases', 'Documented Bug Fixes & Feature PRs', 'Incident Response Protocol'],
        relatedProjectIds: ['proj-5', 'proj-8'], teamRoles: ['Project Lead', 'Fullstack / DevOps Engineer', 'QA Engineer']
      }
    ];
