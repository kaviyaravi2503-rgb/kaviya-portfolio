export type InquiryServiceOption =
  | 'AI Agent Development'
  | 'AI Automation'
  | 'Website Development'
  | 'E-commerce'
  | 'AI Application'
  | 'Other';

export type ProjectKind = 'built' | 'concept';

export type ProjectFilter = 'all' | 'built' | 'concept';

export interface StudioService {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  inquiryService: InquiryServiceOption;
  accentColor: 'blue' | 'violet' | 'indigo' | 'purple';
}

export interface StudioProject {
  id: string;
  index: string;
  title: string;
  kind: ProjectKind;
  kindLabel: string;
  category: string;
  summary: string;
  problem: string;
  architecture: string;
  workflowSteps: string[];
  techStack: string[];
  visualType:
    | 'video-speech'
    | 'trading-agent'
    | 'email-automation'
    | 'voice-assistant'
    | 'business-billing'
    | 'ai-saas'
    | 'digital-agency'
    | 'ecommerce';
  inquiryService: InquiryServiceOption;
}

export interface FounderProfile {
  name: string;
  role: string;
  studioTagline: string;
  location: string;
  email: string;
  phone: string;
  summary: string;
  education: {
    degree: string;
    institution: string;
    period: string;
    score: string;
  }[];
  internship: {
    role: string;
    company: string;
    highlights: string[];
  };
  certifications: {
    title: string;
    issuer: string;
  }[];
  academicFoundations: {
    title: string;
    stack: string;
    summary: string;
  }[];
  skillGroups: {
    group: string;
    items: string[];
  }[];
  languages: string[];
}

export const INQUIRY_SERVICES: InquiryServiceOption[] = [
  'AI Agent Development',
  'AI Automation',
  'Website Development',
  'E-commerce',
  'AI Application',
  'Other',
];

export const BUDGET_OPTIONS: string[] = [
  'Under $500',
  '$500 – $1,500',
  '$1,500 – $3,500',
  '$3,500+',
  "Let's Discuss Scope",
];

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'ai-agent-development',
    index: '01.',
    title: 'AI Agent Development',
    tagline: 'Goal-directed LLM agents with structured tool execution',
    description:
      'Design and engineering of custom autonomous AI agents and multi-step reasoning pipelines tailored to your operational workflows.',
    deliverables: [
      'Custom AI agents',
      'Multi-agent workflows',
      'Tool calling & structured prompt orchestration',
      'Context-aware decision pipelines',
    ],
    inquiryService: 'AI Agent Development',
    accentColor: 'blue',
  },
  {
    id: 'ai-workflow-automation',
    index: '02.',
    title: 'AI Workflow Automation',
    tagline: 'Connected systems that eliminate repetitive manual operations',
    description:
      'End-to-end automation pipelines linking email, data streams, webhooks, and third-party APIs for reliable daily execution.',
    deliverables: [
      'n8n automation',
      'Gmail automation',
      'Business workflow automation',
      'Data processing workflows',
      'API integrations',
    ],
    inquiryService: 'AI Automation',
    accentColor: 'violet',
  },
  {
    id: 'website-development',
    index: '03.',
    title: 'Website Development',
    tagline: 'Fast, responsive interfaces engineered for conversion & clarity',
    description:
      'Modern responsive web architecture covering brand presence, interactive portfolios, landing pages, and online storefronts.',
    deliverables: [
      'Business websites',
      'Portfolio websites',
      'Landing pages',
      'Responsive web applications',
      'E-commerce websites',
      'Modern frontend development',
    ],
    inquiryService: 'Website Development',
    accentColor: 'indigo',
  },
  {
    id: 'ai-powered-applications',
    index: '04.',
    title: 'AI-Powered Applications',
    tagline: 'Interactive software interfaces built around multimodal AI',
    description:
      'Full-stack web applications integrating conversational intelligence, voice synthesis, transcription, and domain-specific utility tools.',
    deliverables: [
      'AI chatbots',
      'AI assistants',
      'Speech-to-text applications',
      'Text-to-speech applications',
      'AI-powered business tools',
    ],
    inquiryService: 'AI Application',
    accentColor: 'purple',
  },
];

