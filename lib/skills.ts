export interface SkillItem {
  name: string;
  category: 'product' | 'ai-ml' | 'fullstack';
  provenIn: string[];
  highlight?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  color: string;
  accentBg: string;
  skills: {
    name: string;
    provenIn?: string[];
    tag?: string;
  }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'product',
    title: 'Product Management & Strategy (Primary)',
    description: 'User research, PRDs, prioritization frameworks, success metrics, and stakeholder delivery.',
    color: 'text-rose-400',
    accentBg: 'bg-rose-500/10 border-rose-500/20',
    skills: [
      { name: 'User Research & Root-Cause Analysis', provenIn: ['StageConnect (~325 calls)', 'Zudio (N=33)'], tag: 'Core PM' },
      { name: 'PRDs, User Stories & MVP Scoping', provenIn: ['Perplexity Teardown', 'StageConnect'] },
      { name: 'MoSCoW Prioritization & Roadmapping', provenIn: ['StageConnect', 'KGH Platform'] },
      { name: 'Success & Guardrail Metrics', provenIn: ['Perplexity Teardown', 'KGH 40% → 10%'] },
      { name: 'Competitor & Pricing Analysis', provenIn: ['10+ Platforms Benchmarked', 'KGH Rs 500 Fee'] },
      { name: 'Go-To-Market & Stakeholder Mgmt', provenIn: ['StageConnect (~500 waitlist)', 'MeharSoft'] },
      { name: 'AI Evals & Agile / Scrum', provenIn: ['FinAssist Offline Evals', 'MeharSoft Sprints'] },
      { name: 'Jira, Confluence, Notion AI & ChatPRD', provenIn: ['StageConnect', 'Perplexity PRD'] }
    ]
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning & Data',
    description: 'Evaluated RAG pipelines, predictive ML models, computer vision, and forecasting.',
    color: 'text-blue-400',
    accentBg: 'bg-blue-500/10 border-blue-500/20',
    skills: [
      { name: 'Python', provenIn: ['FinAssist', 'CropSky', 'Wise Work'], tag: 'Primary' },
      { name: 'Generative AI, LLMs & RAG', provenIn: ['FinAssist', 'Wise Work'] },
      { name: 'FAISS Vector Search', provenIn: ['FinAssist (Precision@4 95%)'] },
      { name: 'XGBoost & CNNs', provenIn: ['CropSky (94.24%)', 'Auto-Tune Detection'] },
      { name: 'OpenCV & Statsmodels', provenIn: ['License Automation', 'Global Energy'] },
      { name: 'SQL, Power BI & Google Analytics', provenIn: ['Wise Work', 'MeharSoft'] }
    ]
  },
  {
    id: 'fullstack',
    title: 'Full-Stack & Software Engineering',
    description: 'End-to-end web platforms, backend APIs, relational databases, and cloud deployment.',
    color: 'text-emerald-400',
    accentBg: 'bg-emerald-500/10 border-emerald-500/20',
    skills: [
      { name: 'TypeScript & JavaScript', provenIn: ['FinAssist', 'StageConnect', 'KGH'] },
      { name: 'Next.js & React', provenIn: ['KGH Platform (500+ users)', 'FinAssist'], tag: 'Production' },
      { name: 'FastAPI & REST APIs', provenIn: ['FinAssist', 'KGH Platform'] },
      { name: 'PostgreSQL & Prisma', provenIn: ['KGH Platform', 'StageConnect'] },
      { name: 'Node.js / MERN', provenIn: ['Full-Stack Web Builds'] },
      { name: 'AWS & Docker', provenIn: ['KGH Deployment', 'AWS AI Certified'] },
      { name: 'Java & C/C++', provenIn: ['VIT Top Coder (Top 200 / 6,000)'] },
      { name: 'Git', provenIn: ['All Projects'] }
    ]
  }
];
