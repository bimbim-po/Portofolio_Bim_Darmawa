export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'bimdarmawa@gmail.com';

export const WHATSAPP_URL = 'https://wa.me/6287764850479';

export type ProjectCategory =
  | 'All'
  | 'Computer Vision'
  | 'Deep Learning & DS'
  | 'Full-Stack & Strategy';

export type ArchitectureKey =
  | 'vrimae'
  | 'pasarvision'
  | 'planet-autolabel'
  | 'malaria-cnn'
  | 'flood-segmentation'
  | 'timeseries-forecast'
  | 'waste-detection'
  | 'bac-b2b';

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
  role: string;
  period: string;
  status: string;
  headlineMetric: string;
  summary: string;
  problem: string;
  architectureKey: ArchitectureKey;
  architectureSummary: string;
  metrics: ProjectMetric[];
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  emptyLinksLabel?: string;
}

export interface ProofItem {
  kicker: string;
  value: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  url?: string;
  period: string;
  location: string;
  type: 'Startup' | 'Remote International' | 'Education';
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  credentialId?: string;
  skills?: string[];
  imageUrl?: string;
  credentialUrl?: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  summary: string;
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
  monogram: 'BD',
  name: 'Bim Darmawa',
  brand: 'bim.darmawa',
  // Portrait asset staged at public/bim-photo.png
  photoUrl: '/bim-photo.png' as string | null,
  roleLine:
    'AI & Computer Vision Engineer · Data Science Undergraduate · Founder of Vrimae',
  statusBadge:
    'Open to Remote / Hybrid AI, Data Science, Data Engineering & QA Internships · UTC+7',
  headline:
    'Building practical AI, Computer Vision & Data systems that ship.',
  bio: 'Information Technology undergraduate specializing in Data Science at Universitas Kristen Satya Wacana (UKSW), Founder of Vrimae, and Remote Data Quality Control Specialist at Nexter AI. Experienced in building end-to-end computer vision and deep learning pipelines (PyTorch, YOLOv11, OpenVINO, ONNX Runtime Web), architecting Supabase/PostgreSQL backends, and validating 3D LiDAR point-cloud datasets for autonomous driving.',
  location: 'Salatiga, Central Java, Indonesia (Open to Remote — UTC+7)',
  connectHeadline:
    'Actively seeking AI Engineering, Data Science, Data Engineering, or Quality Assurance internships (Remote or Hybrid).',
  links: {
    github: 'https://github.com/bimbim-po',
    linkedin: 'https://www.linkedin.com/in/bim-darmawa',
    vrimae: 'https://vrimae.com',
    marketDemo: 'https://traditionalmarket.pages.dev',
    whatsapp: WHATSAPP_URL,
    cv: '/Bim_Darmawa_CV.pdf',
    email: CONTACT_EMAIL,
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Connect', href: '#connect' },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Computer Vision',
  'Deep Learning & DS',
  'Full-Stack & Strategy',
];

export const PROOF_STRIP: ProofItem[] = [
  {
    kicker: 'Founder',
    value: 'Vrimae ERP',
    label: 'AI-integrated ERP & POS for SMEs',
  },
  {
    kicker: 'CV Pipeline',
    value: '328 Imgs · 5 Cls',
    label: 'YOLOv11s + OpenVINO + ONNX Web',
  },
  {
    kicker: 'AV Perception',
    value: '3D LiDAR QC',
    label: 'Project Cuboid @ Nexter AI',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'vrimae-ai-erp',
    rfcNumber: 'RFC-01',
    title: 'Vrimae — AI ERP & POS Platform',
    category: 'Full-Stack & Strategy',
    role: 'Founder & Full-Stack / AI Systems Engineer',
    period: 'June 2026 – Present',
    status: 'Live Product · Founder',
    headlineMetric: 'Supabase RBAC · Real-Time Sync · AI Assistant',
    summary:
      'AI-integrated ERP and Point-of-Sale (POS) platform built at Vrimae for SMEs, uniting relational inventory/sales workflows, RBAC, real-time sync, and an integrated AI assistant.',
    problem:
      'Small and medium enterprises frequently run operations across disconnected spreadsheets, lacking role-based access control, real-time synchronization, and integrated AI operational assistance.',
    architectureKey: 'vrimae',
    architectureSummary:
      'Next.js & TypeScript App -> Supabase (PostgreSQL, RBAC, Real-Time Sync) + AI Assistant -> GitHub CI/CD -> Vercel & Cloudflare Pages',
    metrics: [
      { label: 'Role', value: 'Founder & Systems Eng.' },
      { label: 'Data Layer', value: 'Supabase PostgreSQL' },
      { label: 'Access & Sync', value: 'RBAC · Real-Time Sync' },
      { label: 'Deployment', value: 'Vercel & CF Pages' },
    ],
    highlights: [
      'Founded software house Vrimae developing an AI-integrated ERP and POS platform tailored for SMEs.',
      'Architected relational PostgreSQL schemas, Role-Based Access Control (RBAC), and real-time synchronization on Supabase.',
      'Integrated an AI assistant directly into core ERP and POS workflows.',
      'Managed Next.js, TypeScript, Git/GitHub, Vercel, and Cloudflare Pages engineering and deployment pipelines.',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'RBAC',
      'Vercel',
      'Cloudflare Pages',
    ],
    links: [{ label: 'Live App', url: 'https://vrimae.com', kind: 'live' }],
  },
  {
    id: 'traditional-market-vision',
    rfcNumber: 'RFC-02',
    title: 'Traditional Market Detection (PasarVision)',
    category: 'Computer Vision',
    role: 'Team Lead (4-Person Team)',
    period: 'Nov 2026 – Dec 2026',
    status: 'Computer Vision · Live Demo',
    headlineMetric: '328 Images (4 Batches) · OpenVINO FP16 + ONNX Web',
    summary:
      'End-to-end 5-class detection and tracking system (seller, customer, cart, scale, vegetables) featuring Roboflow curation, YOLOv11s, ByteTrack, Intel OpenVINO (FP16), ONNX Runtime Web, and OpenPyXL reporting.',
    problem:
      'Dense traditional markets exhibit frequent pedestrian occlusion and crowded stalls, requiring multi-batch dataset curation and dual-runtime optimization for both accelerated desktop and client-side browser inference.',
    architectureKey: 'pasarvision',
    architectureSummary:
      'Raw Video & Roboflow (328 Imgs, 4 Batches, 5 Cls) -> YOLOv11s + ByteTrack -> OpenVINO (FP16) & ONNX Runtime Web -> OpenPyXL & CF Pages',
    metrics: [
      { label: 'Dataset', value: '328 Imgs (4 Batches)' },
      { label: 'Classes', value: '5 Market Classes' },
      { label: 'Runtimes', value: 'OpenVINO FP16 + ONNX' },
      { label: 'Leadership', value: 'Team Lead (4 People)' },
    ],
    highlights: [
      'Led a 4-person team from raw video capture and Roboflow curation (328 annotated images across 4 batches, 5 classes: seller, customer, cart, scale, vegetables) through web deployment.',
      'Built multi-object detection and tracking pipelines with YOLOv11s and ByteTrack.',
      'Exported dual-runtime inference supporting Intel OpenVINO (FP16) acceleration and client-side ONNX Runtime Web execution on Cloudflare Pages.',
      'Automated structured analytics export workflows using OpenPyXL.',
    ],
    stack: [
      'YOLOv11s',
      'ByteTrack',
      'Intel OpenVINO (FP16)',
      'ONNX Runtime Web',
      'Roboflow',
      'OpenPyXL',
      'Cloudflare Pages',
    ],
    links: [
      {
        label: 'Live Demo',
        url: 'https://traditionalmarket.pages.dev',
        kind: 'live',
      },
      {
        label: 'GitHub',
        url: 'https://github.com/bimbim-po/TraditionalMarketDetection',
        kind: 'repo',
      },
    ],
  },
  {
    id: 'planet-auto-labeling',
    rfcNumber: 'RFC-03',
    title: 'Auto-Labeling 8-Class Planet Dataset',
    category: 'Computer Vision',
    role: 'Computer Vision Developer',
    period: 'Oct 2026 – Nov 2026',
    status: 'CV Pipeline · Benchmark',
    headlineMetric: 'YOLO + Hybrid DINOv2 Ensemble',
    summary:
      'Automated multi-class labeling pipeline pairing YOLO detection with a hybrid DINOv2 ensemble to classify and annotate an 8-class planet dataset.',
    problem:
      'Manual annotation across 8 planetary classes creates labeling bottlenecks and inconsistent boundary/class assignments across visually similar samples.',
    architectureKey: 'planet-autolabel',
    architectureSummary:
      'Planet Dataset -> YOLO Detector -> Hybrid DINOv2 Ensemble -> 8-Class Auto-Labeled Annotations',
    metrics: [
      { label: 'Target Classes', value: '8 Planet Classes' },
      { label: 'Backbone', value: 'YOLO + DINOv2' },
      { label: 'Strategy', value: 'Hybrid Ensemble' },
      { label: 'Framework', value: 'PyTorch / Python' },
    ],
    highlights: [
      'Engineered an automated labeling pipeline for an 8-class planet dataset.',
      'Combined YOLO localization with a hybrid DINOv2 vision feature ensemble in PyTorch.',
      'Reduced manual annotation overhead by automating multi-class candidate generation and verification.',
    ],
    stack: ['PyTorch', 'YOLO', 'DINOv2', 'Hybrid Ensemble', 'Python'],
    links: [],
    emptyLinksLabel: 'Research Pipeline',
  },
  {
    id: 'malaria-parasite-detection',
    rfcNumber: 'RFC-04',
    title: 'Microscopic Malaria Parasite Detection & Research Paper',
    category: 'Deep Learning & DS',
    role: 'Researcher & ML Developer',
    period: 'Mar 2026 – Jun 2026',
    status: 'Deep Learning · Paper',
    headlineMetric: 'Custom PyTorch CNN (Scratch) + ResNet-50 Paper',
    summary:
      'Biomedical computer vision project spanning a custom PyTorch CNN built from scratch without pretrained weights (Mar 2026) and an academic paper applying ResNet-50 (Jun 2026).',
    problem:
      'Microscopic malaria cell screening requires capturing fine morphological patterns in stained blood smears and benchmarking scratch-trained CNNs against deeper residual architectures.',
    architectureKey: 'malaria-cnn',
    architectureSummary:
      'Microscopic Cell Slides -> OpenCV Preprocessing -> Custom PyTorch CNN (Scratch) & ResNet-50 -> Research Paper',
    metrics: [
      { label: 'Phase 1 (Mar 2026)', value: 'Custom CNN (Scratch)' },
      { label: 'Phase 2 (Jun 2026)', value: 'ResNet-50 Paper' },
      { label: 'Pretrained Phase 1', value: 'None (From Scratch)' },
      { label: 'Stack', value: 'PyTorch + OpenCV' },
    ],
    highlights: [
      'Built and trained a custom PyTorch Convolutional Neural Network (CNN) from scratch without pretrained weights for malaria parasite detection (Mar 2026).',
      'Implemented OpenCV image preprocessing and reproducible PyTorch training/evaluation pipelines.',
      'Authored a follow-up academic paper utilizing ResNet-50 for microscopic malaria parasite classification (Jun 2026).',
    ],
    stack: ['PyTorch', 'Custom CNN', 'ResNet-50', 'OpenCV', 'Python'],
    links: [],
    emptyLinksLabel: 'Competition & Paper',
  },
  {
    id: 'flood-impact-mapping',
    rfcNumber: 'RFC-05',
    title: 'Flood Impact Mapping — Semantic Segmentation',
    category: 'Computer Vision',
    role: 'Deep Learning Developer',
    period: 'May 2026',
    status: 'Segmentation · Aerial Imagery',
    headlineMetric: 'UNet++ (ResNeSt101e) · mIoU Optimization',
    summary:
      'Aerial flood-impact semantic segmentation pipeline on Dataset_Nexus_DolananData using UNet++ (ResNeSt101e), Albumentations augmentations, and post-processing for mIoU optimization.',
    problem:
      'Overhead flood imagery exhibits irregular water boundaries, debris clutter, and variable lighting that reduce pixel-level mask quality without targeted augmentations and post-processing.',
    architectureKey: 'flood-segmentation',
    architectureSummary:
      'Dataset_Nexus_DolananData -> Albumentations -> UNet++ (ResNeSt101e) -> Mask Post-Processing -> mIoU Evaluation',
    metrics: [
      { label: 'Architecture', value: 'UNet++ (ResNeSt101e)' },
      { label: 'Dataset', value: 'Dataset_Nexus_DolananData' },
      { label: 'Optimization', value: 'mIoU Maximization' },
      { label: 'Augmentation', value: 'Albumentations' },
    ],
    highlights: [
      'Trained a UNet++ semantic segmentation model with a ResNeSt101e backbone in PyTorch on Dataset_Nexus_DolananData.',
      'Applied Albumentations geometric and photometric augmentations for aerial flood imagery.',
      'Refined segmentation masks with post-processing strategies designed to maximize mIoU.',
    ],
    stack: ['PyTorch', 'UNet++', 'ResNeSt101e', 'Albumentations', 'Python'],
    links: [],
    emptyLinksLabel: 'Aerial ML Pipeline',
  },
  {
    id: 'multivariate-time-series',
    rfcNumber: 'RFC-06',
    title: 'Multivariate Time-Series Forecasting Pipeline',
    category: 'Deep Learning & DS',
    role: 'Data Scientist',
    period: 'May 2026',
    status: 'Data Science · Forecasting',
    headlineMetric: 'SARIMAX + Stacking Ensemble · PCA & Fourier',
    summary:
      'Multivariate forecasting workflow combining SARIMAX with a Stacking Ensemble over PCA dimensionality reduction, lag features, rolling statistics, and Fourier seasonality terms.',
    problem:
      'Multivariate time-series streams combine correlated exogenous variables with multi-period seasonal dynamics that degrade naive single-model forecasts.',
    architectureKey: 'timeseries-forecast',
    architectureSummary:
      'Multivariate Series -> PCA + Lag / Rolling / Fourier Features -> SARIMAX + Stacking Ensemble -> Forecast',
    metrics: [
      { label: 'Time-Series Model', value: 'SARIMAX' },
      { label: 'Ensemble Layer', value: 'Stacking Ensemble' },
      { label: 'Compression', value: 'PCA' },
      { label: 'Features', value: 'Lag · Rolling · Fourier' },
    ],
    highlights: [
      'Engineered temporal features incorporating PCA dimensionality reduction, lag variables, rolling window statistics, and Fourier seasonality.',
      'Combined classical SARIMAX modeling with a Scikit-learn Stacking Ensemble for multivariate forecasting.',
      'Built reproducible data preparation and evaluation workflows in Pandas and Python.',
    ],
    stack: [
      'Python',
      'SARIMAX',
      'Stacking Ensemble',
      'PCA',
      'Scikit-learn',
      'Pandas',
    ],
    links: [],
    emptyLinksLabel: 'Forecasting Pipeline',
  },
  {
    id: 'waste-recycling-detection',
    rfcNumber: 'RFC-07',
    title: 'Waste Recycling Detection Exploration',
    category: 'Computer Vision',
    role: 'Computer Vision Developer',
    period: 'November 2026',
    status: 'CCTV Vision · Exploration',
    headlineMetric: 'YOLO + WARP Dataset · 4 Waste Classes',
    summary:
      'CCTV and mobile inference exploration using YOLO on the WARP Dataset across 4 waste categories: PET bottles, aluminum cans, cardboard, and medical waste.',
    problem:
      'Waste sorting streams require reliable multi-class detection in cluttered scenes while assessing lightweight deployment constraints for CCTV and mobile inference.',
    architectureKey: 'waste-detection',
    architectureSummary:
      'CCTV / Camera Stream -> OpenCV -> YOLO (WARP Dataset: 4 Classes) -> Mobile Inference R&D',
    metrics: [
      { label: 'Dataset', value: 'WARP Dataset' },
      { label: 'Target Classes', value: '4 Waste Classes' },
      { label: 'Model Family', value: 'YOLO + OpenCV' },
      { label: 'Scope', value: 'CCTV & Mobile R&D' },
    ],
    highlights: [
      'Explored YOLO object detection pipelines on the WARP Dataset across 4 target classes: PET bottles, aluminum cans, cardboard, and medical waste.',
      'Evaluated CCTV sorting viewpoints and OpenCV preprocessing workflows.',
      'Investigated feasibility and runtime constraints for lightweight mobile inference.',
    ],
    stack: ['YOLO', 'OpenCV', 'WARP Dataset', 'Mobile Inference', 'Python'],
    links: [],
    emptyLinksLabel: 'R&D Scoping',
  },
  {
    id: 'bac-digital-2026',
    rfcNumber: 'RFC-08',
    title: 'B2B Digital Sales Operational Transformation (BAC Digital 2026)',
    category: 'Full-Stack & Strategy',
    role: 'Business Analyst',
    period: 'July 2026',
    status: 'Competition · BAC Digital 2026',
    headlineMetric: 'PT Lion Solusi Sejahtera Proposal',
    summary:
      'B2B digital sales operational transformation strategy and business analysis proposal prepared for PT Lion Solusi Sejahtera at BAC Digital 2026.',
    problem:
      'Traditional B2B commercial pipelines face manual order handling, fragmented lead visibility, and slow cross-team sales execution.',
    architectureKey: 'bac-b2b',
    architectureSummary:
      'B2B Sales Audit -> Operational Bottleneck Analysis -> Digital Transformation Proposal -> PT Lion Solusi Sejahtera',
    metrics: [
      { label: 'Competition', value: 'BAC Digital 2026' },
      { label: 'Case Subject', value: 'PT Lion Solusi Sejahtera' },
      { label: 'Focus', value: 'B2B Digital Sales' },
      { label: 'Role', value: 'Business Analyst' },
    ],
    highlights: [
      'Prepared a comprehensive B2B digital sales operational transformation proposal for PT Lion Solusi Sejahtera for BAC Digital 2026.',
      'Identified workflow bottlenecks across lead management, sales coordination, and operational execution.',
      'Aligned technical digitization recommendations with practical B2B operational strategy.',
    ],
    stack: [
      'Business Analysis',
      'B2B Digital Sales',
      'Operational Strategy',
      'BAC Digital 2026',
    ],
    links: [],
    emptyLinksLabel: 'Competition Proposal',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'vrimae-founder',
    role: 'Founder & Full-Stack / AI Systems Engineer',
    organization: 'Vrimae',
    url: 'https://vrimae.com',
    period: 'June 2026 – Present',
    location: 'Salatiga, Indonesia',
    type: 'Startup',
    summary:
      'Founded a software house developing an AI-integrated ERP & POS platform for SMEs with Supabase PostgreSQL, RBAC, real-time sync, and CI/CD pipelines.',
    highlights: [
      'Founded a software house developing an AI-integrated ERP and Point-of-Sale (POS) platform for SMEs.',
      'Architected relational schemas, Role-Based Access Control (RBAC), and real-time synchronization on Supabase PostgreSQL.',
      'Integrated an AI assistant directly into ERP and POS workflows to streamline business operations.',
      'Managed Next.js, TypeScript, Git/GitHub, Vercel, and Cloudflare Pages development and deployment pipelines.',
    ],
    tags: [
      'Next.js',
      'TypeScript',
      'Supabase PostgreSQL',
      'RBAC',
      'AI Assistant',
      'Vercel',
      'Cloudflare Pages',
    ],
  },
  {
    id: 'nexter-ai-lidar-qc',
    role: 'Data Quality Control Specialist (3D LiDAR & CV)',
    organization: 'Nexter AI (Nextersystem.Ai)',
    period: 'November 2026 – Present',
    location: 'Remote (Contractual)',
    type: 'Remote International',
    summary:
      'Remote Data Quality Control Specialist on Project Cuboid, enforcing autonomous-driving perception quality across 3D LiDAR cuboids, 2D bounding boxes, and lane topology.',
    highlights: [
      'Executed Data Quality Control (QC) on Project Cuboid across 3D LiDAR point-cloud cuboids and 2D bounding box verification.',
      'Conducted road boundary delineation and lane topology checks across Alchera and labelit.pro annotation platforms.',
      'Validated multi-frame spatial and temporal consistency for autonomous driving perception datasets.',
    ],
    tags: [
      'Project Cuboid',
      '3D LiDAR QC',
      '2D Bounding Boxes',
      'Lane Topology',
      'Alchera',
      'labelit.pro',
    ],
  },
  {
    id: 'uksw-data-science',
    role: 'Bachelor of Information Technology (Teknik Informatika), Specialization in Data Science',
    organization: 'Universitas Kristen Satya Wacana (UKSW)',
    period: 'Expected Graduation: 2028',
    location: 'Salatiga, Indonesia',
    type: 'Education',
    summary:
      'Information Technology undergraduate specializing in Data Science with applied focus on ML, Deep Learning, Computer Vision, Data Engineering, and Relational Database Systems.',
    highlights: [
      'Core focus areas: Machine Learning, Deep Learning, Computer Vision, Data Engineering, and Relational Database Systems.',
      'Combining Data Science coursework with applied AI engineering, academic research papers, and startup execution.',
    ],
    tags: [
      'Data Science',
      'UKSW',
      'Machine Learning',
      'Deep Learning',
      'Computer Vision',
      'Data Engineering',
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'deloitte-data-analytics-simulation',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    period: 'Dec 2026',
    credentialId: '6b14e063d20019c5577f5a83',
    skills: [
      'Data Analysis',
      'Data Visualization',
      'Database Design',
      'Microsoft Excel',
    ],
    imageUrl: '/certs/deloitte-data-analytics-simulation.png',
  },
  {
    id: 'binance-agentic-trading',
    title: 'Certificate of Completion: Agentic for Trading',
    issuer: 'Binance',
    period: 'Nov 2026',
    imageUrl: '/certs/binance-agentic-trading.png',
  },
  {
    id: 'anthropic-claude-101',
    title: 'Certificate of completion: Claude 101',
    issuer: 'Anthropic',
    period: 'Nov 2026',
    credentialId: 'nwygqenszxdd',
    skills: ['Artificial Intelligence (AI)'],
    imageUrl: '/certs/anthropic-claude-101.png',
    credentialUrl: 'https://verify.skilljar.com/c/nwygqenszxdd',
  },
  {
    id: 'dicoding-fabric-data-science',
    title: 'Belajar Penerapan Data Science dengan Microsoft Fabric',
    issuer: 'Dicoding Indonesia',
    period: 'Dec 2025 – Dec 2028',
    credentialId: '6RPNG53K9Z2M',
    imageUrl: '/certs/dicoding-fabric-data-science.png',
    credentialUrl: 'https://www.dicoding.com/certificates/6RPNG53K9Z2M',
  },
  {
    id: 'udemy-data-storytelling',
    title: 'Data Storytelling',
    issuer: 'Udemy',
    period: 'Sep 2025',
    credentialId: 'UC-3571ab1d-c26d-49c8-9f5f-1ef308d430ac',
    imageUrl: '/certs/udemy-data-storytelling.png',
  },
  {
    id: 'udemy-data-science-mastery-2025',
    title: 'Data Science Mastery 2025: Excel, Python & Tableau',
    issuer: 'Udemy',
    period: 'Aug 2025',
    credentialId: 'UC-3f19c1be-310d-4426-9960-9e4ea343201a',
    skills: ['Tableau', 'Microsoft Excel', 'Python'],
    imageUrl: '/certs/udemy-data-science-mastery-2025.png',
    credentialUrl:
      'https://www.udemy.com/certificate/UC-3f19c1be-310d-4426-9960-9e4ea343201a/',
  },
  {
    id: 'nvidia-fundamentals-deep-learning',
    title: 'Fundamentals of Deep Learning',
    issuer: 'NVIDIA',
    period: 'Jul 2025',
    credentialId: 'wF7qk8b4TlqCp3sq2e5QJQ',
    skills: ['Deep Learning', 'GPU Training'],
    imageUrl: '/certs/nvidia-fundamentals-deep-learning.png',
    credentialUrl:
      'https://learn.nvidia.com/certificates?id=wF7qk8b4TlqCp3sq2e5QJQ',
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: 'forum-osis-jateng',
    role: 'Coordinator',
    organization: 'Forum OSIS Jawa Tengah',
    summary:
      'Coordinated regional student leadership programs, cross-school initiatives, and organizational operations across Central Java.',
    tags: ['Student Leadership', 'Regional Operations', 'Central Java'],
  },
  {
    id: 'matcha-umkm-venture',
    role: 'Founder / Product R&D',
    organization: 'Specialty Matcha Beverage Venture (UMKM)',
    summary:
      'Managed product R&D, Cost of Goods Sold (HPP) financial modeling, pre-order batch testing across matcha powder grades, and micro-business bookkeeping workflows.',
    tags: ['Product R&D', 'HPP Modeling', 'Batch Testing', 'Bookkeeping'],
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    description:
      'Core programming and database query languages across ML pipelines and full-stack apps.',
    items: ['Python', 'SQL', 'TypeScript', 'JavaScript'],
  },
  {
    id: 'ml-cv',
    title: 'ML & Computer Vision',
    description:
      'Deep learning models, object detection, tracking, segmentation, and optimized inference runtimes.',
    items: [
      'PyTorch',
      'Ultralytics YOLO (YOLOv11n, YOLOv11s)',
      'OpenCV',
      'Albumentations',
      'ByteTrack',
      'Scikit-learn',
      'Intel OpenVINO (FP16)',
      'ONNX Runtime Web',
      'UNet++',
      'ResNet-50',
      'SARIMAX',
      'DINOv2',
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data & Analytics',
    description:
      'Exploratory profiling, temporal and dimensionality feature engineering, and model evaluation.',
    items: [
      'Pandas',
      'NumPy',
      'ydata-profiling',
      'OpenPyXL',
      'Feature Engineering (PCA, Lag, Rolling, Fourier)',
      'Evaluation Optimization (mAP, mIoU, Recall)',
      'MLOps Model Monitoring',
    ],
  },
  {
    id: 'backend-cloud',
    title: 'Backend & Cloud',
    description:
      'Relational databases, access control, web frameworks, dataset curation, and edge hosting.',
    items: [
      'Supabase (PostgreSQL, RBAC, Real-Time Sync)',
      'Next.js',
      'Git/GitHub',
      'Vercel',
      'Cloudflare Pages',
      'Roboflow',
      'Google Colab',
      'VS Code',
    ],
  },
  {
    id: 'annotation-qa',
    title: 'Data Annotation & QA',
    description:
      'Autonomous driving perception verification across 3D LiDAR point clouds and camera frames.',
    items: [
      '3D LiDAR Point-Cloud Cuboids',
      '2D Bounding Boxes',
      'Lane Topology & Road Boundary Verification (Alchera, labelit.pro)',
    ],
  },
  {
    id: 'spoken-languages',
    title: 'Spoken Languages',
    description:
      'Communication across local teams and remote international engineering workflows.',
    items: [
      'Indonesian (Native)',
      'English (Professional Working Proficiency)',
    ],
  },
];
