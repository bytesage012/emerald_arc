import type {
  FaqItem,
  InsightArticle,
  PackageTier,
  PortfolioProject,
  ProcessStage,
  ServiceDivision,
  TestimonialItem,
} from './types';

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    slug: 'brand-identity',
    number: '01',
    division: 'Arc Identity',
    name: 'Brand Identity & Graphic Design',
    headline: 'A visual identity built to hold its ground everywhere.',
    shortDescription:
      'Distinctive logos, typographic hierarchies, colour systems, and print-ready guidelines crafted for longevity rather than short-lived trends.',
    intro:
      'A strong brand does more than look considered on a slide deck. Arc Identity builds coherent visual and verbal foundations that remain unmistakable across websites, packaging, decks, social channels, and physical touchpoints.',
    outcomes: [
      'A cohesive identity system that scales as your offer grows',
      'Clear brand guidelines your internal team and partners can follow',
      'Consistent presentation across digital, print, and sales collateral',
      'Sharper positioning that sets you apart from category noise',
    ],
    deliverables: [
      {
        title: 'Discovery & Positioning',
        description:
          'Audience research, competitive audit, visual direction boards, and tone-of-voice alignment before drawing a single mark.',
      },
      {
        title: 'Logo & Mark Architecture',
        description:
          'Primary lockup, secondary marks, responsive icon variants, and monochrome rules supplied in vector and web formats.',
      },
      {
        title: 'Typography & Colour Systems',
        description:
          'Accessible palette pairings, contrast-checked usage ratios, and structured display/body font scales for digital and print.',
      },
      {
        title: 'Brand Guidelines Manual',
        description:
          'A practical reference document detailing spacing, composition rules, photography direction, and misuse examples.',
      },
      {
        title: 'Collateral & Packaging Direction',
        description:
          'Business stationery, presentation templates, campaign artwork, and tactile packaging layouts aligned with the core system.',
      },
      {
        title: 'Digital Brand Kit',
        description:
          'Organised Figma libraries and exported asset folders ready to hand directly into web, product, and marketing teams.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Audit & Direction',
        detail:
          'We clarify what your audience needs to understand and establish creative territory before committing to execution.',
      },
      {
        step: '02',
        title: 'Concept Exploration',
        detail:
          'Two tightly argued identity directions shown in real-world contexts rather than isolated marks on blank slides.',
      },
      {
        step: '03',
        title: 'System & Handover',
        detail:
          'Final refinement, master file production, and complete guidelines ready for immediate launch.',
      },
    ],
    idealFor: [
      'New ventures launching with clear ambition',
      'Established businesses outgrowing a fragmented look',
      'Multi-service organisations aligning sub-brands',
      'Founders preparing for major commercial launches',
    ],
    faqs: [
      {
        question: 'Do we receive full ownership of the final brand files?',
        answer:
          'Yes. Once final payment is settled, all approved master vector files, guidelines, and custom assets are handed over in full for your commercial use.',
      },
      {
        question: 'Can Arc Identity work alongside an existing logo?',
        answer:
          'Yes. If your mark still holds equity, we can evolve the surrounding typography, palette, layouts, and guidelines without forcing an unnecessary reset.',
      },
    ],
    image: '/images/work-identity.jpg',
    imageAlt:
      'Blind-debossed warm ivory stationery system beside a deep emerald linen box and brass ruler.',
    seo: {
      title: 'Arc Identity — Brand Identity & Graphic Design',
      description:
        'Strategic brand identity, logo systems, typography, packaging direction, and brand guidelines from Emerald Arc Creative.',
    },
  },
  {
    slug: 'web-development',
    number: '02',
    division: 'Arc Digital',
    name: 'Web & Software Development',
    headline: 'Engineered for clarity, speed, and long-term control.',
    shortDescription:
      'Modern Next.js websites, structured content systems, and tailored web applications built with clean code, SEO discipline, and accessibility.',
    intro:
      'Good design loses value the moment a site feels sluggish, fragile, or impossible to edit. Arc Digital turns creative direction into fast, dependable web platforms designed to convert enquiries and stay maintainable as your business evolves.',
    outcomes: [
      'Responsive websites tailored to mobile, tablet, and widescreen monitors',
      'Clean semantic structure that supports search visibility from day one',
      'Maintainable content workflows so your team can publish independently',
      'Validated enquiry pipelines with clear security and privacy boundaries',
    ],
    deliverables: [
      {
        title: 'Marketing & Agency Websites',
        description:
          'Editorial multi-page builds using Next.js, React, TypeScript, and modern image optimisation.',
      },
      {
        title: 'Headless CMS Architecture',
        description:
          'Structured content modelling with Sanity CMS boundaries for case studies, articles, and service pages.',
      },
      {
        title: 'Custom Web Applications',
        description:
          'Bespoke portals, quoting flows, interactive catalogues, and workflow integrations engineered around real requirements.',
      },
      {
        title: 'Technical SEO & Performance',
        description:
          'Metadata architecture, XML sitemaps, structured data, Core Web Vitals tuning, and accessible markup.',
      },
      {
        title: 'API & Form Integrations',
        description:
          'Server-side validation, spam protection, CRM routing boundaries, and transactional email architecture.',
      },
      {
        title: 'Ongoing Support & Handover',
        description:
          'Clean documentation, repository handover, deployment readiness checks, and optional retainer support.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Technical Scoping',
        detail:
          'We define sitemap, content models, integrations, and performance targets before writing production code.',
      },
      {
        step: '02',
        title: 'Component Engineering',
        detail:
          'Reusable, typed UI components built mobile-first with strict contrast, keyboard, and responsive checks.',
      },
      {
        step: '03',
        title: 'QA & Launch Readiness',
        detail:
          'Cross-viewport testing, form validation checks, SEO verification, and structured deployment handover.',
      },
    ],
    idealFor: [
      'Service businesses turning website traffic into enquiries',
      'Brands needing a bespoke site free of bloated page-builders',
      'Agencies requiring reliable white-label development partners',
      'Teams migrating legacy sites onto modern architecture',
    ],
    faqs: [
      {
        question: 'Which technology stack do you build on?',
        answer:
          'Our default web architecture uses Next.js (App Router), React, TypeScript, Tailwind CSS, and Sanity CMS where dynamic editorial management is beneficial.',
      },
      {
        question: 'Will we be able to update text and case studies ourselves?',
        answer:
          'Yes. Content is structured cleanly in data models and CMS-ready boundaries so updates never require rebuilding layouts.',
      },
    ],
    image: '/images/work-digital.jpg',
    imageAlt:
      'Matte charcoal laptop resting on a carved warm ivory travertine plinth against a deep emerald wall.',
    seo: {
      title: 'Arc Digital — Web & Software Development',
      description:
        'Custom Next.js websites, web applications, CMS architecture, and technical SEO engineering by Emerald Arc Creative.',
    },
  },
  {
    slug: 'ui-ux-design',
    number: '03',
    division: 'Arc Experience',
    name: 'UI/UX Design',
    headline: 'Interfaces shaped around how people actually decide.',
    shortDescription:
      'User flows, wireframes, interactive prototypes, and scalable design systems that remove friction across websites and digital products.',
    intro:
      'Every unclear button, cramped mobile screen, or confusing form costs attention and trust. Arc Experience balances structural clarity with refined art direction so digital journeys feel effortless from first click to final action.',
    outcomes: [
      'Clearer user journeys that guide visitors toward meaningful action',
      'Reduced development rework through validated prototypes and specs',
      'Reusable design systems that keep future screens visually consistent',
      'WCAG 2.2 AA accessibility built directly into component decisions',
    ],
    deliverables: [
      {
        title: 'UX Audits & Information Architecture',
        description:
          'Heuristic evaluation of existing flows, sitemap restructuring, and prioritised usability improvements.',
      },
      {
        title: 'Wireframing & User Flows',
        description:
          'Low-fidelity structural blueprints clarifying content priority, navigation, and edge cases early.',
      },
      {
        title: 'High-Fidelity Interface Design',
        description:
          'Editorial web and product UI crafted across desktop, tablet, and mobile breakpoints.',
      },
      {
        title: 'Interactive Prototypes',
        description:
          'Clickable Figma flows built for stakeholder review and real user testing before engineering starts.',
      },
      {
        title: 'Design Systems & Tokens',
        description:
          'Documented typography scales, colour tokens, states, and component variants ready for development.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Flow Mapping',
        detail:
          'We map entry points, decision barriers, and conversion goals for every core user task.',
      },
      {
        step: '02',
        title: 'Prototype & Refine',
        detail:
          'Interactive layouts are reviewed across desktop and mobile sizes to catch friction before build.',
      },
      {
        step: '03',
        title: 'Developer Handoff',
        detail:
          'Annotated specs covering hover, focus, loading, empty, error, and responsive states.',
      },
    ],
    idealFor: [
      'Product teams launching new web or SaaS interfaces',
      'Organisations experiencing high drop-off on key forms',
      'Growing brands uniting multiple tools under one design system',
    ],
    faqs: [
      {
        question: 'Can you redesign an existing product without rebuilding it from scratch?',
        answer:
          'Yes. We regularly begin with a targeted UX audit and phased interface refresh focused on the highest-impact journeys first.',
      },
      {
        question: 'Do you hand designs directly to our engineering team?',
        answer:
          'Yes. Every engagement includes clean Figma component libraries, token definitions, and clear interaction documentation.',
      },
    ],
    image: '/images/work-ux.jpg',
    imageAlt:
      'Slim matte tablet and smartphone displaying structured wireframe layouts on pale sage limestone.',
    seo: {
      title: 'Arc Experience — UI/UX Design & Design Systems',
      description:
        'UX research, wireframes, responsive interface design, prototypes, and accessible design systems from Emerald Arc Creative.',
    },
  },
  {
    slug: 'digital-marketing',
    number: '04',
    division: 'Arc Marketing',
    name: 'Digital Marketing & Social',
    headline: 'Visibility built on clear strategy, not loud noise.',
    shortDescription:
      'Search strategy, editorial social media management, campaign direction, and conversion-focused content aligned with your brand.',
    intro:
      'Publishing without positioning wastes both budget and credibility. Arc Marketing connects your visual identity and website with deliberate search, content, and social execution built to attract qualified enquiries over time.',
    outcomes: [
      'Consistent brand voice across social, search, and campaign touchpoints',
      'Structured content calendars grounded in real audience questions',
      'Stronger alignment between traffic sources and landing page messaging',
      'Transparent reporting tied to meaningful actions rather than vanity metrics',
    ],
    deliverables: [
      {
        title: 'Channel & Content Strategy',
        description:
          'Clear audience definition, messaging pillars, channel prioritisation, and editorial cadence.',
      },
      {
        title: 'Search & On-Page SEO Guidance',
        description:
          'Keyword intent mapping, service page structures, metadata drafting, and internal linking plans.',
      },
      {
        title: 'Social Media Direction & Management',
        description:
          'Art-directed templates, copywriting, scheduling frameworks, and cohesive visual grids.',
      },
      {
        title: 'Campaign Creative & Landing Alignment',
        description:
          'Coordinated paid and organic campaign assets paired directly with conversion-ready web pages.',
      },
      {
        title: 'Analytics & Consent-First Measurement',
        description:
          'Clean goal tracking implemented only after appropriate user cookie consent is granted.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Positioning & Audit',
        detail:
          'We review current visibility, messaging gaps, and competitor tone before shaping a plan.',
      },
      {
        step: '02',
        title: 'Campaign Execution',
        detail:
          'Cohesive copy, visual creative, and landing flows produced under one shared direction.',
      },
      {
        step: '03',
        title: 'Review & Refine',
        detail:
          'Structured reporting highlighting what holds attention, drives qualified enquiries, and merits investment.',
      },
    ],
    idealFor: [
      'B2B and service brands looking to sustain consistent visibility',
      'Companies launching a new website or refreshed identity',
      'Teams tired of disconnected freelancers posting off-brand content',
    ],
    faqs: [
      {
        question: 'Do you guarantee specific ranking positions or ad returns?',
        answer:
          'No honest agency can guarantee search rankings or revenue. We commit to disciplined strategy, transparent execution, and clear reporting around real commercial indicators.',
      },
      {
        question: 'Can Arc Marketing collaborate with our in-house team?',
        answer:
          'Yes. We regularly establish the content strategy, templates, and creative direction that in-house marketers run day to day.',
      },
    ],
    image: '/images/work-marketing.jpg',
    imageAlt:
      'Editorial lookbook spreads laid asymmetrically on warm ivory concrete with natural leaf shadows.',
    seo: {
      title: 'Arc Marketing — Digital Marketing & Social Media',
      description:
        'Strategic digital marketing, SEO planning, editorial social media management, and campaign creative from Emerald Arc Creative.',
    },
  },
  {
    slug: 'content-motion',
    number: '05',
    division: 'Arc Motion',
    name: 'Video, Content & Motion',
    headline: 'Purposeful movement that sharpens how your brand speaks.',
    shortDescription:
      'Editorial video editing, brand showreels, product visual storytelling, and restrained motion graphics engineered for modern screens.',
    intro:
      'Thoughtful motion communicates craft in seconds. Arc Motion handles video editing, pacing, typographic animation, and short-form content production so your brand carries the same visual authority in motion as it does in print and on the web.',
    outcomes: [
      'Crisp, platform-adapted video assets ready for web, social, and pitches',
      'Restrained motion graphics anchored directly in your identity guidelines',
      'Cohesive visual pacing that earns attention without loud gimmicks',
      'Lightweight web-ready exports protecting page speed and clarity',
    ],
    deliverables: [
      {
        title: 'Brand Films & Edit Direction',
        description:
          'Narrative pacing, colour grading direction, sound balancing, and crisp finishing cuts.',
      },
      {
        title: 'Motion Identity Systems',
        description:
          'Logo stings, typographic title cards, lower thirds, and transition rules built for reuse.',
      },
      {
        title: 'Product & Launch Clips',
        description:
          'Clean feature showcases, UI walkthrough animations, and editorial campaign teasers.',
      },
      {
        title: 'Social Cutdowns & Formatting',
        description:
          'Purpose-framed deliverables optimised for 16:9 web headers, 4:5 feeds, and 9:16 stories.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Script & Storyboard',
        detail:
          'Key frames, message rhythm, and format requirements aligned before editing begins.',
      },
      {
        step: '02',
        title: 'Edit & Motion Craft',
        detail:
          'Typography, pacing, sound cues, and colour grading shaped into one unified cut.',
      },
      {
        step: '03',
        title: 'Multi-Format Delivery',
        detail:
          'Web-optimised, broadcast, and social-ready exports accompanied by reusable motion templates.',
      },
    ],
    idealFor: [
      'Brands elevating website hero sections and launch campaigns',
      'Product companies explaining complex offerings clearly',
      'Teams turning raw footage into refined, on-brand edits',
    ],
    faqs: [
      {
        question: 'Can you edit footage we already filmed in-house?',
        answer:
          'Yes. Many engagements involve taking raw interviews, product clips, or event footage and shaping them into polished, brand-aligned edits.',
      },
      {
        question: 'Will motion assets slow down our website?',
        answer:
          'We deliver properly compressed web formats alongside static poster frames and always respect reduced-motion accessibility preferences.',
      },
    ],
    image: '/images/work-motion.jpg',
    imageAlt:
      'Fluted glass prism refracting warm gold light against a deep emerald velvet studio backdrop.',
    seo: {
      title: 'Arc Motion — Video Editing, Content & Motion Graphics',
      description:
        'Editorial video editing, motion identity systems, product clips, and social cutdowns from Emerald Arc Creative.',
    },
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'kestrel-architectural-identity',
    number: '01',
    title: 'Kestrel Architectural Materials',
    division: 'Arc Identity',
    divisionSlug: 'brand-identity',
    label: 'Concept Study',
    sector: 'Architecture & Materials',
    year: '2026',
    summary:
      'An editorial identity system exploration pairing blind-debossed tactile stationery with disciplined geometric typography for a fictional architectural stone supplier.',
    challenge:
      'Material suppliers frequently rely on cluttered catalogue templates that flatten the physical quality of their samples. The brief explored how a restrained visual language could elevate sample boxes, specification binders, and digital touchpoints.',
    direction:
      'Anchored in deep mineral green, unbleached cotton stock, and fine brass drafting accents, the system uses cropped diagonal cuts inspired by quarried stone planes.',
    execution: [
      'Developed primary wordmark rules and responsive monochrome stamp marks.',
      'Specified blind-deboss print finishes and rigid sample box proportions.',
      'Created a specification-sheet typographic grid with clear tabular measurements.',
    ],
    deliverables: [
      'Visual Identity System',
      'Print Stationery Specification',
      'Sample Box Art Direction',
      'Brand Guidelines Draft',
    ],
    image: '/images/work-identity.jpg',
    imageAlt:
      'Blind-debossed warm ivory stationery, deep emerald rigid box, and brass ruler flat-lay.',
    accentTone: 'emerald',
    featured: true,
    disclosureNote:
      'Internal concept study created to demonstrate Arc Identity direction and craft. Not a commissioned client project.',
  },
  {
    slug: 'meridian-commerce-platform',
    number: '02',
    title: 'Meridian Studio Platform',
    division: 'Arc Digital',
    divisionSlug: 'web-development',
    label: 'Concept Study',
    sector: 'Design & Architecture',
    year: '2026',
    summary:
      'A modular web architecture study exploring fast editorial publishing, structured project filtering, and accessible enquiry workflows using Next.js and headless CMS patterns.',
    challenge:
      'Creative studios often struggle with visually ambitious websites that become slow to load and fragile for internal editors to maintain over time.',
    direction:
      'Balanced generous negative space and asymmetric editorial grids with disciplined semantic markup, responsive image ratios, and strict contrast ratios.',
    execution: [
      'Architected reusable App Router page templates with typed data boundaries.',
      'Built keyboard-accessible filtering, breadcrumbs, and validated enquiry flows.',
      'Structured SEO metadata, canonical paths, and JSON-LD schema generation.',
    ],
    deliverables: [
      'Next.js Architecture Blueprint',
      'Component System & Tokens',
      'Headless CMS Schema Model',
      'SEO & Accessibility Baseline',
    ],
    image: '/images/work-digital.jpg',
    imageAlt:
      'Charcoal laptop displaying an architectural light grid resting on a travertine plinth.',
    accentTone: 'charcoal',
    featured: true,
    disclosureNote:
      'Internal concept study demonstrating Arc Digital engineering standards. No fabricated performance claims or client metrics.',
  },
  {
    slug: 'solis-booking-experience',
    number: '03',
    title: 'Solis Hospitality Journey',
    division: 'Arc Experience',
    divisionSlug: 'ui-ux-design',
    label: 'Concept Study',
    sector: 'Hospitality & Travel',
    year: '2026',
    summary:
      'A mobile-first UI/UX interface study reimagining multi-step discovery and booking flows with calm hierarchy and zero visual clutter.',
    challenge:
      'Booking journeys routinely overwhelm visitors with competing alerts, dense modal forms, and inconsistent mobile touch targets.',
    direction:
      'Stripped the flow down to four clear decision steps supported by calm typography, explicit progress markers, and instant inline validation feedback.',
    execution: [
      'Mapped core mobile and tablet booking paths from arrival to confirmation.',
      'Created component state matrices covering default, focus, loading, and error states.',
      'Maintained comfortable touch target dimensions across compact phone viewports.',
    ],
    deliverables: [
      'UX Flow Architecture',
      'Wireframe System',
      'Responsive UI Studies',
      'Component State Specs',
    ],
    image: '/images/work-ux.jpg',
    imageAlt:
      'Tablet and smartphone displaying structured minimalist wireframes on honed sage limestone.',
    accentTone: 'sage',
    featured: true,
    disclosureNote:
      'Internal concept study demonstrating Arc Experience UX and interface craft. Fictional brand concept.',
  },
  {
    slug: 'verve-editorial-campaign',
    number: '04',
    title: 'Alder Botanical Monograph',
    division: 'Arc Marketing',
    divisionSlug: 'digital-marketing',
    label: 'Concept Study',
    sector: 'Lifestyle & Retail',
    year: '2026',
    summary:
      'An art-directed campaign and editorial content framework designed to unite print lookbooks, organic search articles, and social storytelling.',
    challenge:
      'Brands frequently separate print art direction from day-to-day digital marketing, creating jarring tonal shifts across customer touchpoints.',
    direction:
      'Built a unified seasonal editorial narrative where campaign photography, search-led journal essays, and social carousels draw from one coherent style guide.',
    execution: [
      'Authored messaging pillars and quarterly editorial content rhythm.',
      'Structured art direction notes pairing natural daylight photography with calm copy.',
      'Defined landing page alignment checklist connecting campaigns to conversion.',
    ],
    deliverables: [
      'Content Strategy Framework',
      'Campaign Lookbook Direction',
      'Editorial Calendar Model',
      'Channel Guidelines',
    ],
    image: '/images/work-marketing.jpg',
    imageAlt:
      'Linen-bound editorial lookbook spreads arranged on warm ivory concrete with leaf shadow.',
    accentTone: 'ivory',
    featured: true,
    disclosureNote:
      'Internal concept study demonstrating Arc Marketing campaign direction. No simulated campaign performance numbers.',
  },
  {
    slug: 'nocturne-glass-motion',
    number: '05',
    title: 'Atelier Glass Motion Study',
    division: 'Arc Motion',
    divisionSlug: 'content-motion',
    label: 'Concept Study',
    sector: 'Objects & Lighting',
    year: '2026',
    summary:
      'A lighting, pacing, and motion identity exploration demonstrating restrained editorial rhythm for product launch films and web hero loops.',
    challenge:
      'High-speed edits and loud visual effects often drown out the quiet materiality of finely crafted objects.',
    direction:
      'Focused on fluted glass refraction, deliberate camera tempo, warm brass highlights, and disciplined typographic title cards matched to brand proportions.',
    execution: [
      'Explored lighting setups and surface textures on deep matte backdrops.',
      'Developed title card entrance timing synced with subtle easing curves.',
      'Prepared aspect-ratio guidance for web hero, feed, and vertical story cutdowns.',
    ],
    deliverables: [
      'Motion Direction Treatment',
      'Lighting & Visual Frame Study',
      'Title Card Timing Specs',
      'Export Format Matrix',
    ],
    image: '/images/work-motion.jpg',
    imageAlt:
      'Fluted glass prism refracting warm gold light against a deep emerald velvet backdrop.',
    accentTone: 'emerald',
    featured: false,
    disclosureNote:
      'Internal concept study illustrating Arc Motion direction. Not a commissioned commercial film.',
  },
  {
    slug: 'corbel-advisory-system',
    number: '06',
    title: 'Corbel Advisory Rebrand Architecture',
    division: 'Arc Identity',
    divisionSlug: 'brand-identity',
    label: 'Concept Study',
    sector: 'Professional Services',
    year: '2026',
    summary:
      'A typographic and editorial layout study exploring how independent advisory firms can communicate technical rigour without generic corporate clichés.',
    challenge:
      'Financial and operational consultancies frequently default to identical stock photography and muted blue templates that blur together.',
    direction:
      'Substituted decorative filler with bold typographic pacing, structured rule grids, quiet tabular indexing, and disciplined white-space hierarchy.',
    execution: [
      'Established editorial report covers, briefing layouts, and pitch deck grids.',
      'Documented digital contrast pairs across light paper and dark emerald bands.',
      'Outlined naming architecture for practice groups and publication series.',
    ],
    deliverables: [
      'Typographic Grid System',
      'Report & Deck Templates',
      'Tone of Voice Guide',
      'Digital Colour Matrix',
    ],
    image: null,
    imageAlt: 'Typographic editorial system composition for Corbel Advisory concept study.',
    accentTone: 'charcoal',
    featured: false,
    disclosureNote:
      'Internal concept study presented as an intentional typographic showcase. Replace with commissioned client visuals as projects ship.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discovery & Alignment',
    durationNote: 'Week 1',
    summary:
      'We begin by listening closely — unpacking your commercial objectives, audience realities, current friction points, and constraints.',
    details: [
      'Structured kickoff conversation and written brief review',
      'Audit of existing brand assets, website, or product flows',
      'Alignment on scope, decision makers, milestones, and deliverables',
    ],
    outputs: ['Project brief confirmation', 'Sitemap or creative scope', 'Schedule & checkpoints'],
  },
  {
    number: '02',
    title: 'Strategy & Direction',
    durationNote: 'Week 1–2',
    summary:
      'Before pixels or code, we define the structure: positioning, messaging hierarchy, user journeys, and technical architecture.',
    details: [
      'Information architecture and page-level content planning',
      'Creative territory exploration grounded in audience clarity',
      'Technical stack, CMS schema, and integration boundary decisions',
    ],
    outputs: ['Approved creative direction', 'Structural wireframes / flows', 'Technical specification'],
  },
  {
    number: '03',
    title: 'Design & Craft',
    durationNote: 'Weeks 2–4',
    summary:
      'Your brand, interface, and content take shape inside one coordinated studio — ensuring typography, imagery, and interaction agree with one another.',
    details: [
      'Responsive desktop, tablet, and mobile interface compositions',
      'Identity systems, guidelines, campaign assets, or motion cuts',
      'Focused feedback rounds tied to clear decision checkpoints',
    ],
    outputs: ['High-fidelity designs', 'Interactive prototype', 'Asset & style specifications'],
  },
  {
    number: '04',
    title: 'Engineering & Production',
    durationNote: 'Weeks 4–6',
    summary:
      'Approved work moves into clean, maintainable production — combining semantic code, validated forms, SEO fundamentals, and accessibility checks.',
    details: [
      'Modular Next.js / TypeScript implementation with responsive layouts',
      'Server-side validation, spam protection, and CMS integration setup',
      'Cross-device testing, contrast review, and Core Web Vitals checks',
    ],
    outputs: ['Production-ready build', 'SEO & metadata verification', 'QA checklist review'],
  },
  {
    number: '05',
    title: 'Launch & Stewardship',
    durationNote: 'Handover & beyond',
    summary:
      'We launch carefully, transfer full documentation and ownership, and remain available when you need ongoing refinement or campaign support.',
    details: [
      'Final redirect, robots, sitemap, and environment configuration checks',
      'Clear handover guide covering editing, forms, and future expansion',
      'Optional retainer partnerships across marketing, motion, and web updates',
    ],
    outputs: ['Launch sign-off', 'Documentation & asset pack', 'Optional ongoing support plan'],
  },
];

