import React from 'react';
import { Wrench, BookOpen, Cpu, Code2 } from 'lucide-react';

export default function ToolkitPage() {
  const skillSections = [
    {
      title: 'Product Management & Strategy',
      subtitle: 'Primary Focus',
      icon: BookOpen,
      color: 'text-rose-400',
      skills: [
        'User Research & Discovery',
        'PRDs & User Stories',
        'MoSCoW Prioritization',
        'Roadmapping & MVP Scoping',
        'Success & Guardrail Metrics',
        'Competitor & Pricing Analysis',
        'Go-To-Market & Stakeholder Mgmt',
        'AI Evals & Root-Cause Analysis',
        'Agile & Scrum',
        'Jira, Confluence, Notion AI & ChatPRD'
      ]
    },
    {
      title: 'AI / Machine Learning & Data',
      subtitle: 'Second Focus',
      icon: Cpu,
      color: 'text-blue-400',
      skills: [
        'Python',
        'Generative AI & LLMs',
        'RAG & FAISS Vector Search',
        'XGBoost & CNNs',
        'OpenCV & Statsmodels',
        'SQL',
        'Power BI',
        'Google Analytics'
      ]
    },
    {
      title: 'Full-Stack & Software Engineering',
      subtitle: 'Engineering Foundation',
      icon: Code2,
      color: 'text-emerald-400',
      skills: [
        'TypeScript & JavaScript',
        'Next.js & React',
        'FastAPI & REST APIs',
        'PostgreSQL & Prisma',
        'Node.js / MERN',
        'AWS & Docker',
        'Java & C/C++',
        'Git'
      ]
    }
  ];

  return (
    <div className="space-y-6 max-w-5xl pb-12">
      <div className="border-b border-[#3c4043] pb-5 space-y-2">
        <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
          <Wrench className="w-3.5 h-3.5 text-blue-400" />
          <span>CORE SKILLS &amp; TOOLKIT</span>
        </div>
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Skills &amp; Technical Toolkit
        </h1>
        <p className="text-xs text-[#9aa0a6] max-w-2xl leading-relaxed">
          Curated from shipped work — led by Product Management &amp; Strategy, followed by AI/ML &amp; Data, and grounded in Full-Stack Software Engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {skillSections.map((sec) => {
          const Icon = sec.icon;
          return (
            <div key={sec.title} className="bg-[#1e1f20] border border-[#3c4043] rounded-2xl p-5 space-y-3 flex flex-col">
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-xs font-mono font-semibold">
                  <Icon className={`w-4 h-4 ${sec.color}`} />
                  <span className="text-white">{sec.title}</span>
                </div>
                <div className="text-[10px] font-mono uppercase text-zinc-400">{sec.subtitle}</div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {sec.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-[#18191b] border border-[#3c4043]/70 px-2.5 py-1 rounded-lg text-[11px] font-mono text-zinc-300 hover:border-blue-500/40 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
