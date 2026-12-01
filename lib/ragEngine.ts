import fs from 'fs';
import path from 'path';

export interface KnowledgeChunk {
  id: string;
  title: string;
  source: string;
  category:
    | 'profile'
    | 'why_hire'
    | 'why_not_hire'
    | 'strengths'
    | 'experience'
    | 'project'
    | 'skills'
    | 'leadership'
    | 'contact';
  tags: string[];
  content: string;
}

export interface ScoredChunk {
  chunk: KnowledgeChunk;
  score: number;
}

const STOPWORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
  'should', 'can', 'may', 'might', 'shall', 'to', 'of', 'in', 'for',
  'on', 'with', 'at', 'by', 'from', 'as', 'into', 'about', 'like',
  'through', 'after', 'over', 'between', 'out', 'against', 'during',
  'and', 'or', 'but', 'if', 'then', 'than', 'so', 'such', 'no', 'not',
  'only', 'own', 'same', 'too', 'very', 'just', 'what', 'which', 'who',
  'whom', 'this', 'that', 'these', 'those', 'am', 'i', 'me', 'my', 'we',
  'our', 'you', 'your', 'she', 'her', 'hers', 'he', 'him', 'his', 'they',
  'them', 'their', 'it', 'its', 'tell', 'give', 'explain', 'describe',
  'ojasvi', 'kathuria'
]);

const CONCEPT_EXPANSIONS: Array<{ triggers: string[]; expansions: string[] }> = [
  {
    triggers: ['hire', 'hiring', 'recruit', 'recruiter', 'candidate', 'fit', 'select', 'offer', 'apm', 'role'],
    expansions: ['why_hire', 'strengths', 'product', 'shipped', 'impact', 'discovery', 'leadership', 'metrics']
  },
  {
    triggers: ['shouldnt', 'should not', 'not hire', 'weakness', 'weaknesses', 'weak', 'flaw', 'gap', 'gaps', 'risk', 'risks', 'con', 'cons', 'drawback', 'limitation', 'limitations', 'concern', 'negative', 'downside', 'red flag'],
    expansions: ['why_not_hire', 'limits', 'pre-launch', 'concept', 'student', 'heuristic', 'unlaunched']
  },
  {
    triggers: ['strength', 'strengths', 'strenght', 'strenghts', 'superpower', 'best', 'standout', 'unique', 'excel', 'good at', 'strong'],
    expansions: ['strengths', 'why_hire', 'discovery', 'execution', 'evals', 'leadership']
  },
  {
    triggers: ['autotune', 'auto-tune', 'voice', 'audio', 'pitch', 'efficientnet', 'spectrogram', 'mfcc'],
    expansions: ['autotune', 'efficientnet-b0', 'cnn', 'audio', 'auc', 'precision']
  },
  {
    triggers: ['dramatic', 'dramatics', 'theatre', 'stage', 'acting', 'modelling', 'modeling', 'fest', 'fests', 'contingent', 'contigent', 'cultural', 'riviera', 'nit', 'iit', 'iim'],
    expansions: ['dramatics', 'contingent', 'nit trichy', 'iit madras', 'iim bangalore', 'iit bombay', 'vice chairperson']
  },
  {
    triggers: ['education', 'college', 'degree', 'university', 'vit', 'cgpa', 'gpa', 'grade', 'coursework', 'graduation'],
    expansions: ['vit vellore', 'cgpa', '8.88', 'btech', 'coursework', 'may 2027']
  },
  {
    triggers: ['cert', 'certificate', 'certification', 'certifications', 'aws', 'udemy', 'powerbi', 'power bi'],
    expansions: ['aws certified', 'aif-c01', 'deep learning', 'power bi']
  },
  {
    triggers: ['backend', 'frontend', 'fullstack', 'full-stack', 'software', 'coding', 'code', 'programming', 'engineer', 'engineering', 'stack', 'tech', 'skill', 'skills', 'tools'],
    expansions: ['python', 'typescript', 'nextjs', 'react', 'fastapi', 'postgresql', 'aws', 'docker', 'pm', 'prd', 'moscow', 'evals']
  },
  {
    triggers: ['internship', 'work experience', 'career', 'company'],
    expansions: ['meharsoft', 'wise work', 'cropsky', 'stageconnect', 'product lead']
  },
  {
    triggers: ['wise work', 'energy trends', '23k'],
    expansions: ['wise work', 'global energy', 'mape', 'statsmodels', 'power bi', '250k']
  },
  {
    triggers: ['meharsoft', 'kgh', 'buyairgunsindia', 'gun house'],
    expansions: ['meharsoft', 'kgh', 'product lead', 'appointment', 'license']
  },
  {
    triggers: ['research', 'survey', 'study', 'interview', 'interviews', 'user', 'users', 'discovery'],
    expansions: ['zudio', 'stageconnect', 'perplexity', 'conversations', '20-user']
  },
  {
    triggers: ['prd', 'teardown', 'perplexity', 'search', 'citation', 'evidence'],
    expansions: ['perplexity', 'evidence-first', 'chatprd', 'confluence', 'notion ai']
  },
  {
    triggers: ['metric', 'metrics', 'eval', 'evals', 'accuracy', 'precision', 'mape', 'latency', 'result', 'results'],
    expansions: ['precision@4', '94.24%', 'mape', '40%', '10%', '0.89 auc']
  },
  {
    triggers: ['hackathon', 'hackathons', 'sih', 'jetro', 'caterpillar', 'coder', 'competitive'],
    expansions: ['smart india hackathon', 'jetro', 'caterpillar', 'vit top coder']
  }
];