export const WHY_EMERALD_ARC = [
  {
    number: '01',
    title: 'One connected direction',
    description:
      'Brand, UX, engineering, marketing, and motion sit inside one coordinated studio so nothing gets lost in translation between separate vendors.',
  },
  {
    number: '02',
    title: 'Editorial craft with engineering discipline',
    description:
      'A refined visual system means little if it loads slowly or breaks on mobile. We treat typography, performance, and maintainability with equal seriousness.',
  },
  {
    number: '03',
    title: 'Commercial clarity over trend chasing',
    description:
      'Every layout, headline, and interaction serves a clear purpose: helping qualified buyers understand your value and feel confident reaching out.',
  },
  {
    number: '04',
    title: 'Transparent scope and honest reporting',
    description:
      'Clear deliverables, straightforward communication, and realistic expectations — with zero inflated metrics, hidden retainers, or black-box handovers.',
  },
];

export const INDUSTRIES_SERVED = [
  {
    name: 'Architecture & Built Environment',
    detail: 'Studios, developers, interior practices, and material suppliers.',
  },
  {
    name: 'Professional & Advisory Services',
    detail: 'Consultancies, legal firms, financial advisors, and specialist agencies.',
  },
  {
    name: 'Technology & Digital Products',
    detail: 'B2B software teams, SaaS startups, and engineering-led platforms.',
  },
  {
    name: 'Design-Led Retail & Hospitality',
    detail: 'Independent makers, boutique venues, and considered consumer brands.',
  },
  {
    name: 'Health, Education & Cultural Organisations',
    detail: 'Accessible digital experiences built for clarity and lasting trust.',
  },
  {
    name: 'Agency White-Label Partners',
    detail: 'Creative directors and studios seeking dependable overflow delivery.',
  },
];

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: 'Do we need to hire all five Arc divisions at once?',
    answer:
      'No. You can engage a single division — such as Arc Identity for a rebrand or Arc Digital for a website build — or combine divisions when you want one cohesive team guiding strategy through launch.',
  },
  {
    question: 'How are projects scoped and priced?',
    answer:
      'Every engagement is scoped against clear deliverables, decision checkpoints, and realistic timelines. After reviewing your brief through our Start a Project form, we prepare a transparent written proposal with no surprise add-ons.',
  },
  {
    question: 'Can you work with our existing copy, branding, or development team?',
    answer:
      'Yes. We regularly collaborate alongside internal founders, marketers, and engineers, slotting cleanly into existing workflows or handling specific stages end to end.',
  },
  {
    question: 'Are the portfolio pieces shown on this site client work or concepts?',
    answer:
      'Every project is clearly labelled. Where a piece is an internal concept study created to demonstrate our direction and engineering standards, we explicitly disclose that on both the portfolio card and case study page.',
  },
  {
    question: 'How do we start a conversation about a project?',
    answer:
      'Complete our four-step enquiry brief on the Start a Project page, or send a short note through Contact. We respond with honest feedback on fit, scope, and suggested next steps.',
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'why-fragmented-vendors-dilute-brand-trust',
    title: 'Why fragmented vendors quietly dilute brand trust',
    category: 'Brand Strategy',
    publishedAt: '2026-03-14',
    readTime: '5 min read',
    excerpt:
      'When identity, website, copy, and social campaigns are built in isolation, buyers feel the seams long before they read your credentials.',
    authorRole: 'Emerald Arc Editorial',
    sections: [
      {
        heading: 'The hidden cost of handoff friction',
        paragraphs: [
          'Most growing businesses do not intend to build a fragmented digital presence. It happens incrementally: a freelancer creates the logo, a separate contractor builds the website from a template, another team manages social posts, and a fourth produces launch video.',
          'Each specialist may do competent work individually. Yet without a single creative and technical direction holding the parts together, customers experience subtle contradictions at every step.',
        ],
      },
      {
        heading: 'Where consistency actually matters',
        paragraphs: [
          'Brand coherence is not about repeating the same graphic trick everywhere. It is about making sure your tone, hierarchy, spacing, and responsiveness carry equal care from first search result through final enquiry confirmation.',
        ],
        bullets: [
          'A visual system documented for real digital breakpoints, not just print slides.',
          'Messaging written before page wireframes are locked.',
          'Web components built directly from shared colour, spacing, and type tokens.',
          'Campaign creative anchored in the exact landing page the visitor reaches.',
        ],
      },
      {
        heading: 'Building in connected stages',
        paragraphs: [
          'Combining strategy, design, and engineering under one roof reduces rework and protects momentum — especially during launches where timing and clarity matter most.',
        ],
      },
    ],
    takeaway:
      'Treat your identity, website, content, and motion as one interconnected system rather than disconnected line items.',
  },
  {
    slug: 'editorial-restraint-in-modern-web-design',
    title: 'Editorial restraint: designing agency websites that stay credible',
    category: 'UI/UX & Web',
    publishedAt: '2026-02-22',
    readTime: '4 min read',
    excerpt:
      'Why clear typography, balanced negative space, and honest structure outlast decorative gradients and short-lived visual trends.',
    authorRole: 'Emerald Arc Editorial',
    sections: [
      {
        heading: 'Clarity outperforms spectacle',
        paragraphs: [
          'Scroll through ten agency websites and a familiar pattern emerges: heavy neon glows, floating cards, aggressive scroll hijacking, and loud promises unsupported by evidence.',
          'Restraint takes more discipline. When decorative clutter is removed, typography, proportion, contrast, and wording have nowhere to hide — and prospective clients can immediately tell how carefully you think.',
        ],
      },
      {
        heading: 'Practical principles for durable web interfaces',
        paragraphs: [
          'Strong editorial websites earn confidence by helping visitors read, compare, and take action comfortably across every device size.',
        ],
        bullets: [
          'Set a clear reading measure and disciplined responsive type scale.',
          'Use hairline rules and generous spacing instead of nesting boxes inside boxes.',
          'Keep animations subtle, fast, and respectful of reduced-motion preferences.',
          'Check contrast ratios across both light paper and dark anchor sections.',
        ],
      },
    ],
    takeaway:
      'Every visual element on a commercial website should either clarify the message, support navigation, or guide an honest decision.',
  },
  {
    slug: 'preparing-a-useful-project-brief',
    title: 'How to prepare a project brief that saves weeks of back-and-forth',
    category: 'Process',
    publishedAt: '2026-01-30',
    readTime: '6 min read',
    excerpt:
      'You do not need a forty-page RFP to start well. Five clear answers give creative and technical teams everything needed to quote accurately.',
    authorRole: 'Emerald Arc Editorial',
    sections: [
      {
        heading: 'Start with the problem, not a checklist of features',
        paragraphs: [
          'The most productive kickoff conversations focus on what needs to change for your business — whether that is sharpening positioning, simplifying enquiries, or unifying multiple services under one roof.',
        ],
      },
      {
        heading: 'Five details that make scoping straightforward',
        paragraphs: [
          'Sharing concise answers to the points below allows an agency to respond with realistic guidance instead of vague ranges.',
        ],
        bullets: [
          'Primary business objective and what a successful launch looks like.',
          'Who your buyers are and what questions they ask before enquiring.',
          'Which divisions or capabilities are definitely in scope today.',
          'Honest timing constraints, such as events, funding milestones, or seasons.',
          'An indicative budget band so proposals match real commercial scale.',
        ],
      },
    ],
    takeaway:
      'A clear one-page brief beats a vague wishlist every time — it protects your budget, schedule, and creative outcome.',
  },
];