export const STUDIO_PROJECTS: StudioProject[] = [
  {
    id: 'video-text-speech-converter',
    index: '01',
    title: 'AI Video to Text & Speech Converter',
    kind: 'built',
    kindLabel: 'Built Project',
    category: 'Multimodal AI Application',
    summary:
      'Extracts audio from uploaded video content, transcribes spoken dialogue into clean editable text, and synthesizes natural voice output.',
    problem:
      'Content creators and learners often need fast written transcripts and re-voiced audio tracks from raw video files without switching across disconnected tools.',
    architecture:
      'Modular media processing pipeline pairing audio extraction, speech-to-text transcription, text refinement, and text-to-speech audio generation inside a single web workflow.',
    workflowSteps: [
      'Ingest video input and isolate clean audio stream',
      'Run speech-to-text transcription with timestamped segment output',
      'Clean and format transcript text for readability or translation',
      'Synthesize spoken audio track via text-to-speech engine',
    ],
    techStack: ['Python', 'Speech-to-Text', 'Text-to-Speech', 'Web Interface', 'Media Processing'],
    visualType: 'video-speech',
    inquiryService: 'AI Application',
  },
  {
    id: 'hang-seng-trading-sentiment',
    index: '02',
    title: 'Hang Seng AI Trading Sentiment Agent',
    kind: 'built',
    kindLabel: 'Built Project',
    category: 'Agentic AI Research',
    summary:
      'An agentic market sentiment analyzer focused on Hang Seng index news and commentary, summarizing directional signals into structured briefings.',
    problem:
      'Tracking fast-moving financial headlines around the Hang Seng index requires synthesizing multi-source sentiment quickly and consistently.',
    architecture:
      'Multi-step agent workflow that gathers market text inputs, scores bullish/bearish/neutral sentiment signals via LLM reasoning, and formats an actionable summary.',
    workflowSteps: [
      'Collect Hang Seng market headlines and commentary feeds',
      'Extract ticker/sector entities and sentiment polarity via agent prompts',
      'Aggregate weighted sentiment indicators across recent news windows',
      'Output concise structured sentiment report with reasoning notes',
    ],
    techStack: ['Python', 'Agentic AI', 'LLM Reasoning', 'Sentiment Analysis', 'Prompt Design'],
    visualType: 'trading-agent',
    inquiryService: 'AI Agent Development',
  },
  {
    id: 'ai-email-reply-automation',
    index: '03',
    title: 'AI Email Reply Automation',
    kind: 'built',
    kindLabel: 'Built Project',
    category: 'Workflow Automation',
    summary:
      'Automated Gmail workflow that classifies incoming messages, extracts context, and drafts or dispatches context-aware replies through n8n.',
    problem:
      'High volumes of routine inbox inquiries slow down response times and create manual triage overhead.',
    architecture:
      'Event-driven n8n automation connecting Gmail triggers, LLM intent classification, draft generation, and rule-based routing.',
    workflowSteps: [
      'Trigger workflow automatically on incoming Gmail thread',
      'Classify intent, urgency, and sender context with AI node',
      'Generate tailored reply draft aligned with response guidelines',
      'Route for review or automated follow-up based on confidence rules',
    ],
    techStack: ['n8n', 'Gmail API', 'LLM Prompting', 'JSON Webhooks', 'Workflow Routing'],
    visualType: 'email-automation',
    inquiryService: 'AI Automation',
  },
  {
    id: 'ai-voice-assistant',
    index: '04',
    title: 'AI Voice Assistant',
    kind: 'built',
    kindLabel: 'Built Project',
    category: 'Conversational Voice AI',
    summary:
      'Interactive voice-first assistant combining real-time speech recognition, LLM reasoning, and spoken audio responses for hands-free task execution.',
    problem:
      'Text-only chat interfaces create friction when users want fast, conversational spoken interaction with an AI assistant.',
    architecture:
      'Low-latency voice loop linking microphone capture, speech-to-text decoding, stateful LLM prompt context, and text-to-speech playback.',
    workflowSteps: [
      'Capture user voice prompt through browser or mic stream',
      'Convert spoken audio into structured text query',
      'Process intent and generate concise conversational response',
      'Deliver spoken reply with visual listening and speaking states',
    ],
    techStack: ['Python', 'Speech Recognition', 'LLM APIs', 'Text-to-Speech', 'Conversational UI'],
    visualType: 'voice-assistant',
    inquiryService: 'AI Application',
  },
  {
    id: 'business-billing-application',
    index: '05',
    title: 'Business Billing Application',
    kind: 'built',
    kindLabel: 'Built Project',
    category: 'Full-Stack Web Software',
    summary:
      'Structured billing and invoicing web tool supporting itemized line entries, tax calculations, customer records, and printable invoice output.',
    problem:
      'Small businesses often rely on error-prone manual spreadsheets to calculate totals, taxes, and customer billing histories.',
    architecture:
      'Relational SQL-backed web application with clean CRUD operations, automated subtotal/tax math, and searchable invoice history.',
    workflowSteps: [
      'Create or select customer profile and invoice metadata',
      'Add line items with automated quantity, discount, and tax math',
      'Persist finalized invoice records in normalized database tables',
      'Search past invoices and export clean printable statements',
    ],
    techStack: ['HTML / CSS', 'JavaScript', 'SQL', 'CRUD Architecture', 'Responsive UI'],
    visualType: 'business-billing',
    inquiryService: 'Website Development',
  },
  {
    id: 'ai-saas-landing-concept',
    index: '06',
    title: 'AI SaaS Landing Page',
    kind: 'concept',
    kindLabel: 'Website Concept',
    category: 'Concept Design',
    summary:
      'Concept product showcase for an AI developer platform featuring interactive workflow previews, clear pricing tiers, and conversion-focused hierarchy.',
    problem:
      'Demonstrating how complex AI capabilities can be presented with crisp visual hierarchy and zero visual clutter for technical buyers.',
    architecture:
      'Modular landing page system designed around clear value framing, interactive capability tabs, and responsive dark-surface UI components.',
    workflowSteps: [
      'Hero proposition with immediate product visual anchor',
      'Interactive feature switcher demonstrating AI pipeline stages',
      'Transparent pricing comparison and FAQ accordion',
      'Single-focus trial & demo request flow',
    ],
    techStack: ['React', 'Tailwind CSS', 'Motion', 'Responsive Layout', 'UI Concept'],
    visualType: 'ai-saas',
    inquiryService: 'Website Development',
  },
  {
    id: 'digital-agency-website-concept',
    index: '07',
    title: 'Digital Agency Website',
    kind: 'concept',
    kindLabel: 'Website Concept',
    category: 'Concept Design',
    summary:
      'Editorial studio web concept combining bold display typography, interactive project showcases, and structured service engagement flows.',
    problem:
      'Exploring an intentional dark editorial layout system suited for modern engineering and creative digital studios.',
    architecture:
      'Asymmetric grid composition with smooth section transitions, interactive hover depth cards, and mobile-first navigation architecture.',
    workflowSteps: [
      'Editorial hero statement with clean 3-zone navigation',
      'Asymmetric bento grid highlighting studio disciplines',
      'Case-study drawer pattern for deep project storytelling',
      'Direct project scoping inquiry section',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', '3D Card Depth', 'UI Concept'],
    visualType: 'digital-agency',
    inquiryService: 'Website Development',
  },
  {
    id: 'ecommerce-website-concept',
    index: '08',
    title: 'E-commerce Website',
    kind: 'concept',
    kindLabel: 'Website Concept',
    category: 'Concept Design',
    summary:
      'Modern storefront concept featuring category filtering, product quick-view specs, interactive cart drawer state, and mobile-friendly checkout UX.',
    problem:
      'Designing a clean, high-clarity online shopping experience that balances visual product storytelling with fast cart interaction.',
    architecture:
      'Component-driven storefront layout with filterable catalog grid, variant selectors, and persistent slide-over cart summary.',
    workflowSteps: [
      'Curated hero collection with direct category entry points',
      'Filterable product grid with instant variant & price preview',
      'Slide-over cart drawer with live quantity and subtotal math',
      'Streamlined mobile-ready checkout flow',
    ],
    techStack: ['React', 'Tailwind CSS', 'Cart State UX', 'Responsive Grid', 'UI Concept'],
    visualType: 'ecommerce',
    inquiryService: 'E-commerce',
  },
];

export const FOUNDER_PROFILE: FounderProfile = {
  name: 'Kaviya R.',
  role: 'Agentic AI Engineer + Website Developer',
  studioTagline:
    'We engineer intelligent AI solutions, automate workflows, and build scalable digital experiences.',
  location: 'Ariyalur, Tamil Nadu, India',
  email: 'kaviyaravi2503@gmail.com',
  phone: '8220751944',
  summary:
    'Motivated B.Tech Information Technology graduate with a strong foundation in Python, agentic AI, workflow automation, and AI-assisted web development. Through hands-on academic builds, an intensive full-stack internship, and specialized agentic AI programs, I design practical AI systems and modern websites for growing ideas and businesses.',
  education: [
    {
      degree: 'B.Tech, Information Technology',
      institution: 'Dhanalakshmi Srinivasan Engineering College, Perambalur',
      period: '2023 – 2026',
      score: 'CGPA: 7.89',
    },
    {
      degree: 'Diploma, Computer Science Engineering',
      institution: 'Dhanalakshmi Srinivasan Polytechnic College, Perambalur',
      period: '2020 – 2023',
      score: 'Percentage: 85%',
    },
  ],
  internship: {
    role: 'Full Stack Development Intern',
    company: 'Winz Tech, Chennai',
    highlights: [
      'Built across frontend interfaces, backend logic, and database connectivity for functional web modules.',
      'Worked on real-time development workflows from requirement analysis to implementation and testing.',
      'Identified and resolved application bugs to improve system stability and user experience.',
      'Collaborated with mentors and peers to deliver modules within project timelines.',
    ],
  },
  certifications: [
    {
      title: 'Agentic AI Certification Course',
      issuer: 'Specialized Agentic Systems Program',
    },
    {
      title: 'AI Web Development Certification Program',
      issuer: 'Growth Scraper',
    },
  ],
  academicFoundations: [
    {
      title: 'Student Management System',
      stack: 'HTML · CSS · PHP · MySQL',
      summary:
        'Designed a normalized MySQL schema and PHP CRUD backend with server-side validation and searchable student records.',
    },
    {
      title: 'AI-Powered Career Development Platform',
      stack: 'HTML · CSS · JavaScript',
      summary:
        'Built an interactive recommendation interface mapping user skills and interests to tailored career paths with dynamic DOM updates.',
    },
  ],
  skillGroups: [
    {
      group: 'Agentic AI',
      items: [
        'AI Agents',
        'Multi-Step Agent Workflows',
        'Tool Use & Function Calling',
        'Prompt Design for Agents',
        'LLM-Based Task Automation',
      ],
    },
    {
      group: 'Web Development & AI Integration',
      items: [
        'AI-Powered Web Applications',
        'Integrating LLM APIs',
        'AI Chat & Recommendation Features',
        'Responsive Frontend Engineering',
        'Deployment & UI Systems',
      ],
    },
    {
      group: 'Programming & Databases',
      items: [
        'Python (Scripting & AI/LLM APIs)',
        'Java (OOP & Problem Solving)',
        'SQL (JOIN, GROUP BY, Subqueries, Normalization)',
        'HTML, CSS, JavaScript, React',
      ],
    },
  ],
  languages: ['Tamil', 'English'],
};
