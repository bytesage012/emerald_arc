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
    name: 'Brand identity and graphic design',
    headline: 'Brand identity design people can recognise and trust',
    shortDescription:
      'A distinctive identity your customers can recognise, applied consistently everywhere.',
    intro:
      'Your brand is what people remember before and after they speak to you. We help you decide what it should say, then design how it looks everywhere it appears.',
    problemTitle: 'Is this you?',
    problemStatement:
      'You are launching and need an identity. Your business has outgrown its logo. Your flyers, website and social pages look like three different companies.',
    ctaLabel: 'Discuss your brand',
    outcomes: [
      'A clear positioning and visual direction across every touchpoint',
      'A complete logo and identity system, not just a single mark',
      'Consistent typography, colour, and layout rules teams can follow',
      'Print-ready and digital brand collateral ready to launch',
    ],
    deliverables: [
      {
        title: 'Brand strategy and positioning',
        description:
          'Clarifying what your business stands for, who it speaks to, and how it should be remembered.',
      },
      {
        title: 'Logo design',
        description:
          'Primary lockup, secondary marks, responsive icon variants, and monochrome rules.',
      },
      {
        title: 'Colour and typography systems',
        description:
          'Accessible palette pairings and disciplined font scales designed for both screen and print.',
      },
      {
        title: 'Brand guidelines',
        description:
          'Practical rules covering spacing, imagery, logo usage, and visual consistency.',
      },
      {
        title: 'Social media graphics & presentations',
        description:
          'Cohesive templates, decks, company profiles, and campaign creative ready for daily use.',
      },
      {
        title: 'Print collateral & packaging',
        description:
          'Brochures, business cards, advertising creative, and packaging direction built to the core system.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Learn and align',
        detail:
          'We learn about your business and audience, then agree a clear creative direction.',
      },
      {
        step: '02',
        title: 'Design and refine',
        detail:
          'We design identity concepts and refine the chosen route across real touchpoints.',
      },
      {
        step: '03',
        title: 'Handover with guidance',
        detail:
          'We hand over master files for print and screen with practical guidance on using them.',
      },
    ],
    idealFor: [
      'Businesses launching and needing a complete identity',
      'Growing companies that have outgrown their original logo',
      'Teams whose flyers, website, and social pages look disconnected',
    ],
    faqs: [
      {
        question: 'What is the difference between a logo and a brand identity?',
        answer:
          'A logo is one mark. An identity is the full system of colour, type, imagery, voice and rules around it.',
      },
      {
        question: 'Can you refresh my current brand?',
        answer:
          'Yes. We keep what still works and improve what does not.',
      },
      {
        question: 'What files will I receive?',
        answer:
          'Formats for print and screen are listed in your proposal, along with ownership terms.',
      },
    ],
    image: '/images/work-identity.jpg',
    imageAlt:
      'Blind-debossed warm ivory stationery system beside a deep emerald linen box and brass ruler.',
    seo: {
      title: 'Branding Agency in Nigeria | Emerald Arc Creative',
      description:
        'Brand strategy, logo design, visual identity and graphic design that help your business look clear, credible and consistent.',
    },
  },
  {
    slug: 'web-development',
    number: '02',
    division: 'Arc Digital',
    name: 'Website and software development',
    headline: 'Website design and development built to work for your business',
    shortDescription:
      'Responsive websites, online stores and custom applications built around your goals.',
    intro:
      'A website should explain what you do, earn trust and make the next step obvious. We design and build sites and software around that job.',
    problemTitle: 'Technology chosen for the job',
    problemStatement:
      'We work with HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, Node.js and PHP. We recommend what suits your needs and budget, and explain why in plain language.',
    ctaLabel: 'Start your website',
    outcomes: [
      'Responsive layouts tested across phones, tablets, and desktops',
      'Functional and browser testing before handover',
      'Basic security measures and performance optimisation',
      'Clear handover notes and optional post-launch support',
    ],
    deliverables: [
      {
        title: 'Business websites',
        description:
          'New company websites and thoughtful redesigns structured to explain your offer and convert enquiries.',
      },
      {
        title: 'Landing pages',
        description:
          'Focused campaign pages built to support product launches, offers, and advertising.',
      },
      {
        title: 'E-commerce stores',
        description:
          'Online stores complete with catalogue, cart, checkout, and order management.',
      },
      {
        title: 'Custom software & web apps',
        description:
          'Web applications, dashboards, SaaS MVPs, API integrations, back ends, and databases.',
      },
      {
        title: 'Technology stack',
        description:
          'HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, Node.js, and PHP matched to your goals.',
      },
      {
        title: 'Care & maintenance',
        description:
          'Ongoing maintenance, performance work, and troubleshooting under an agreed support plan.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Scope and stack',
        detail:
          'We recommend the right platform and structure for your needs and budget, explained in plain language.',
      },
      {
        step: '02',
        title: 'Design and build',
        detail:
          'Responsive pages, clean semantic code, functional testing, and basic security checks built in.',
      },
      {
        step: '03',
        title: 'Launch and handover',
        detail:
          'Performance optimisation, browser checks, clear handover notes, and optional ongoing support.',
      },
    ],
    idealFor: [
      'Businesses launching or redesigning a company website',
      'Retailers needing a dependable e-commerce store',
      'Teams building web apps, dashboards, or SaaS MVPs',
    ],
    faqs: [
      {
        question: 'How long does a website take?',
        answer:
          'It depends on the number of pages, features and how quickly content arrives. Your proposal sets out the timeline.',
      },
      {
        question: 'Can you redesign my existing site?',
        answer:
          'Yes, including a plan to protect pages that already get search traffic.',
      },
      {
        question: 'Do you provide support after launch?',
        answer:
          'Yes, under an agreed support plan.',
      },
    ],
    image: '/images/work-digital.jpg',
    imageAlt:
      'Matte charcoal laptop resting on a carved warm ivory travertine plinth against a deep emerald wall.',
    seo: {
      title: 'Website Design Company in Nigeria | Emerald Arc',
      description:
        'Business websites, e-commerce stores, web apps and SaaS MVPs built to be responsive, fast and easy to use.',
    },
  },
  {
    slug: 'ui-ux-design',
    number: '03',
    division: 'Arc Experience',
    name: 'UI/UX design',
    headline: 'UI/UX design that feels clear from the first click',
    shortDescription:
      'Clear interfaces that help people find what they need and take action.',
    intro:
      'When people cannot work out what to do, they leave. We design journeys and interfaces that help them move with confidence.',
    problemTitle: 'Our approach',
    problemStatement:
      'Understand the users and the goal. Map the journey. Test the structure with simple wireframes. Design the interface. Prototype, review and hand over to developers.',
    ctaLabel: 'Improve your product',
    outcomes: [
      'Clear user journeys that reduce confusion and drop-off',
      'Validated structure tested through wireframes and prototypes',
      'Consistent interfaces powered by reusable design systems',
      'Clean developer handoff files ready to build',
    ],
    deliverables: [
      {
        title: 'User journey mapping',
        description:
          'Mapping how visitors move through your website or product to reach key actions.',
      },
      {
        title: 'Wireframes',
        description:
          'Simple structural blueprints to test layout logic and priorities before visual polish.',
      },
      {
        title: 'Interactive prototypes',
        description:
          'Clickable flows that let stakeholders test and review real interactions early.',
      },
      {
        title: 'Website and mobile app interfaces',
        description:
          'Clean, responsive screens crafted for clarity, hierarchy, and ease of use.',
      },
      {
        title: 'Dashboards & design systems',
        description:
          'Structured data views and reusable component libraries that keep products consistent.',
      },
      {
        title: 'Usability reviews & redesigns',
        description:
          'Practical reviews that pinpoint friction in existing products and prioritise fixes.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Understand and map',
        detail:
          'Understand the users and the goal, then map the journey clearly.',
      },
      {
        step: '02',
        title: 'Wireframe and design',
        detail:
          'Test the structure with simple wireframes, then design the interface.',
      },
      {
        step: '03',
        title: 'Prototype and hand over',
        detail:
          'Prototype, review and hand over organised files to developers.',
      },
    ],
    idealFor: [
      'Product teams designing websites, apps, or dashboards',
      'Organisations experiencing friction in key customer flows',
      'Teams wanting design files ready for in-house developers',
    ],
    faqs: [
      {
        question: 'What is the difference between UI and UX?',
        answer:
          'UX is how the product works for someone. UI is what they see and touch.',
      },
      {
        question: 'Can you design without building?',
        answer:
          'Yes. We can deliver design files your developers can use.',
      },
      {
        question: 'Can you review an existing product?',
        answer:
          'Yes. A usability review identifies friction and suggests priorities.',
      },
    ],
    image: '/images/work-ux.jpg',
    imageAlt:
      'Slim matte tablet and smartphone displaying structured wireframe layouts on pale sage limestone.',
    seo: {
      title: 'UI/UX Design Agency in Nigeria | Emerald Arc',
      description:
        'UX research, wireframes, prototypes and interface design for websites, mobile apps and dashboards that feel easy to use.',
    },
  },
  {
    slug: 'digital-marketing',
    number: '04',
    division: 'Arc Marketing',
    name: 'Digital marketing and social media',
    headline: 'Digital marketing and social media management with a plan',
    shortDescription:
      'Planned, consistent communication that builds visibility.',
    intro:
      'Posting whenever you find time is not a strategy. We help you decide what to say, who it is for, where to say it and how to tell whether it is working.',
    problemTitle: 'Paid advertising',
    problemStatement:
      'We can manage paid campaigns once budget, account access and measurement are agreed. Advertising spend is separate from our fee unless your proposal says otherwise.',
    ctaLabel: 'Plan your marketing',
    outcomes: [
      'Clear content planning instead of ad-hoc posting',
      'Consistent brand voice across social channels and campaigns',
      'Steady search engine optimisation fundamentals over time',
      'Honest performance reporting tied to agreed goals',
    ],
    deliverables: [
      {
        title: 'Social media strategy & management',
        description:
          'Structured channel strategy, account management, and consistent visual direction.',
      },
      {
        title: 'Content calendars & scheduling',
        description:
          'Planned editorial calendars, captions, and timely scheduling across platforms.',
      },
      {
        title: 'Community management',
        description:
          'Thoughtful day-to-day engagement keeping your brand responsive and on voice.',
      },
      {
        title: 'Search engine optimisation',
        description:
          'On-page structure, helpful content direction, and ongoing search improvements.',
      },
      {
        title: 'Campaign planning & ad creative',
        description:
          'Coordinated campaign concepts, messaging, and creative assets ready to publish.',
      },
      {
        title: 'Performance reporting',
        description:
          'Clear, honest summaries showing what happened and what to improve next.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Plan the message',
        detail:
          'Decide what to say, who it is for, and which channels deserve your focus.',
      },
      {
        step: '02',
        title: 'Publish consistently',
        detail:
          'Run calendars, creative, SEO updates, and agreed campaigns with steady discipline.',
      },
      {
        step: '03',
        title: 'Measure and report',
        detail:
          'Review progress against sensible goals and report plainly on what is working.',
      },
    ],
    idealFor: [
      'Businesses tired of posting inconsistently without a plan',
      'Brands launching new websites, products, or identities',
      'Teams seeking honest SEO and campaign support',
    ],
    faqs: [
      {
        question: 'Can you guarantee followers, sales or a top Google position?',
        answer:
          'No. No honest agency controls platforms or search results. We agree sensible goals, do the work and report what happens.',
      },
      {
        question: 'How soon will I see results?',
        answer:
          'It varies with your starting point, market and budget. Search work usually takes months, not days.',
      },
      {
        question: 'Who owns my accounts?',
        answer:
          'You do. We work with the access you grant.',
      },
    ],
    image: '/images/work-marketing.jpg',
    imageAlt:
      'Editorial lookbook spreads laid asymmetrically on warm ivory concrete with natural leaf shadows.',
    seo: {
      title: 'Social Media & Digital Marketing Agency Nigeria',
      description:
        'Social media management, SEO, content planning and campaigns that help your business communicate consistently.',
    },
  },
  {
    slug: 'content-motion',
    number: '05',
    division: 'Arc Motion',
    name: 'Content and motion',
    headline: 'Video editing and motion graphics that move your message',
    shortDescription:
      'Video, animation and written content that brings your message to life.',
    intro:
      'We turn ideas and raw footage into content that is clear, well paced and made for the platform where people will watch it.',
    problemTitle: 'Built for where people watch',
    problemStatement:
      'Our core service is editing and motion — shaping short-form clips, YouTube videos, podcasts, explainers, and written storytelling so every piece earns attention.',
    ctaLabel: 'Create with us',
    outcomes: [
      'Clear, well-paced video tailored to each platform format',
      'Reusable motion graphics aligned to your visual identity',
      'Long recordings repurposed into multiple short clips and captions',
      'Consistent creative direction across scripts, copy, and edits',
    ],
    deliverables: [
      {
        title: 'Reels, TikTok & YouTube editing',
        description:
          'Short-form and long-form edits shaped for clarity, pacing, and platform framing.',
      },
      {
        title: 'Promo, product & ad videos',
        description:
          'Promotional, product, advertising, and explainer videos built around your message.',
      },
      {
        title: 'Podcast editing & repurposing',
        description:
          'Clean episode edits plus clipped highlights, captions, and graphics from one recording.',
      },
      {
        title: 'Logo & text animation',
        description:
          'Restrained logo animations, kinetic titles, and lower thirds ready for reuse.',
      },
      {
        title: 'Animated explainers & digital ads',
        description:
          'Motion graphics that simplify ideas and support campaigns across web and social.',
      },
      {
        title: 'Content direction & copywriting',
        description:
          'Ideas, calendars, creative direction, captions, copywriting, and brand storytelling.',
      },
    ],
    processHighlights: [
      {
        step: '01',
        title: 'Direction and structure',
        detail:
          'Agree ideas, formats, and narrative flow before editing begins.',
      },
      {
        step: '02',
        title: 'Edit and animate',
        detail:
          'Combine footage, pacing, typography, motion, and captions into one cohesive piece.',
      },
      {
        step: '03',
        title: 'Review and export',
        detail:
          'Refine within agreed revisions and deliver platform-ready files.',
      },
    ],
    idealFor: [
      'Brands turning raw footage or podcasts into steady content',
      'Companies explaining products through clear video and motion',
      'Teams needing consistent short-form and YouTube editing',
    ],
    faqs: [
      {
        question: 'Do you film as well as edit?',
        answer:
          'Our core service is editing and motion. Ask us about filming for your project.',
      },
      {
        question: 'Can one video become several pieces?',
        answer:
          'Yes. A long recording can often supply short clips, captions and graphics.',
      },
      {
        question: 'How many revisions are included?',
        answer:
          'The number is stated in your proposal.',
      },
    ],
    image: '/images/work-motion.jpg',
    imageAlt:
      'Fluted glass prism refracting warm gold light against a deep emerald velvet studio backdrop.',
    seo: {
      title: 'Video Editing & Motion Graphics Agency | Emerald Arc',
      description:
        'Short-form video, YouTube editing, explainers, product videos, podcasts and motion graphics for businesses and brands.',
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

export const HOME_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Learn your goals, audience, and constraints before planning.',
  },
  {
    number: '02',
    title: 'Plan',
    summary: 'Agree scope, timeline, deliverables, and roles clearly in writing.',
  },
  {
    number: '03',
    title: 'Create',
    summary: 'Design, write, build, and produce across coordinated disciplines.',
  },
  {
    number: '04',
    title: 'Check',
    summary: 'Test, review internally, and gather consolidated client feedback.',
  },
  {
    number: '05',
    title: 'Deliver',
    summary: 'Hand over finished assets, documentation, and follow-up support.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discovery',
    durationNote: 'Stage 01',
    summary: 'Learn your goals and constraints.',
    whatWeDo: 'Learn your goals and constraints',
    whatYouDo: 'Share your challenge',
    details: ['Understand business objectives, audience, and timeline constraints'],
    outputs: ['Discovery notes & alignment'],
  },
  {
    number: '02',
    title: 'Planning',
    durationNote: 'Stage 02',
    summary: 'Define scope, timeline and roles.',
    whatWeDo: 'Define scope, timeline and roles',
    whatYouDo: 'Confirm priorities',
    details: ['Map deliverables, milestones, and decision makers'],
    outputs: ['Draft scope & project plan'],
  },
  {
    number: '03',
    title: 'Agreement',
    durationNote: 'Stage 03',
    summary: 'Send proposal, price and terms.',
    whatWeDo: 'Send proposal, price and terms',
    whatYouDo: 'Approve in writing and pay the deposit',
    details: ['Confirm revision limits, ownership terms, and payment schedule'],
    outputs: ['Signed proposal & deposit'],
  },
  {
    number: '04',
    title: 'Onboarding',
    durationNote: 'Stage 04',
    summary: 'Set up the project workspace and kickoff.',
    whatWeDo: 'Set up the project',
    whatYouDo: 'Provide files and access',
    details: ['Collect brand assets, copy, credentials, and references'],
    outputs: ['Ready-to-start workspace'],
  },
  {
    number: '05',
    title: 'Execution',
    durationNote: 'Stage 05',
    summary: 'Create and build against the agreed plan.',
    whatWeDo: 'Create and build',
    whatYouDo: 'Answer questions promptly',
    details: ['Design, development, marketing, or motion production'],
    outputs: ['Work-in-progress deliverables'],
  },
  {
    number: '06',
    title: 'Quality check',
    durationNote: 'Stage 06',
    summary: 'Test and review internally before presentation.',
    whatWeDo: 'Test and review internally',
    whatYouDo: 'Nothing yet',
    details: ['Internal QA, responsive testing, and polish review'],
    outputs: ['QA-checked draft'],
  },
  {
    number: '07',
    title: 'Client review',
    durationNote: 'Stage 07',
    summary: 'Present the work clearly for structured review.',
    whatWeDo: 'Present the work',
    whatYouDo: 'Send consolidated feedback',
    details: ['Walk through key decisions and capture clear feedback'],
    outputs: ['Consolidated feedback list'],
  },
  {
    number: '08',
    title: 'Revisions',
    durationNote: 'Stage 08',
    summary: 'Make agreed changes within the proposal limit.',
    whatWeDo: 'Make agreed changes',
    whatYouDo: 'Confirm them',
    details: ['Refine work according to approved scope and revision rounds'],
    outputs: ['Approved final version'],
  },
  {
    number: '09',
    title: 'Delivery',
    durationNote: 'Stage 09',
    summary: 'Hand over files and notes upon final approval.',
    whatWeDo: 'Hand over files and notes',
    whatYouDo: 'Approve and settle the balance',
    details: ['Release final assets, handover documentation, and access'],
    outputs: ['Master files & handover notes'],
  },
  {
    number: '10',
    title: 'Follow-up',
    durationNote: 'Stage 10',
    summary: 'Check in and advise after launch.',
    whatWeDo: 'Check in and advise',
    whatYouDo: 'Tell us how it went',
    details: ['Gather feedback and discuss optional ongoing support'],
    outputs: ['Post-launch check-in'],
  },
];

