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
    color: '#b91c1c', // Deep Industrial Red
    colorDark: '#7f1d1d',
    dockLeft: 14,
    dockTop: 47,
    angle: -11,
    trolleyPercent: 21,
    clawHeightVh: 39,
    headline: 'Leadership, National Fests & Awards.',
    tags: [
      'NIT Trichy Winner',
      'IIT Madras',
      'IIM Bangalore',
      'IIT Bombay',
      'Acting & Modelling Awards',
      'Club Leadership'
    ],
    description:
      'Represented and competed at India\'s premier national collegiate fests including NIT Trichy, IIT Madras, IIM Bangalore, and IIT Bombay. Won multiple national accolades across acting, dramatics, and modelling competitions while leading college clubs and hackathon teams.',
    evidenceChips: [
      {
        label: 'NIT Trichy & IIT Trophies',
        type: 'SELF-REPORTED',
        method: 'National cultural & tech fest award records'
      },
      {
        label: 'Acting & Modelling Awards',
        type: 'SELF-REPORTED',
        method: 'Collegiate stage competition certificates'
      }
    ],
    images: [
      { src: '/ojasvi.png', caption: 'Ojasvi Kathuria · Leadership & Public Presentation' },
      { src: '/projects/leadership-awards.svg', caption: 'National Fest Accolades · NIT Trichy, IIT Madras, IIM-B, IIT Bombay' }
    ]
  },
  {
    id: 'the-work',
    num: '02',
    label: 'THE WORK',
    splitLabel: ['THE', 'WORK'],
    manifestTab: 'work',
    ctaLabel: 'Inspect All 7 Projects',
    color: '#c2410c', // Industrial Terracotta Orange
    colorDark: '#7c2d12',
    dockLeft: 4,
    dockTop: 67,
    angle: -6,
    trolleyPercent: 11,
    clawHeightVh: 59,
    headline: 'The Work · 7 Shipped Systems & Models.',
    tags: [
      'FinAssist RAG',
      'StageConnect',
      'KGH Platform',
      'License Automation',
      'CropSky ML',
      'Global Energy Trends',
      'Perplexity PRD'
    ],
    description:
      '7 products, production platforms, machine learning models, and teardowns. Built from scratch with real users, documented architecture trade-offs, and empirical outcomes.',
    evidenceChips: [
      {
        label: 'Precision@4 95%',
        type: 'MEASURED',
        method: 'Automated 12-question benchmark'
      },
      {
        label: '2-Month Delivery',
        type: 'SELF-REPORTED',
        method: 'Client contract & delivery milestones'
      },
      {
        label: '~80% Less Toil',
        type: 'ESTIMATE',
        method: 'Timed 10 sample applications vs manual verification'
      }
    ],
    images: [
      { src: '/assets/images/finassist1.png', caption: 'FinAssist · AMEX Card Spend & Points Optimizer' },
      { src: '/assets/images/Screenshot 2026-11-25 212931.png', caption: 'KGH Platform · Live Storefront (buyairgunsindia.in)' },
      { src: '/assets/images/finassist4.png', caption: 'FinAssist · End-to-End RAG Pipeline Architecture' },
      { src: '/assets/images/finassist2.png', caption: 'FinAssist · Grounded Chat & FAISS Context Cache' },
      { src: '/assets/images/finassist3.png', caption: 'FinAssist · Verified Benefits Retrieval & Citations' },
      { src: '/assets/images/license2.png', caption: 'License Automation · Smart Form III & DL OCR Engine' },
      { src: '/assets/images/travel2.png', caption: 'Travel Concierge · Multi-Agent Routing Console' },
      { src: '/assets/images/travel1.png', caption: 'Travel Concierge · Dynamic Timeline & Itinerary' },
      { src: '/assets/images/travel3.png', caption: 'Travel Concierge · Autonomous Trip Planner' }
    ]
  },
  {
    id: 'about-me',
    num: '03',
    label: 'ABOUT ME',
    splitLabel: ['ABOUT', 'ME'],
    manifestTab: 'about',
    ctaLabel: 'Read Full Bio & Certifications',
    color: '#1d4ed8', // Deep Royal Blue
    colorDark: '#1e3a8a',
    dockLeft: 23,
    dockTop: 72,
    angle: 3,
    trolleyPercent: 30,
    clawHeightVh: 64,
    headline: 'About Me.',
    tags: [
      'VIT Vellore \'27',
      'AWS Certified AI',
      'Deep Learning (A-Z)',
      'PowerBI Certified',
      'Product Thinker'
    ],
    description:
      'Final-year CS and Business Systems student at VIT Vellore (CGPA 8.88/10). Certified in AWS AI, Deep Learning (A-Z) by Udemy, and Microsoft PowerBI. Combining deep technical fluency with customer discovery and product prioritization.',
    evidenceChips: [
      {
        label: 'VIT Vellore May 2027',
        type: 'MEASURED',
        method: 'Official university registration'
      },
      {
        label: 'AWS Certified AI',
        type: 'MEASURED',
        method: 'AWS credential verification'
      },
      {
        label: 'Deep Learning (A-Z)',
        type: 'MEASURED',
        method: 'Udemy certificate verification'
      },
      {
        label: 'PowerBI Certified',
        type: 'MEASURED',
        method: 'Credential verification record'
      }
    ],
    images: [
      { src: '/ojasvi.png', caption: 'Ojasvi Kathuria · VIT Vellore 2027' },
      { src: '/projects/about-credentials.svg', caption: 'Academic & AI Certifications · Technical Fluency' }
    ]
  },
  {
    id: 'say-hello',
    num: '04',
    label: 'SAY HELLO',
    splitLabel: ['SAY', 'HELLO'],
    manifestTab: 'contact',
    ctaLabel: 'Direct Connect & Resume',
    color: '#0284c7', // Sky Cobalt
    colorDark: '#0369a1',
    dockLeft: 37,
    dockTop: 49,
    angle: -2,
    trolleyPercent: 44,
    clawHeightVh: 42,
    headline: 'Hi, I\'m',
    highlightWord: 'Ojasvi.',
    tags: [
      'ojasvikathuria777@gmail.com',
      '+91 9779918777',
      'LinkedIn',
      'GitHub',
      'VIT Vellore'
    ],
    description:
      'I find the problem first. Then I build the AI. I turn messy user problems into shipped AI products. Reach out directly for product management opportunities, engineering roles, or collaborations.',
    evidenceChips: [
      {
        label: 'Final-Year Student',
        type: 'MEASURED',
        method: 'VIT Vellore 2023-2027 enrollment'
      },
      {
        label: 'CGPA 8.88 / 10',
        type: 'MEASURED',
        method: 'University academic transcript'
      }
    ],
    images: [
      { src: '/ojasvi.png', caption: 'Ojasvi Kathuria · AI Product Manager & Builder' }
    ]
  },
  {
    id: 'pm-work',
    num: '05',
    label: 'PM WORK',
    splitLabel: ['PM', 'WORK'],
    manifestTab: 'cases',
    ctaLabel: 'Open PRDs & Teardowns',
    color: '#be123c', // Deep Crimson Rose
    colorDark: '#881337',
    dockLeft: 60,
    dockTop: 51,
    angle: 18,
    trolleyPercent: 68,
    clawHeightVh: 43,
    headline: 'PM Work & Teardowns.',
    tags: [
      'Google Calendar PRD',
      'Decision Logs',
      'Product Teardowns',
      'Trade-off Matrices'
    ],
    description:
      'Structured Product Requirements Documents (PRDs), product teardowns, user problem framing, and the Decision Log of "What I chose NOT to build" — highlighting strategic trade-off thinking.',
    evidenceChips: [
      {
        label: 'Precision@4 95%',
        type: 'MEASURED',
        method: 'Automated 12-question benchmark'
      },
      {
        label: 'Trade-off Documented',
        type: 'MEASURED',
        method: 'Architecture decision logs'
      }
    ],
    images: [
      { src: '/projects/perplexity-prd.svg', caption: 'Perplexity AI · Evidence-First Answers PRD' },
      { src: '/projects/calendar-teardown.svg', caption: 'Google Calendar PRD & Teardown' },
      { src: '/assets/images/finassist2.png', caption: 'Trading 200 ms for Trust · FAISS Confidence Filter' },
      { src: '/assets/images/license2.png', caption: 'License Automation · Toil Reduction Decision' },
      { src: '/assets/images/Screenshot 2026-11-25 212931.png', caption: 'Kathuria Gun House · The Rs 500 Appointment Fee Decision' }
    ]
  },
  {
    id: 'process',
    num: '06',
    label: 'PROCESS',
    splitLabel: ['PRO', 'CESS'],
    manifestTab: 'observe',
    ctaLabel: 'Audit Verified Metrics & Evals',
    color: '#d97706', // Industrial Warm Amber
    colorDark: '#92400e',
    dockLeft: 48,
    dockTop: 68,
    angle: -3,
    trolleyPercent: 55,
    clawHeightVh: 60,
    headline: 'Process & Evals.',
    tags: [
      'Discover',
      'Decide',
      'Ship',
      'Measure'
    ],
    description:
      'Discover: talk to users, benchmark competitors, find the real problem. Decide: prioritize, make trade-offs, and say what I won\'t build. Ship & measure: build with AI tools, evaluate whether it works.',
    evidenceChips: [
      {
        label: '2-Month Ship',
        type: 'SELF-REPORTED',
        method: 'Project timeline'
      },
      {
        label: 'Evidence-Backed',
        type: 'MEASURED',
        method: 'Site-wide data.json audit'
      }
    ],
    images: [
      { src: '/assets/images/license2.png', caption: 'Toil Automation Discovery · OCR Engine' },
      { src: '/assets/images/finassist4.png', caption: 'RAG Architecture & Latency vs Trust Trade-off' },
      { src: '/projects/cropsky.svg', caption: 'Model Evaluation · CropSky 94.24% Accuracy' }
    ]
  },
  {
    id: 'toolkit',
    num: '07',
    label: 'TOOL KIT',
    splitLabel: ['TOOL', 'KIT'],
    manifestTab: 'work',
    ctaLabel: 'Inspect Technical Stack',
    color: '#475569', // Slate Industrial Gray
    colorDark: '#334155',
    dockLeft: 73,
    dockTop: 67,
    angle: 5,
    trolleyPercent: 81,
    clawHeightVh: 59,
    headline: 'Tool Kit · Technical Stack.',
    tags: [
      'Gemini API & RAG',
      'Python & PyTorch',
      'Next.js & TypeScript',
      'FAISS Vector DB',
      'PowerBI & SQL'
    ],
    description:
      'AI & ML: Gemini API, RAG (FAISS), XGBoost, CNNs, OCR (Tesseract, OpenCV), Model Evals. Engineering: Python, Next.js, React, PostgreSQL, FastAPI, AWS. Analytics: PowerBI, SQL, Mixpanel.',
    evidenceChips: [
      {
        label: 'AWS Certified AI',
        type: 'MEASURED',
        method: 'AWS credential verification'
      },
      {
        label: 'PowerBI Certified',
        type: 'MEASURED',
        method: 'Credential verification record'
      }
    ],
    images: [
      { src: '/assets/images/license2.png', caption: 'Automation & OCR Pipeline · Python & OpenCV' },
      { src: '/assets/images/finassist4.png', caption: 'FAISS Vector Pipeline & RAG System' },
      { src: '/assets/images/travel2.png', caption: 'Multi-Agent Python Routing Engine' }
    ]
  }
];
