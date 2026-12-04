export const CONTACT_EMAIL = 'bim@vrimae.com'; // Configurable contact email

export type ProjectCategory =
  | 'All'
  | 'AI & RAG'
  | 'Computer Vision'
  | 'Full-Stack / Data';

export type ArchitectureKey =
  | 'vrimae'
  | 'market-vision'
  | 'crypto-bot'
  | 'financial-rag';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'repo';
}

export interface Project {
  id: string;
  rfcNumber: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: string;
  summary: string;
  problem: string;
  architectureKey: ArchitectureKey;
  architectureSummary: string;
  metrics: ProjectMetric[];
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
}

export interface ProofItem {
  value: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: 'Startup' | 'Remote International' | 'Education';
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface StackGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export const PROFILE = {
  name: 'Bim Darmawa',
  brand: 'bim.darmawa',
  statusBadge:
    'Open to Remote AI, Data & CV Internships · Malaysia & Singapore (GMT+7)',
  headline:
    'Building practical AI, Computer Vision & Data systems that ship.',
  bio: 'Informatics student at Universitas Kristen Satya Wacana (UKSW) and Co-Founder of Vrimae. Focused on real-time vision pipelines, hybrid RAG architectures, and production data engineering.',
  links: {
    github: 'https://github.com/bimbim-po',
    linkedin: 'https://www.linkedin.com/in/bim-darmawa',
    vrimae: 'https://vrimae.com',
    cv: '/Bim_Darmawa_CV.pdf',
    email: CONTACT_EMAIL,
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & RAG',
  'Computer Vision',
  'Full-Stack / Data',
];

export const PROOF_STRIP: ProofItem[] = [
  { value: 'Vrimae ERP', label: 'Live AI POS for SMEs' },
  { value: '+7.14%', label: 'Test detections via CLAHE' },
  { value: '3D LiDAR QC', label: 'Remote intl. annotation' },
  { value: 'GMT+7 (WIB)', label: '1 hr offset to MY / SG' },
];

export const PROJECTS: Project[] = [
  {
    id: 'vrimae-ai-erp',
    rfcNumber: 'RFC-01',
    title: 'Vrimae — AI ERP & POS',
    category: 'Full-Stack / Data',
    status: 'Live Product · Co-Founder',
    summary:
      'Production AI-powered ERP and point-of-sale SaaS for Indonesian SMEs, unifying multi-outlet inventory, POS checkout, and Gemini-assisted operational workflows.',
    problem:
      'Local SMEs struggle with fragmented spreadsheets, stock drift across branches, and manual daily reconciliation that obscure cashflow and reorder timing.',
    architectureKey: 'vrimae',
    architectureSummary:
      'Next.js & React web client -> Node.js service APIs -> Supabase/PostgreSQL transactional store -> Gemini API operational assistant -> Playwright E2E QA regression suite.',
    metrics: [
      { label: 'Deployment', value: 'Live Production' },
      { label: 'Role', value: 'Co-Founder' },
      { label: 'Data Layer', value: 'Supabase PostgreSQL' },
      { label: 'Verification', value: 'Playwright QA' },
    ],
    highlights: [
      'Designed multi-tenant PostgreSQL schemas on Supabase for inventory movements, POS transactions, and SKU tracking.',
      'Integrated Gemini API workflows to assist SME operators with catalog insights and operational summaries.',
      'Automated critical checkout and stock-mutation paths with Playwright end-to-end QA suites before releases.',
    ],
    stack: [
      'Next.js',
      'React',
      'Node.js',
      'Supabase/PostgreSQL',
      'Gemini API',
      'Playwright QA',
    ],
    links: [{ label: 'Live Product', url: 'https://vrimae.com', kind: 'live' }],
  },
  {
    id: 'traditional-market-vision',
    rfcNumber: 'RFC-02',
    title: 'Traditional Market Vision',
    category: 'Computer Vision',
    status: 'Live Demo',
    summary:
      'Real-time computer vision pipeline for crowded traditional markets combining YOLOv11s detection, CLAHE illumination normalization, ByteTrack unique IDs, and ROI polygon filtering.',
    problem:
      'Dense traditional market footage exhibits harsh shadows, heavy pedestrian occlusion, and overlapping stalls that degrade detection recall and inflate naive frame-by-frame counts.',
    architectureKey: 'market-vision',
    architectureSummary:
      'Video stream -> OpenCV CLAHE preprocessing (+7.14% test detections) -> YOLOv11s (5 classes) -> ByteTrack unique ID association -> ROI polygon filtering & analytics UI.',
    metrics: [
      { label: 'Val mAP@0.50', value: '0.468 (Ep 45/70)' },
      { label: 'Test mAP@0.50', value: '0.443' },
      { label: 'CLAHE Gain', value: '+7.14% detections' },
      { label: 'Classes', value: '5 market entities' },
    ],
    highlights: [
      'Trained YOLOv11s for 70 epochs with best checkpoint at epoch 45 reaching Val mAP@0.50 = 0.468 and Test mAP@0.50 = 0.443.',
      'Applied CLAHE preprocessing in OpenCV to recover low-contrast regions, yielding +7.14% more test detections.',
      'Combined ByteTrack unique counting with ROI polygon filtering across 5 classes: seller, customer, cart, scale, and vegetables.',
    ],
    stack: ['YOLOv11s', 'OpenCV', 'ByteTrack', 'Python', 'Cloudflare Pages'],
    links: [
      {
        label: 'Live Demo',
        url: 'https://traditionalmarket.pages.dev',
        kind: 'live',
      },
      {
        label: 'GitHub Repo',
        url: 'https://github.com/bimbim-po/TraditionalMarketDetection',
        kind: 'repo',
      },
    ],
  },
  {
    id: 'agentic-crypto-signal-bot',
    rfcNumber: 'RFC-03',
    title: 'Agentic Crypto Signal Bot',
    category: 'AI & RAG',
    status: 'Private Repo',
    summary:
      'Modular Python BTC/ETH signal system separating deterministic multi-timeframe quantitative triggers from an LLM macro/sentiment risk-veto layer with SQLite auditability.',
    problem:
      'Autonomous LLM agents frequently fabricate numeric thresholds, while rigid rule-only signal scripts stay blind to breaking macro news and sudden sentiment shifts.',
    architectureKey: 'crypto-bot',
    architectureSummary:
      'Market candles -> Deterministic triggers (1H CUSUM, 4H ADX, EMA-20/50, ATR, volume) -> LLM risk-veto gate (qwen-flash + RSS + Fear & Greed) -> SQLite (decisions.db) & Telegram alerts.',
    metrics: [
      { label: 'Pairs', value: 'BTC & ETH' },
      { label: 'Quant Core', value: '1H CUSUM · 4H ADX' },
      { label: 'Risk Veto', value: 'qwen-flash + RSS' },
      { label: 'Telemetry', value: 'SQLite decisions.db' },
    ],
    highlights: [
      'Isolated deterministic quantitative triggers (1H CUSUM, 4H ADX, EMA-20/50, ATR, volume) from generative reasoning so entry math remains reproducible.',
      'Built an LLM risk-veto layer powered by qwen-flash, RSS macro feeds, and Fear & Greed context to block adverse regime entries.',
      'Logged every signal evaluation, veto state, and market snapshot in SQLite (decisions.db) with instant Telegram alert dispatch.',
    ],
    stack: [
      'Python',
      'SQLite',
      'LLM API',
      'Hyperliquid API',
      'Telegram Bot',
    ],
    links: [],
  },
  {
    id: 'financial-report-hybrid-rag',
    rfcNumber: 'RFC-04',
    title: 'Financial Report Hybrid RAG',
    category: 'AI & RAG',
    status: 'In Progress',
    summary:
      'Hybrid retrieval-augmented generation pipeline for financial filings combining table-preserving PDF parsing, pgvector + tsvector Reciprocal Rank Fusion (RRF), and strict page citations.',
    problem:
      'Naive PDF text splitting corrupts multi-column balance sheets, while vector-only search misses exact accounting identifiers and multi-year entity constraints.',
    architectureKey: 'financial-rag',
    architectureSummary:
      'Annual PDFs -> pymupdf4llm table-aware parser -> Supabase pgvector + tsvector Hybrid Search (RRF, company/year filters) -> Gemini API synthesis with strict page citations -> Streamlit & 30-Q Recall@5 evals.',
    metrics: [
      { label: 'Parser', value: 'pymupdf4llm' },
      { label: 'Search', value: 'pgvector + tsvector (RRF)' },
      { label: 'Evaluation', value: '30-Q Recall@5' },
      { label: 'Citations', value: 'Strict page-level' },
    ],
    highlights: [
      'Parsed dense financial statements with pymupdf4llm to retain markdown table fidelity and attach company/year metadata.',
      'Fused Supabase pgvector dense retrieval and PostgreSQL tsvector lexical search via Reciprocal Rank Fusion (RRF) with metadata filters.',
      'Evaluated retrieval quality on a 30-question Recall@5 benchmark and surfaced strict page-cited Gemini API responses in Streamlit.',
    ],
    stack: [
      'Python',
      'pymupdf4llm',
      'Supabase pgvector',
      'tsvector + RRF',
      'Gemini API',
      'Streamlit',
    ],
    links: [],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'vrimae-cofounder',
    role: 'Co-Founder & Product Engineer',
    organization: 'Vrimae',
    period: 'Present',
    location: 'Indonesia · Remote',
    type: 'Startup',
    summary:
      'Building an AI-enabled ERP & POS platform tailored for Indonesian SMEs, owning core full-stack architecture, data modeling, AI integrations, and automated quality assurance.',
    highlights: [
      'Engineered end-to-end ERP & POS product workflows using Next.js, Node.js, and Supabase/PostgreSQL.',
      'Integrated Gemini API capabilities for practical merchant workflows and operational insight generation.',
      'Maintained release reliability across core transaction flows with Playwright end-to-end QA automation.',
    ],
    tags: [
      'Next.js',
      'Node.js',
      'Supabase/PostgreSQL',
      'Gemini API',
      'Playwright QA',
    ],
  },
  {
    id: 'nexter-system-lidar',
    role: '3D LiDAR & Perception Annotation / QC',
    organization: 'Nexter System',
    period: 'Remote International',
    location: 'Remote (International)',
    type: 'Remote International',
    summary:
      'Performed high-precision 3D LiDAR point-cloud annotation and multi-sensor perception quality control for autonomous driving datasets across international engineering pipelines.',
    highlights: [
      'Executed 3D bounding-box labeling and strict geometry/occlusion QC in ALCHERA ADO and STRADVISION Labelit.',
      'Collaborated asynchronously in distributed international QC workflows against production perception accuracy standards.',
    ],
    tags: ['3D LiDAR', 'ALCHERA ADO', 'STRADVISION Labelit', 'Perception QC'],
  },
  {
    id: 'uksw-informatics',
    role: 'B.Sc. Informatics',
    organization: 'Universitas Kristen Satya Wacana (UKSW)',
    period: 'Undergraduate',
    location: 'Salatiga, Indonesia (GMT+7)',
    type: 'Education',
    summary:
      'Informatics undergraduate focusing on computer vision, retrieval-augmented generation, and applied data engineering; represented UKSW at BAC Digital 2026.',
    highlights: [
      'BAC Digital 2026 representative for Universitas Kristen Satya Wacana (UKSW).',
      'Applied coursework and independent research into real-time YOLO tracking pipelines and hybrid PostgreSQL RAG systems.',
    ],
    tags: ['Informatics', 'BAC Digital 2026', 'Computer Vision', 'Data Systems'],
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'ai-cv',
    title: 'AI & Computer Vision',
    description:
      'Object detection, multi-object tracking, hybrid retrieval, and LLM evaluation pipelines.',
    items: [
      'YOLOv11s',
      'OpenCV & CLAHE',
      'ByteTrack',
      'Gemini API',
      'LLM Risk-Veto Agents',
      'pymupdf4llm',
      'Hybrid RAG (RRF)',
      '3D LiDAR QC',
    ],
  },
  {
    id: 'data-backend',
    title: 'Data & Backend',
    description:
      'Relational storage, vector indexing, quantitative signal processing, and API services.',
    items: [
      'Python',
      'Node.js',
      'PostgreSQL',
      'Supabase pgvector',
      'tsvector Full-Text',
      'SQLite',
      'CUSUM / ADX / ATR',
      'Hyperliquid & Telegram APIs',
    ],
  },
  {
    id: 'web-deployment',
    title: 'Web & Deployment',
    description:
      'Type-safe web interfaces, static edge builds, and automated browser verification.',
    items: [
      'TypeScript',
      'Next.js (App Router)',
      'React',
      'Tailwind CSS',
      'Streamlit',
      'Playwright QA',
      'Cloudflare Pages',
      'Git & GitHub',
    ],
  },
];