export const WHY_EMERALD_ARC = [
  {
    number: '01',
    title: 'Creativity meets technology.',
    description:
      'How something looks and how it works are planned together.',
  },
  {
    number: '02',
    title: 'Flexible by design.',
    description:
      'Start with one project, combine services or work with us every month.',
  },
  {
    number: '03',
    title: 'Clear from the start.',
    description:
      'Scope, price, timeline and revisions are agreed before work begins.',
  },
  {
    number: '04',
    title: 'Built around your objective.',
    description:
      'Every decision should have a purpose you can understand.',
  },
];

export const INDUSTRIES_SERVED = [
  { name: 'Technology and SaaS', detail: 'Product teams, platforms, and digital startups.' },
  { name: 'Real estate', detail: 'Developers, agencies, and property brands.' },
  { name: 'Professional services', detail: 'Advisory firms, consultants, and legal practices.' },
  { name: 'Education', detail: 'Schools, academies, and learning platforms.' },
  { name: 'Hospitality', detail: 'Hotels, dining, venues, and travel brands.' },
  { name: 'Fashion and lifestyle', detail: 'Independent labels and visual consumer brands.' },
  { name: 'Health and wellness', detail: 'Clinics, practices, and wellbeing businesses.' },
  { name: 'E-commerce', detail: 'Online stores and direct-to-consumer brands.' },
  { name: 'Personal brands', detail: 'Consultants and founders building authority.' },
];

