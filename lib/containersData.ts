import { EvidenceType } from '@/components/EvidenceChip';
import { CarouselImage } from '@/components/ImageCarousel';
import { ManifestTab } from '@/components/DepotManifestModal';

export interface ChipInfo {
  label: string;
  type: EvidenceType;
  method: string;
}

export interface ContainerItem {
  id: string;
  num: string;
  label: string;
  splitLabel: [string, string];
  manifestTab: ManifestTab;
  ctaLabel: string;
  color: string;
  colorDark: string;
  // Yard dock positioning coordinates (% of container yard area)
  dockLeft: number;
  dockTop: number;
  angle: number;
  trolleyPercent: number; // Crane alignment along top rail
  clawHeightVh: number;   // Cable drop height to touch container
  headline: string;
  highlightWord?: string;
  tags: string[];
  tagLinks?: Record<string, string>;
  description: string;
  evidenceChips?: ChipInfo[];
  images: CarouselImage[];
}

export const CONTAINERS_DATA: ContainerItem[] = [
  {
    id: 'leadership',
    num: '01',
    label: 'LEADERSHIP',
    splitLabel: ['LEADER', 'SHIP'],
    manifestTab: 'leadership',
    ctaLabel: 'Explore Leadership & Awards',
    color: '#d32f2f', // Vermilion Red
    colorDark: '#9a1a1a',
    dockLeft: 14,
    dockTop: 47,
    angle: -11,
    trolleyPercent: 21,
    clawHeightVh: 39,
    headline: 'Leadership, Dramatics & National Fests.',
    tags: [
      'Dramatics Contingent Lead',
      'NIT Trichy Winner',
      'IIT Madras',
      'IIM Bangalore',
      'IIT Bombay',
      'Vice Chair, Dramatics VIT'
    ],
    description:
      'Vice Chairperson, Dramatics at VIT (raised Rs. 60K+ in sponsorships, ran 45+ events & 5 Riviera events). Led, managed, and performed with the Dramatics Club contingent at NIT Trichy (Festember), IIT Madras (Saarang), IIM Bangalore (Unmaad), and IIT Bombay (Mood Indigo), winning national acting, dramatics, and modelling accolades.',
    images: [
      { src: '/ojasvi.png', caption: 'Ojasvi Kathuria · Dramatics & Stage Leadership' },
      { src: '/projects/leadership-awards.svg', caption: 'Dramatics Club Contingent · NIT Trichy, IIT Madras, IIM-B, IIT Bombay' }
    ]
  },
  {
    id: 'the-work',
    num: '02',
    label: 'THE WORK',
    splitLabel: ['THE', 'WORK'],
    manifestTab: 'work',
    ctaLabel: 'Inspect All Projects',
    color: '#e65100', // Terracotta Orange
    colorDark: '#a33900',
    dockLeft: 4,
    dockTop: 67,
    angle: -6,
    trolleyPercent: 11,
    clawHeightVh: 59,
    headline: 'The Work · Shipped Systems & Models.',
    tags: [
      'StageConnect',
      'KGH Platform',
      'FinAssist RAG',
      'License Automation',
      'CropSky ML',
      'Global Energy Trends',
      'Perplexity Teardown'
    ],
    description:
      'Production platforms, AI/ML models, automation tools, and product teardowns. Built with real user discovery, documented architectural trade-offs, and empirical evaluations.',
    evidenceChips: [
      {
        label: 'Precision@4 95%',
        type: 'MEASURED',
        method: 'Offline RAG evaluation benchmark'
      },
      {
        label: '94.24% CropSky ML',
        type: 'MEASURED',
        method: 'Sensor XGBoost test evaluation'
      },
      {
        label: '~90% Less Toil',
        type: 'ESTIMATE',
        method: 'OpenCV + Selenium license verification automation'
      }
    ],
    images: [
      { src: '/assets/images/finassist1.png', caption: 'FinAssist · AI Finance & Expense Assistant' },
      { src: '/assets/images/Screenshot 2026-11-25 212931.png', caption: 'KGH Platform · Live Storefront (buyairgunsindia.in)' },
      { src: '/assets/images/finassist4.png', caption: 'FinAssist · End-to-End RAG Pipeline Architecture' },
      { src: '/assets/images/finassist2.png', caption: 'FinAssist · Grounded Refusal & FAISS Context Cache' },
      { src: '/assets/images/license2.png', caption: 'License Automation · OCR & Portal Verification Engine' },
      { src: '/projects/stageconnect.svg', caption: 'StageConnect · Live-Performance Marketplace Prototype' },
      { src: '/projects/cropsky.svg', caption: 'CropSky · XGBoost & CNN Agritech Models' },
      { src: '/projects/global-energy.svg', caption: 'Global Energy Trends · 23K+ Row Demand Forecast' }
    ]
  },
  {
    id: 'about-me',
    num: '03',
    label: 'ABOUT ME',
    splitLabel: ['ABOUT', 'ME'],
    manifestTab: 'about',
    ctaLabel: 'Read Full Bio & Certifications',
    color: '#1565c0', // Deep Cobalt Blue
    colorDark: '#0d3c75',
    dockLeft: 23,
    dockTop: 72,
    angle: 3,
    trolleyPercent: 30,
    clawHeightVh: 64,
    headline: 'About Me.',
    tags: [
      "VIT Vellore '27",
      'CGPA 8.88 / 10',
      'AWS Certified AI Practitioner',
      'Deep Learning (A-Z)',
      'Power BI Certified'
    ],
    description:
      'Final-year B.Tech (Computer Science & Business Systems) student at VIT Vellore (CGPA 8.88/10). Certified in AWS AI (AIF-C01), Deep Learning (A-Z) by Udemy, and Power BI. Combining AI/ML and full-stack engineering with user research and product thinking.',
    images: [
      { src: '/ojasvi.png', caption: 'Ojasvi Kathuria · VIT Vellore 2027' },
      { src: '/projects/about-credentials.svg', caption: 'Education & Certifications · VIT Vellore & AWS AI' }
    ]
  },
  {
    id: 'say-hello',
    num: '04',
    label: 'SAY HELLO',
    splitLabel: ['SAY', 'HELLO'],
    manifestTab: 'contact',
    ctaLabel: 'Unlock Credentials & Connect',
    color: '#1e40af', // Centered Royal Blue
    colorDark: '#13286b',
    dockLeft: 37,
    dockTop: 49,
    angle: -2,
    trolleyPercent: 44,
    clawHeightVh: 42,
    headline: "Hi, I'm",
    highlightWord: 'Ojasvi.',
    tags: [
      'AI/ML & Software',
      'Aspiring Product Manager',
      'ojasvikathuria2005@gmail.com',
      'LinkedIn',
      'GitHub',
      "Final Year · VIT '27 (8.88 CGPA)"
    ],
    tagLinks: {
      'ojasvikathuria2005@gmail.com': 'mailto:ojasvikathuria2005@gmail.com',
      LinkedIn: 'https://linkedin.com/in/ojasvi-kathuria-2a8932299',
      GitHub: 'https://github.com/Ojasvi777'
    },
    description:
      'AI/ML & Full-Stack Software builder and Aspiring Product Manager (VIT Vellore, CS & Business Systems). Founded StageConnect (~500 waitlist from ~325 conversations), shipped a 500+ user platform at MeharSoft, and build evaluated AI systems.',
    images: [
      { src: '/ojasvi.png', caption: 'Ojasvi Kathuria · AI/ML, Software & Aspiring PM' }
    ]
  },
  {
    id: 'pm-work',
    num: '05',
    label: 'PM WORK',
    splitLabel: ['PM', 'WORK'],
    manifestTab: 'cases',
    ctaLabel: 'Open Perplexity PRD & Cases',
    color: '#c62828', // Crimson Red
    colorDark: '#8e1b1b',
    dockLeft: 60,
    dockTop: 51,
    angle: 18,
    trolleyPercent: 68,
    clawHeightVh: 43,
    headline: 'PM Work & Teardowns.',
    tags: [
      'Perplexity AI PRD',
      'Product Teardowns',
      'Decision & Trade-Off Cards',
      'User Research (N=325, N=33)'
    ],
    description:
      'Perplexity AI Search UX teardown and Evidence-First Answers PRD (20-user study across 4 query types), interactive product decision flip cards, StageConnect discovery (~325 conversations), and KGH Rs 500 appointment conversion strategy.',
    evidenceChips: [
      {
        label: '20-User Search Study',
        type: 'MEASURED',
        method: 'Perplexity AI teardown across 4 query types'
      },
      {
        label: '40% → 10% No-Purchase',
        type: 'SELF-REPORTED',
        method: 'KGH credited Rs 500 consultation fee'
      }
    ],
    images: [
      { src: '/projects/perplexity-prd.svg', caption: 'Perplexity AI · Evidence-First Answers PRD' },
      { src: '/projects/stageconnect.svg', caption: 'StageConnect · Marketplace Pivot & MoSCoW Discovery' },
      { src: '/assets/images/Screenshot 2026-11-25 212931.png', caption: 'KGH Platform · Rs 500 Credited Appointment Strategy' }
    ]
  },
  {
    id: 'metrics',
    num: '06',
    label: 'METRICS',
    splitLabel: ['MET', 'RICS'],
    manifestTab: 'observe',
    ctaLabel: 'Audit Verified Metrics & Evals',
    color: '#f59e0b', // Golden Amber
    colorDark: '#a16207',
    dockLeft: 48,
    dockTop: 68,
    angle: -3,
    trolleyPercent: 55,
    clawHeightVh: 60,
    headline: 'Metrics & Evals.',
    tags: [
      'Precision@4 95%',
      'CropSky 94.24%',
      'KGH 40% → 10%',
      'MAPE 2.5–4.6%'
    ],
    description:
      'Verified metrics and offline evaluations across shipped systems: FinAssist RAG (95% Precision@4, 90% faithfulness), CropSky ML (94.24% / 92.6% accuracy), KGH consultation conversion (40% to 10%), and Global Energy forecasting (2.5–4.6% MAPE).',
    evidenceChips: [
      {
        label: '95% Precision@4',
        type: 'MEASURED',
        method: 'FinAssist offline RAG benchmark'
      },
      {
        label: '2.5–4.6% MAPE',
        type: 'MEASURED',
        method: 'Out-of-sample demand forecast across 200+ countries'
      }
    ],
    images: [
      { src: '/assets/images/finassist4.png', caption: 'FinAssist · RAG Offline Evals & Confidence Filter' },
      { src: '/projects/cropsky.svg', caption: 'CropSky · 94.24% Crop Rec & 92.6% Disease CNN' },
      { src: '/projects/global-energy.svg', caption: 'Global Energy Trends · 2.5–4.6% MAPE Forecast' }
    ]
  },
  {
    id: 'toolkit',
    num: '07',
    label: 'TOOL KIT',
    splitLabel: ['TOOL', 'KIT'],
    manifestTab: 'work',
    ctaLabel: 'Inspect Projects & Stack',
    color: '#78909c', // Slate Cargo Gray
    colorDark: '#455a64',
    dockLeft: 73,
    dockTop: 67,
    angle: 5,
    trolleyPercent: 81,
    clawHeightVh: 59,
    headline: 'Tool Kit · PM, AI & Software.',
    tags: [
      'PRDs & User Research',
      'MoSCoW & AI Evals',
      'Python, RAG & FAISS',
      'Next.js & TypeScript',
      'PostgreSQL, AWS & SQL'
    ],
    description:
      'Product Management: User research, PRDs, MoSCoW prioritization, success & guardrail metrics, AI evals, Jira & Confluence. AI/ML: Python, LLMs, RAG (FAISS), XGBoost, CNNs, OpenCV. Full-Stack & Data: TypeScript, Next.js, FastAPI, PostgreSQL, AWS, Docker, SQL, Power BI.',
    images: [
      { src: '/assets/images/finassist4.png', caption: 'RAG & Vector Search · Python, FastAPI & FAISS' },
      { src: '/assets/images/license2.png', caption: 'Automation & OCR · OpenCV & Selenium' },
      { src: '/projects/global-energy.svg', caption: 'Analytics & Forecasting · SQL, Statsmodels & Power BI' }
    ]
  }
];
