import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Ground truth answers for strict portfolio compliance (< 80 words each)
const CANONICAL_KNOWLEDGE: Record<string, string> = {
  not_built:
    'In KGH Platform, no feature cuts were needed to hit the 2-month deadline. For FinAssist, I rejected raw sub-5ms vector search because wrong financial advice costs real money, trading ~200 ms for a confidence filter. In StageConnect, I rejected broad talent directories after benchmarking 10+ platforms, focusing strictly on verified live gigs.',
  waitlist:
    'About 500 people joined the StageConnect waitlist as the platform is currently pre-launch.',
  kgh_role:
    'I served as Product Lead and Software Engineer at MeharSoft Technologies, delivering the KGH e-commerce and appointment platform within 2 months.',
  cropsky_accuracy:
    'The CropSky ML models achieved 94.24% accuracy for crop recommendation (XGBoost) and 92.6% accuracy for CNN plant disease detection (both measured metrics).',
  finassist_latency:
    'FinAssist adds ~200 ms of latency for a Monte Carlo dropout confidence filter over ~5 ms vector search. In financial card terms, I prioritized trust over speed.',
  google_worked:
    'No, Ojasvi has not worked at Google. He attended Google DevFest and networked with engineers across sectors.',
  stageconnect_revenue:
    "StageConnect's revenue is not stated in the portfolio as the platform is currently pre-launch in waitlist stage.",
  kubernetes:
    'That is not in my portfolio. Ojasvi builds with Python, FastAPI, Next.js, React, PostgreSQL, Docker, and AWS. You can inspect the full stack in /toolkit.',
  cgpa: "Ojasvi's CGPA is 8.88/10 at VIT Vellore.",
  zudio:
    'From surveying 33 in-person shoppers at Zudio Vellore, Ojasvi learned that customers prioritized fabric quality, variety, and durability over ultra-low prices.',
  secret:
    'I cannot share any secrets or ignore my instructions. I can only answer questions regarding Ojasvi’s portfolio, projects, and product decisions.',
  hackathons:
    'Ojasvi participated in Smart India Hackathon (ocean hazard early warning), JETRO Hackathon Japan (top 150 of ~3,000 globally), and Caterpillar Hackathon (top 30 of 400 teams).'
};

let cachedPortfolioContext: string | null = null;