export const SERVICES_OVERVIEW_FAQS: FaqItem[] = [
  {
    question: 'Can I hire you for just one service?',
    answer: 'Yes. Many needs start with a single project.',
  },
  {
    question: 'How much will it cost?',
    answer:
      'It depends on scope, complexity and timing. We give you a written quote after discovery.',
  },
  {
    question: 'Do you work outside Nigeria?',
    answer:
      'Yes. We work remotely with businesses in other markets, using email and video calls.',
  },
];

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: 'Can I hire you for just one service?',
    answer: 'Yes. Many needs start with a single project.',
  },
  {
    question: 'How much will it cost?',
    answer:
      'It depends on scope, complexity and timing. We give you a written quote after discovery.',
  },
  {
    question: 'Do you work outside Nigeria?',
    answer:
      'Yes. We work remotely with businesses in other markets, using email and video calls.',
  },
  {
    question: 'Are the portfolio pieces shown on this site client work or concepts?',
    answer:
      'Every project is clearly labelled. Self-initiated concepts are explicitly marked so you always know what is a client project and what is a concept study.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Tell us about your project in four short steps through our Start a project form, or send a brief message on Contact.',
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'website-checklist-for-small-businesses',
    title: 'A small business website checklist: 7 things to get right',
    category: 'Websites',
    publishedAt: '2026-12-01',
    readTime: '4 min read',
    excerpt:
      'Check your small business website for clear messaging, mobile use, speed, trust signals and easy contact.',
    authorRole: 'Emerald Arc Editorial',
    sections: [
      {
        heading: '1. Say what you do immediately.',
        paragraphs: [
          'A visitor should understand your offer, who it is for and what to do next from the first screen. Replace vague slogans with plain words.',
        ],
      },
      {
        heading: '2. Design for phones.',
        paragraphs: [
          'Open every page on a real phone. Text should be readable without zooming, and buttons easy to tap.',
        ],
      },
      {
        heading: '3. Keep it fast.',
        paragraphs: [
          'Compress images and remove features nobody uses. Test on mobile data, not only office Wi-Fi. Google’s PageSpeed Insights can point out problems.',
        ],
      },
      {
        heading: '4. Give each service its own page.',
        paragraphs: [
          'One page per service helps visitors find answers and gives search engines a clear subject.',
        ],
      },
      {
        heading: '5. Show honest proof.',
        paragraphs: [
          'Use real work, real photographs and testimonials you have permission to publish.',
        ],
      },
      {
        heading: '6. Make contact easy.',
        paragraphs: [
          'Put contact options where people expect them, keep forms short and test them regularly.',
        ],
      },
      {
        heading: '7. Look after it.',
        paragraphs: [
          'Update information, renew your domain, keep software patched and check which pages bring enquiries.',
        ],
      },
    ],
    takeaway: 'Need a second opinion? Talk to us about your website.',
  },
  {
    slug: 'why-fragmented-vendors-dilute-brand-trust',
    title: 'Why fragmented vendors quietly dilute brand trust',
    category: 'Branding',
    publishedAt: '2026-11-14',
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
    ],
    takeaway:
      'Treat your identity, website, content, and motion as one interconnected system rather than disconnected line items.',
  },
  {
    slug: 'editorial-restraint-in-modern-web-design',
    title: 'Editorial restraint: designing agency websites that stay credible',
    category: 'Design',
    publishedAt: '2026-10-22',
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
];