export const PACKAGES: PackageTier[] = [
  {
    number: '01',
    name: 'Foundation Sprint',
    audience: 'Early-stage ventures and focused refreshes',
    summary:
      'Clarify how your business looks and speaks online with a tight, foundational scope designed for confident launch readiness.',
    divisionsIncluded: ['Arc Identity', 'Arc Experience'],
    scope: [
      'Core visual identity or system refinement',
      'Typography, palette, and digital usage rules',
      'Single key landing page UX and visual direction',
      'Structured handover kit for immediate use',
    ],
    engagementFormat: 'Fixed-scope project · Quoted after discovery',
    ctaLabel: 'Discuss Foundation Sprint',
    ctaHref: '/start-a-project',
  },
  {
    number: '02',
    name: 'Digital Flagship',
    audience: 'Established brands building a commercial web presence',
    summary:
      'A connected brand, UX, and engineering engagement delivering a fast, maintainable multi-page website built to convert enquiries.',
    divisionsIncluded: ['Arc Identity', 'Arc Experience', 'Arc Digital'],
    scope: [
      'Brand alignment and editorial web direction',
      'Responsive multi-page UI/UX design across breakpoints',
      'Custom Next.js build with CMS-ready content structure',
      'Validated forms, SEO metadata, and WCAG 2.2 AA baseline',
    ],
    engagementFormat: 'Phased milestone engagement · Quoted after scoping',
    ctaLabel: 'Discuss Digital Flagship',
    ctaHref: '/start-a-project',
  },
  {
    number: '03',
    name: 'Connected Studio Partner',
    audience: 'Growing teams needing ongoing creative and technical momentum',
    summary:
      'Dedicated multidisciplinary capacity across web updates, campaign creative, social direction, and motion assets under one roof.',
    divisionsIncluded: ['Arc Digital', 'Arc Marketing', 'Arc Motion'],
    scope: [
      'Monthly priority roadmap across agreed divisions',
      'Ongoing website enhancements and landing page builds',
      'Campaign creative, content planning, and social templates',
      'Video cutdowns and reusable motion assets',
    ],
    engagementFormat: 'Flexible retainer · Tailored to cadence',
    ctaLabel: 'Enquire About Partnership',
    ctaHref: '/start-a-project',
  },
];

/**
 * Populate strictly with verified, attributable client testimonials.
 * Intentionally kept empty until real client quotes are approved.
 */
export const TESTIMONIALS: TestimonialItem[] = [];