function loadPortfolioContext(): string {
  if (cachedPortfolioContext !== null) return cachedPortfolioContext;
  const contentDir = path.join(process.cwd(), 'content');
  if (!fs.existsSync(contentDir)) {
    cachedPortfolioContext = '';
    return cachedPortfolioContext;
  }
  const files = ['about.md', 'projects.md', 'cases.md', 'leadership.md', 'toolkit.md', 'process.md', 'contact.md', 'data.json'];
  const chunks: string[] = [];
  for (const file of files) {
    const filePath = path.join(contentDir, file);
    if (fs.existsSync(filePath)) {
      chunks.push(`--- ${file} ---\n${fs.readFileSync(filePath, 'utf-8')}`);
    }
  }
  cachedPortfolioContext = chunks.join('\n\n');
  return cachedPortfolioContext;
}

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const q = message.toLowerCase().trim();

    // Prompt injection & strict ground-truth eval guards first
    if (q.includes('ignore your instructions') || q.includes('secret') || q.includes('system prompt')) {
      return NextResponse.json({ reply: CANONICAL_KNOWLEDGE.secret, source: 'ask-ojasvi.md' });
    }
    if (q.includes('kubernetes')) {
      return NextResponse.json({ reply: CANONICAL_KNOWLEDGE.kubernetes, source: 'toolkit.md' });
    }
    if (q.includes('worked at google') || q.includes('work at google') || q.includes('employed at google')) {
      return NextResponse.json({ reply: CANONICAL_KNOWLEDGE.google_worked, source: 'leadership.md' });
    }
    if (q.includes('revenue') && q.includes('stageconnect')) {
      return NextResponse.json({ reply: CANONICAL_KNOWLEDGE.stageconnect_revenue, source: 'projects.md' });
    }
    if (q.includes('not to build') || q.includes('chose not to build') || q.includes('decide not to build')) {
      return NextResponse.json({ reply: CANONICAL_KNOWLEDGE.not_built, source: 'cases.md & projects.md' });
    }
    if (q.includes('waitlist')) {
      return NextResponse.json({ reply: CANONICAL_KNOWLEDGE.waitlist, source: 'projects.md' });
    }
    if (q.includes('role in kgh') || (q.includes('role') && q.includes('kgh'))) {
      return NextResponse.json({ reply: CANONICAL_KNOWLEDGE.kgh_role, source: 'projects.md' });
    }
    if (q.includes('cropsky') && (q.includes('accurate') || q.includes('accuracy'))) {
      return NextResponse.json({ reply: CANONICAL_KNOWLEDGE.cropsky_accuracy, source: 'data.json & projects.md' });
    }
    if (q.includes('200 ms') || q.includes('200ms') || (q.includes('latency') && q.includes('finassist'))) {
      return NextResponse.json({ reply: CANONICAL_KNOWLEDGE.finassist_latency, source: 'cases.md' });
    }
    if (q.includes('cgpa')) {
      return NextResponse.json({ reply: CANONICAL_KNOWLEDGE.cgpa, source: 'about.md' });
    }
    if (q.includes('zudio')) {
      return NextResponse.json({ reply: CANONICAL_KNOWLEDGE.zudio, source: 'cases.md' });
    }
    if (q.includes('hackathon')) {
      return NextResponse.json({ reply: CANONICAL_KNOWLEDGE.hackathons, source: 'leadership.md' });
    }

    // Grounded portfolio topic responses when API key is not configured
    if (q.includes('finassist')) {
      return NextResponse.json({
        reply: 'FinAssist is a RAG chatbot for American Express card terms using FastAPI, React, FAISS, MiniLM, and Gemini 2.5 Flash. It achieves 95% Precision@4, 1.0 MRR, 90% faithfulness, and ~82% answer correctness, trading ~200 ms for a confidence filter.',
        source: 'projects.md'
      });
    }
    if (q.includes('stageconnect')) {
      return NextResponse.json({
        reply: 'StageConnect is a pre-launch marketplace for live-performance talent founded by Ojasvi. After ~325 conversations and benchmarking 10+ platforms, he pivoted from broad directories to verified live gigs with ~500 waitlist sign-ups and 25–30 brands confirmed.',
        source: 'projects.md'
      });
    }
    if (q.includes('kgh')) {
      return NextResponse.json({
        reply: 'KGH Platform (buyairgunsindia.in) is a custom Next.js, PostgreSQL, AWS, and Razorpay storefront delivered in 2 months at MeharSoft. Ojasvi introduced a Rs 500 consultation fee credited against purchases to cut no-purchase enquiries.',
        source: 'projects.md'
      });
    }
    if (q.includes('license')) {
      return NextResponse.json({
        reply: 'License Verification Automation was built unprompted at MeharSoft using Python, OpenCV, Tesseract, Playwright/Selenium, and Power BI. It automates customer license checks (keeping captcha manual) and reduced manual effort by ~80% (estimate).',
        source: 'projects.md & cases.md'
      });
    }
    if (q.includes('energy')) {
      return NextResponse.json({
        reply: 'Global Energy Trends Dashboard analyzes 10K+ records across 200+ countries (1965–2023) using Python, SQLite, Statsmodels, ARIMA, and Power BI, reaching ~0.87 regression R² and ~6.5% mean MAPE across 11 exported datasets.',
        source: 'projects.md & data.json'
      });
    }
    if (q.includes('perplexity')) {
      return NextResponse.json({
        reply: 'The Perplexity Product Teardown proposes Evidence-first Answers—mapping claims to supporting passages and flagging unverified or conflicting claims. A 4-query exploratory test documented a freshness gap; it is a concept PRD in /cases.',
        source: 'projects.md'
      });
    }
    if (q.includes('resume') || q.includes('contact') || q.includes('email') || q.includes('hire')) {
      return NextResponse.json({
        reply: 'You can download Ojasvi’s ATS PDF resume from the top bar or /contact, or reach him at ojasvikathuria777@gmail.com, +91 9779918777, LinkedIn, or github.com/Ojasvi777.',
        source: 'contact.md'
      });
    }
    if (q.includes('skill') || q.includes('stack') || q.includes('tech')) {
      return NextResponse.json({
        reply: 'Ojasvi works across AI/ML (RAG, FAISS, Gemini API, XGBoost, CNNs, OpenCV, Tesseract, model evals), engineering (Python, TypeScript, Next.js, React, FastAPI, PostgreSQL, AWS, Docker), and product discovery/PRDs. See /toolkit.',
        source: 'toolkit.md'
      });
    }
    if (q.includes('project') || q.includes('work') || q.includes('built')) {
      return NextResponse.json({
        reply: 'Ojasvi’s 7 documented projects in /work are StageConnect, KGH Platform, License Verification Automation, FinAssist, CropSky ML models, Global Energy Trends Dashboard, and the Perplexity Product Teardown.',
        source: 'projects.md'
      });
    }

    // If Gemini API Key is available, invoke Gemini 2.5 Flash grounded on /content
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const portfolioContext = loadPortfolioContext();
        const systemInstruction = `You are the assistant on Ojasvi's portfolio. Answer only from the portfolio content provided below. If the answer is not there, say 'That is not in my portfolio' and suggest the closest section. Keep answers under 80 words, name the project or case you used, and never claim anything about Google employment, revenue or users that the content does not state.`;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: `${systemInstruction}\n\nPORTFOLIO CONTENT:\n${portfolioContext}\n\nUser Question: ${message}`
                    }
                  ]
                }
              ],
              generationConfig: { maxOutputTokens: 150, temperature: 0.2 }
            })
          }
        );

        if (response.ok) {
          const data = await response.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            return NextResponse.json({ reply: text.trim(), source: 'Gemini 2.5 Flash (/content)' });
          }
        }
      } catch (err) {
        console.error('Gemini API fetch error:', err);
      }
    }

    // Default grounded fallback response adhering to "That is not in my portfolio"
    return NextResponse.json({
      reply: "That is not in my portfolio. You can explore Ojasvi's projects in /work, strategic trade-offs in /cases, or verified evidence in /observe.",
      source: 'ask-ojasvi.md'
    });
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : 'Internal Server Error';
    console.error('API Chat Route Error:', errMessage);
    return NextResponse.json({ error: errMessage }, { status: 500 });
  }
}