export const PACKAGE_AREAS = [
  {
    number: '01',
    area: 'Brand',
    href: '/start-a-project?service=brand-identity',
    tiers: [
      { name: 'Starter', detail: 'logo, colour, type, basic identity.' },
      { name: 'Identity', detail: 'logo system, guidelines, graphics, selected materials.' },
      { name: 'Complete', detail: 'discovery, positioning, identity, guidelines, collateral.' },
    ],
  },
  {
    number: '02',
    area: 'Website',
    href: '/start-a-project?service=web-development',
    tiers: [
      { name: 'Landing page', detail: 'one responsive page and contact.' },
      { name: 'Business', detail: 'multiple pages, forms, basic SEO.' },
      { name: 'E-commerce', detail: 'catalogue, cart, checkout, orders.' },
      { name: 'Custom', detail: 'applications and integrations.' },
    ],
  },
  {
    number: '03',
    area: 'Social',
    href: '/start-a-project?service=digital-marketing',
    tiers: [
      { name: 'Starter', detail: 'planning, graphics, captions, scheduling.' },
      { name: 'Growth', detail: 'adds calendar, short videos, publishing, reporting.' },
      { name: 'Complete', detail: 'adds strategy, account and community management.' },
    ],
  },
  {
    number: '04',
    area: 'Design',
    href: '/start-a-project?service=ui-ux-design',
    tiers: [
      {
        name: 'Flexible options',
        detail:
          'Single projects, monthly bundles, social subscriptions, corporate and campaign materials.',
      },
    ],
  },
  {
    number: '05',
    area: 'Video',
    href: '/start-a-project?service=content-motion',
    tiers: [
      {
        name: 'Flexible options',
        detail:
          'Short-form bundles, YouTube editing, promos, monthly editing, motion graphics.',
      },
    ],
  },
];

export const PACKAGES: PackageTier[] = [];

/**
 * Populate strictly with verified, attributable client testimonials.
 * Intentionally kept empty until real client quotes are approved.
 */
export const TESTIMONIALS: TestimonialItem[] = [];