function stemWord(word: string): string {
  if (word.length <= 3) return word;
  return word
    .replace(/(ations|ation|ments|ment|ities|ity|ness|ingly|edly|ies|ing|ed|es|s)$/i, (m) => {
      if (m === 'ies') return 'y';
      return '';
    });
}

function tokenize(text: string, removeStopwords = true): string[] {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9%.+@/\-\s]/g, ' ')
    .split(/\s+/)
    .map((w) => w.trim())
    .filter(Boolean);

  const tokens: string[] = [];
  for (const w of cleaned) {
    if (removeStopwords && STOPWORDS.has(w)) continue;
    tokens.push(w);
    const stemmed = stemWord(w);
    if (stemmed && stemmed !== w && stemmed.length >= 3) {
      tokens.push(stemmed);
    }
  }
  return tokens;
}

function charTrigrams(text: string): Map<string, number> {
  const norm = text.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
  const grams = new Map<string, number>();
  for (let i = 0; i <= norm.length - 3; i++) {
    const g = norm.slice(i, i + 3);
    grams.set(g, (grams.get(g) || 0) + 1);
  }
  return grams;
}

function cosineSimilarity(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  a.forEach((val, key) => {
    normA += val * val;
    const bVal = b.get(key);
    if (bVal) dot += val * bVal;
  });
  b.forEach((val) => {
    normB += val * val;
  });
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

const CURATED_RESUME_CHUNKS: KnowledgeChunk[] = [
  {
    id: 'why_hire',
    title: 'Why Hire Ojasvi Kathuria (PM, AI/ML & Software Fit)',
    source: 'Resume & Portfolio Synthesis',
    category: 'why_hire',
    tags: ['why_hire', 'hire', 'strengths', 'product', 'shipped', 'impact', 'discovery', 'leadership', 'apm'],
    content:
      'Ojasvi combines 0-to-1 product discovery with hands-on AI/ML and full-stack execution: (1) Founded StageConnect after ~325 user conversations and benchmarking 10+ platforms, growing to ~500 waitlist sign-ups and 25–30 committed brands; (2) Shipped the KGH e-commerce platform in 2 months (500+ users) as Product Lead at MeharSoft, cutting no-purchase consultations from 40% to 10% via a Rs. 500 credited fee and automating license checks (~80–90% toil reduction); (3) Built evaluated AI/ML systems including FinAssist RAG (95% Precision@4, 90% faithfulness) and CropSky ML (94.24% XGBoost, 92.6% CNN); (4) Strong fundamentals: CGPA 8.88/10 at VIT Vellore, Top 200 VIT coder (of 6,000), AWS Certified AI Practitioner, and Vice Chairperson of Dramatics leading contingents across NIT Trichy, IITs, and IIM-B.'
  },
  {
    id: 'why_not_hire',
    title: 'Honest Limits & Reasons to Pause (Risks / Gaps)',
    source: 'Portfolio Honest Limits & Stage Assessment',
    category: 'why_not_hire',
    tags: ['why_not_hire', 'limits', 'risks', 'gaps', 'weaknesses', 'student', 'pre-launch', 'concept', 'heuristic'],
    content:
      'Honest constraints from Ojasvi’s portfolio: (1) Career stage — she is a final-year B.Tech student graduating May 2027, so her experience comes from internships, founding StageConnect, and academic projects rather than multi-year full-time PM/SWE tenure; (2) StageConnect (~500 waitlist) is still pre-launch with no stated revenue yet, and the Perplexity AI teardown is an independent PRD study rather than a shipped Perplexity feature; (3) Documented technical limits — FinAssist’s Monte Carlo dropout filter is a heuristic proxy scoped only to AmEx card terms, License Verification keeps government portal captchas manual, and its ~80–90% toil reduction is an operational estimate rather than a large-scale controlled study.'
  },
  {
    id: 'strengths_profile',
    title: 'Core Strengths & Differentiators',
    source: 'Resume & Portfolio Synthesis',
    category: 'strengths',
    tags: ['strengths', 'why_hire', 'discovery', 'execution', 'evals', 'leadership', 'user research'],
    content:
      'Ojasvi’s four standout strengths: (1) User-first discovery — ran ~325 StageConnect interviews, a 20-user Perplexity search study, and an in-person Zudio survey (N=33); (2) Commercial & product trade-off judgment — cut KGH no-purchase consultations from 40% to 10% with a Rs. 500 credited fee and traded ~195 ms latency in FinAssist for financial trust; (3) Technical AI/ML & full-stack fluency — builds with Python, TypeScript, Next.js, FastAPI, RAG/FAISS, XGBoost, and CNNs with offline evals; (4) High-ownership leadership — led 5 interns at MeharSoft, raised Rs. 60K+ sponsorships as Dramatics Vice Chair, and led/performed with Dramatics Club contingents at NIT Trichy, IIT Madras, IIM Bangalore, and IIT Bombay.'
  },
  {
    id: 'profile_education',
    title: 'Education, CGPA & Coursework',
    source: 'Resume & about.md',
    category: 'profile',
    tags: ['vit vellore', 'cgpa', '8.88', 'btech', 'coursework', 'may 2027', 'education'],
    content:
      'Ojasvi Kathuria is a final-year B.Tech student in Computer Science and Business Systems at Vellore Institute of Technology (VIT Vellore, Aug 2023 – May 2027) with a CGPA of 8.88/10. Relevant coursework includes Usability & Design Thinking, AI/ML, IT Project Management, Marketing Research, Financial Management, Entrepreneurship & IP, Behavioral Economics, and Software Engineering.'
  },
  {
    id: 'exp_meharsoft',
    title: 'Software Engineering Intern (Product Lead), MeharSoft Technologies',
    source: 'Resume & projects.md',
    category: 'experience',
    tags: ['meharsoft', 'kgh', 'product lead', 'ecommerce', 'license', '500+ users', '40%', '10%'],
    content:
      'At MeharSoft Technologies (May 2025 – Jul 2025, Punjab), Ojasvi served as Product Lead and Software Engineering Intern reporting to the CEO. She launched the KGH custom e-commerce platform (buyairgunsindia.in) in 2 months (500+ users) leading 5 interns in Agile/Scrum sprints, cut no-purchase consultations from 40% to 10% with a Rs. 500 appointment fee credited against the Rs. 5,000 product price, secured a 6-month free hosting runway, tracked SEO/CTR in Google Search Console and GA4, and proactively automated customer license verification (OpenCV, Selenium), cutting manual effort by ~80–90%.'
  },
  {
    id: 'exp_stageconnect',
    title: 'Founder & CEO, StageConnect',
    source: 'Resume & projects.md',
    category: 'experience',
    tags: ['stageconnect', 'founder', 'waitlist', '325', 'moscow', 'chatprd', 'jira', 'pivot'],
    content:
      'Ojasvi is Founder & CEO of StageConnect (2025 – Present), a two-sided live-performance marketplace. After ~325 discovery conversations and benchmarking 10+ platforms (Mandy, Backstage, CastKro), she pivoted from broad talent directories to verified live-performance gigs. She prioritized 15+ pain points with MoSCoW, wrote user stories in ChatPRD/Jira, built a working website prototype, ran comparative UI credibility tests, and reached 700–800 prospects, ~500 waitlist sign-ups, and 25–30 committed brands. StageConnect is pre-launch and revenue is not stated.'
  },
  {
    id: 'exp_wisework',
    title: 'Software Engineering Trainee (AI/ML Systems), Wise Work',
    source: 'Resume & projects.md',
    category: 'experience',
    tags: ['wise work', 'global energy', 'mape', '23k+', 'statsmodels', 'power bi', 'rag'],
    content:
      'As a Software Engineering Trainee (AI/ML Systems) at Wise Work (Jul 2025 – Feb 2026, Bangalore), Ojasvi built a Global Energy Trends dashboard (Python, SQL, Statsmodels, Power BI), cleaning 23K+ rows across 200+ countries and forecasting demand at 2.5–4.6% MAPE (outperforming a naive baseline out-of-sample; earlier prototype also reached ~0.87 regression R²). She also completed structured GenAI training on RAG, LLMs, and agents, and conducted root-cause analysis on 250K+ partner interaction logs isolating core users aged 35–50.'
  },
  {
    id: 'exp_cropsky',
    title: 'AI/ML Intern, CropSky (VIT-TBI Agritech Startup)',
    source: 'Resume & projects.md',
    category: 'experience',
    tags: ['cropsky', 'xgboost', 'cnn', '94.24%', '92.6%', 'agritech', 'sensor'],
    content:
      'At CropSky (Sep 2024 – Oct 2024, Vellore), Ojasvi worked as an AI/ML Intern and shipped 3 ML-powered prediction models on sensor and image data (XGBoost and CNN) achieving 94.24% accuracy for crop recommendation and 92.6% accuracy for plant disease detection, integrating predictions into a custom frontend and backend.'
  },
  {
    id: 'proj_perplexity',
    title: 'Perplexity AI Product Teardown: Search UX & Evidence Verification',
    source: 'Resume & cases.md',
    category: 'project',
    tags: ['perplexity', 'prd', 'evidence-first', '20-user', 'chatprd', 'notion ai', 'confluence'],
    content:
      'In her independent Perplexity AI Product Teardown (2026), Ojasvi conducted a 20-user search study across 4 query types (factual, technical, comparative, time-sensitive), uncovering gaps in source freshness, outdated citations, and claim verification. She proposed Evidence-First Answers with claim-level source mapping and verification labels (supported, conflicting, unverified), authored the PRD, user stories, and MVP scope in ChatPRD, Notion AI, and Confluence, and defined claim-support precision, unsupported-claim rate, and time-to-verified-answer as success metrics.'
  },
  {
    id: 'proj_finassist',
    title: 'FinAssist: AI Finance Assistant and Expense Tracker',
    source: 'Resume & projects.md',
    category: 'project',
    tags: ['finassist', 'rag', 'faiss', 'fastapi', 'precision@4', 'faithfulness', '200ms', 'jwt'],
    content:
      'FinAssist is a full-stack AI assistant and expense tracker (Python, FastAPI, React, TypeScript, FAISS, Gemini 2.5 Flash) for credit-card terms that answers with source links and confidence scores and refuses without context. Evaluated offline: Precision@4 95%, MRR 1.0, faithfulness 90%, answer correctness ~82%, trading ~195–200 ms latency for a Monte Carlo dropout confidence filter. Extended into an expense tracker with category filters, JWT auth, hashed passwords, and rate limiting.'
  },
  {
    id: 'proj_autotune',
    title: 'Auto-Tune Detection in Voice (EfficientNet-B0)',
    source: 'Resume',
    category: 'project',
    tags: ['autotune', 'efficientnet-b0', 'audio', 'cnn', 'auc', 'precision', 'mel-spectrogram'],
    content:
      'In Auto-Tune Detection in Voice, Ojasvi framed pitch-correction detection as an authenticity problem for producers, educators, and platforms, fine-tuning EfficientNet-B0 on mel-spectrogram, MFCC, and Chroma CQT features. She achieved 80.8% accuracy and 0.89 AUC on a balanced 1,256-clip test set (87.6% precision), using the error split (177 missed vs 64 false flags) to frame precision-recall trade-offs.'
  },
  {
    id: 'leadership_dramatics',
    title: 'Dramatics Leadership & National Fests',
    source: 'Resume & leadership.md',
    category: 'leadership',
    tags: ['dramatics', 'contingent', 'nit trichy', 'iit madras', 'iim bangalore', 'iit bombay', 'vice chairperson', 'riviera'],
    content:
      'As Vice Chairperson of Dramatics at VIT, Ojasvi raised Rs. 60K+ in sponsorships, secured student welfare committee budgets for 5 Riviera events (~1,000 attendees), planned 45+ events and ~6 fests, and led outreach at 3 schools (200–300 students each). She also led and managed the Dramatics Club contingent — and performed in all of them — at NIT Trichy (Festember), IIT Madras (Saarang), IIM Bangalore (Unmaad), and IIT Bombay (Mood Indigo), winning national awards in acting, dramatics, and modelling.'
  },
  {
    id: 'leadership_hackathons',
    title: 'Hackathons, Coding, IEEE CS & Social Outreach',
    source: 'Resume & leadership.md',
    category: 'leadership',
    tags: ['smart india hackathon', 'jetro', 'caterpillar', 'vit top coder', 'ieee', 'zudio', 'ambassador of hope'],
    content:
      'Ojasvi led a 6-member team in Smart India Hackathon 2025 (Top 100 of 300 at VIT, AI hazard-reporting platform), placed Top 180 of 3,000 global in JETRO Global Hackathon Japan (AI crop-demand solution), and Top 30 of 400 teams in Caterpillar Hackathon (voice + ML hazard detection app). She is among the Top 200 programmers of 6,000 at VIT (VIT Top Coder), Senior Core Member at IEEE CS mentoring AI juniors, Ambassador of Hope Award recipient (Govt. of Punjab, Top 100 of 3,000), Zudio field researcher (N=33 shoppers), and Art of Living volunteer (1,200 attendees).'
  },
  {
    id: 'skills_summary',
    title: 'Skills, Product Tools & Engineering Stack',
    source: 'Resume & toolkit.md',
    category: 'skills',
    tags: ['pm', 'prd', 'moscow', 'evals', 'python', 'typescript', 'nextjs', 'react', 'fastapi', 'postgresql', 'aws', 'docker', 'power bi', 'sql'],
    content:
      'Product & Strategy: User research, competitor & pricing analysis, MoSCoW prioritization, roadmapping, PRDs, user stories, success & guardrail metrics, go-to-market, stakeholder management, AI evals, Agile/Scrum, ChatPRD, Notion AI, Confluence, Jira. AI/ML: Python, Generative AI, LLMs, RAG, FAISS, XGBoost, CNNs, OpenCV, Statsmodels. Full-Stack & Data: TypeScript, JavaScript, Next.js, React, FastAPI, REST APIs, PostgreSQL, MERN, Prisma, AWS, Docker, Git, SQL, Power BI, Google Analytics, Java, C/C++. Certifications: AWS Certified AI Practitioner (AIF-C01), Deep Learning (A-Z), Power BI.'
  },
  {
    id: 'contact_info',
    title: 'Contact Credentials & Resume',
    source: 'Resume & contact.md',
    category: 'contact',
    tags: ['email', 'phone', 'linkedin', 'github', 'resume', 'contact', 'website'],
    content:
      'Reach Ojasvi Kathuria at ojasvikathuria2005@gmail.com, +91 9779918777, LinkedIn (linkedin.com/in/ojasvi-kathuria-2a8932299), GitHub (github.com/Ojasvi777), or ojasvikathuria.in. Her single-page ATS resume PDF is downloadable from the top navigation bar and the Say Hello / Contact section.'
  }
];

let cachedCorpus: KnowledgeChunk[] | null = null;

export function getKnowledgeCorpus(): KnowledgeChunk[] {
  if (cachedCorpus !== null) return cachedCorpus;

  const chunks: KnowledgeChunk[] = [...CURATED_RESUME_CHUNKS];
  const contentDir = path.join(process.cwd(), 'content');

  if (fs.existsSync(contentDir)) {
    const mdFiles = ['about.md', 'projects.md', 'cases.md', 'leadership.md', 'toolkit.md', 'process.md', 'contact.md'];
    for (const file of mdFiles) {
      const filePath = path.join(contentDir, file);
      if (!fs.existsSync(filePath)) continue;
      const raw = fs.readFileSync(filePath, 'utf-8');
      const sections = raw.split(/\n(?=##\s+)/);
      sections.forEach((sec, idx) => {
        const cleaned = sec
          .replace(/^#+\s*.*\n?/, '')
          .replace(/\[TODO[^\]]*\]/gi, '')
          .replace(/^\s*[-*]\s*/gm, '')
          .replace(/\n+/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        if (cleaned.length < 40) return;
        const firstLine = sec.trim().split('\n')[0].replace(/^#+\s*/, '').trim();
        chunks.push({
          id: `md_${file}_${idx}`,
          title: firstLine || file,
          source: file,
          category: file.startsWith('leadership')
            ? 'leadership'
            : file.startsWith('toolkit')
            ? 'skills'
            : file.startsWith('contact')
            ? 'contact'
            : file.startsWith('about')
            ? 'profile'
            : 'project',
          tags: tokenize(firstLine, true).slice(0, 8),
          content: cleaned
        });
      });
    }
  }

  cachedCorpus = chunks;
  return cachedCorpus;
}

interface IndexedChunk {
  chunk: KnowledgeChunk;
  docLen: number;
  tfMap: Map<string, number>;
  titleTagTokens: Set<string>;
  docTrigrams: Map<string, number>;
  titleLower: string;
  contentLower: string;
}

interface SearchIndex {
  items: IndexedChunk[];
  df: Map<string, number>;
  avgDocLen: number;
  corpusTextLower: string;
}

let cachedIndex: SearchIndex | null = null;

function getSearchIndex(): SearchIndex {
  if (cachedIndex !== null) return cachedIndex;

  const corpus = getKnowledgeCorpus();
  const N = Math.max(1, corpus.length);
  const df = new Map<string, number>();
  let totalLen = 0;

  const items: IndexedChunk[] = corpus.map((chunk) => {
    const docTokens = tokenize(`${chunk.title} ${chunk.tags.join(' ')} ${chunk.content}`, true);
    const titleTagTokens = new Set(tokenize(`${chunk.title} ${chunk.tags.join(' ')}`, true));
    const docLen = Math.max(1, docTokens.length);
    totalLen += docLen;

    const tfMap = new Map<string, number>();
    const unique = new Set<string>();
    for (const t of docTokens) {
      tfMap.set(t, (tfMap.get(t) || 0) + 1);
      unique.add(t);
    }
    unique.forEach((t) => df.set(t, (df.get(t) || 0) + 1));

    return {
      chunk,
      docLen,
      tfMap,
      titleTagTokens,
      docTrigrams: charTrigrams(`${chunk.title} ${chunk.content}`),
      titleLower: chunk.title.toLowerCase(),
      contentLower: chunk.content.toLowerCase()
    };
  });

  cachedIndex = {
    items,
    df,
    avgDocLen: totalLen / N,
    corpusTextLower: corpus.map((c) => `${c.title} ${c.content}`.toLowerCase()).join(' ')
  };
  return cachedIndex;
}

export function semanticSearch(query: string, topK = 6): ScoredChunk[] {
  const { items, df, avgDocLen } = getSearchIndex();
  const qLower = query.toLowerCase();
  const baseTokens = tokenize(query, true);

  // Concept expansion for unseen phrasings & vocabulary bridging
  const expandedTokens = new Set<string>(baseTokens);
  for (const rule of CONCEPT_EXPANSIONS) {
    if (rule.triggers.some((t) => qLower.includes(t))) {
      for (const exp of rule.expansions) {
        expandedTokens.add(exp.toLowerCase());
        tokenize(exp, true).forEach((t) => expandedTokens.add(t));
      }
    }
  }

  const queryTokenList = Array.from(expandedTokens);
  const queryTrigrams = charTrigrams(query);
  const N = items.length;
  const k1 = 1.4;
  const b = 0.65;

  const importantPhrases = [
    'wise work', 'meharsoft', 'stageconnect', 'finassist', 'cropsky',
    'perplexity', 'auto-tune', 'autotune', 'dramatics', 'zudio',
    'smart india', 'jetro', 'caterpillar', 'license verification'
  ];

  const scored: ScoredChunk[] = items.map((item) => {
    const { chunk, docLen, tfMap, titleTagTokens, docTrigrams, titleLower, contentLower } = item;

    // 1. BM25 lexical & expanded concept score
    let bm25 = 0;
    for (const qTok of queryTokenList) {
      const tf = tfMap.get(qTok) || 0;
      if (tf === 0) continue;
      const docFreq = df.get(qTok) || 1;
      const idf = Math.log(1 + (N - docFreq + 0.5) / (docFreq + 0.5));
      const num = tf * (k1 + 1);
      const den = tf + k1 * (1 - b + b * (docLen / avgDocLen));
      const titleBoost = titleTagTokens.has(qTok) ? 1.6 : 1.0;
      bm25 += idf * (num / den) * titleBoost;
    }

    // 2. Direct tag match bonus for concept expansions
    let tagBonus = 0;
    for (const tag of chunk.tags) {
      const tagLower = tag.toLowerCase();
      if (expandedTokens.has(tagLower) || qLower.includes(tagLower)) {
        tagBonus += 1.2;
      }
    }

    // 3. Character 3-gram cosine similarity (catches typos & surface variants)
    const triSim = cosineSimilarity(queryTrigrams, docTrigrams);

    // 4. Exact entity/title phrase match boost + preference for curated chunks
    let phraseBoost = 0;
    for (const phrase of importantPhrases) {
      if (qLower.includes(phrase) && (titleLower.includes(phrase) || contentLower.includes(phrase))) {
        phraseBoost += titleLower.includes(phrase) ? 8.0 : 4.0;
      }
    }
    const curatedBoost = chunk.id.startsWith('md_') ? 0 : 1.5;

    const totalScore = bm25 + tagBonus + triSim * 5.0 + phraseBoost + curatedBoost;
    return { chunk, score: totalScore };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK);
}

export function detectUnseenIntent(query: string): 'why_hire' | 'why_not_hire' | 'strengths' | 'general' {
  const q = query.toLowerCase();
  const isNegative =
    q.includes("shouldn't") ||
    q.includes('shouldnt') ||
    q.includes('should not') ||
    q.includes('not hire') ||
    q.includes('weakness') ||
    q.includes('drawback') ||
    q.includes('red flag') ||
    q.includes('cons') ||
    q.includes('downside') ||
    q.includes('gap') ||
    q.includes('risk') ||
    q.includes('flaw') ||
    q.includes('concern');

  if (isNegative) return 'why_not_hire';

  if (
    q.includes('why hire') ||
    q.includes('should i hire') ||
    q.includes('should we hire') ||
    q.includes('why i should hire') ||
    q.includes('good fit') ||
    q.includes('hire her') ||
    q.includes('hire ojasvi')
  ) {
    return 'why_hire';
  }

  if (
    q.includes('strength') ||
    q.includes('strenght') ||
    q.includes('good at') ||
    q.includes('standout') ||
    q.includes('superpower') ||
    q.includes('best quality') ||
    q.includes('what makes her')
  ) {
    return 'strengths';
  }

  return 'general';
}

export function synthesizeLocalRagAnswer(query: string, retrieved: ScoredChunk[]): { reply: string; source: string } {
  const intent = detectUnseenIntent(query);

  if (intent === 'why_hire') {
    const chunk = retrieved.find((r) => r.chunk.id === 'why_hire')?.chunk || CURATED_RESUME_CHUNKS[0];
    return { reply: chunk.content, source: chunk.source };
  }

  if (intent === 'why_not_hire') {
    const chunk = retrieved.find((r) => r.chunk.id === 'why_not_hire')?.chunk || CURATED_RESUME_CHUNKS[1];
    return { reply: chunk.content, source: chunk.source };
  }

  if (intent === 'strengths') {
    const chunk = retrieved.find((r) => r.chunk.id === 'strengths_profile')?.chunk || CURATED_RESUME_CHUNKS[2];
    return { reply: chunk.content, source: chunk.source };
  }

  // Check "does she know X / have experience in X" when X is absent from portfolio
  const qLower = query.toLowerCase().trim();
  const skillProbeMatch = qLower.match(/(?:know|use|worked with|experience with|experience in|familiar with)\s+([a-z0-9+#.\-\s]{2,40})/);
  if (skillProbeMatch) {
    const { corpusTextLower } = getSearchIndex();
    const probedTerms = tokenize(skillProbeMatch[1], true).filter((t) => t.length >= 2 && !['any', 'tool', 'tools', 'tech', 'stack', 'skill', 'skills', 'language', 'languages'].includes(t));
    if (probedTerms.length > 0 && probedTerms.every((t) => !corpusTextLower.includes(t))) {
      return {
        reply:
          "That is not in my portfolio. Ojasvi's documented skills focus on Product Management (PRDs, user research, MoSCoW, AI evals), AI/ML (Python, RAG, FAISS, XGBoost, CNNs, OpenCV), and Full-Stack Software (TypeScript, Next.js, React, FastAPI, PostgreSQL, AWS, Docker). See /toolkit for the full list.",
        source: 'toolkit.md'
      };
    }
  }

  // General semantic RAG fallback over top retrieved chunks
  const best = retrieved[0];
  if (!best || best.score < 5.0) {
    return {
      reply:
        "That is not in my portfolio. You can explore Ojasvi's projects in /work, Perplexity PRD & product decisions in /cases, verified metrics in /observe, or skills in /toolkit.",
      source: 'ask-ojasvi.md'
    };
  }

  // Prefer the single richest curated chunk when it has high confidence, or blend two complementary curated chunks
  const curatedTop = retrieved.filter((r) => !r.chunk.id.startsWith('md_') && r.score >= Math.max(5.0, best.score * 0.65));
  const chosen = curatedTop.length > 0 ? curatedTop : [best];

  if (chosen.length === 1 || chosen[0].chunk.content.length > 260) {
    return {
      reply: chosen[0].chunk.content,
      source: chosen[0].chunk.source
    };
  }

  const combined = `${chosen[0].chunk.content} ${chosen[1].chunk.content}`;
  const sources = Array.from(new Set(chosen.slice(0, 2).map((c) => c.chunk.source))).join(' & ');

  return {
    reply: combined,
    source: sources
  };
}
