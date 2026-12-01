'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EvidenceChip from '@/components/EvidenceChip';
import TodoBadge from '@/components/TodoBadge';
import { PROJECTS_DATA, ProjectItem } from '@/lib/projectsData';
import {
  X,
  FolderKanban,
  BookOpen,
  Activity,
  Mail,
  Linkedin,
  Github,
  FileText,
  KeyRound,
  Check,
  Copy,
  Terminal,
  ExternalLink,
  RotateCw,
  Sparkles,
  Trophy,
  Award,
  Layers,
  CheckCircle2,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';

export type ManifestTab =
  | 'work'
  | 'leadership'
  | 'cases'
  | 'observe'
  | 'about'
  | 'contact';

interface DepotManifestModalProps {
  isOpen: boolean;
  initialTab?: ManifestTab;
  onClose: () => void;
}

export default function DepotManifestModal({
  isOpen,
  initialTab = 'work',
  onClose
}: DepotManifestModalProps) {
  const [activeTab, setActiveTab] = useState<ManifestTab>(initialTab);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [apiKeyGenerated, setApiKeyGenerated] = useState(false);
  const [isGeneratingKey, setIsGeneratingKey] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  // Synchronize initialTab when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setSelectedProjectId(null);
    }
  }, [isOpen, initialTab]);

  // Escape key listener
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        if (selectedProjectId) {
          setSelectedProjectId(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, selectedProjectId]);

  if (!isOpen) return null;

  const handleGenerateKey = () => {
    setIsGeneratingKey(true);
    setTimeout(() => {
      setIsGeneratingKey(false);
      setApiKeyGenerated(true);
    }, 450);
  };

  const handleCopyCredentials = () => {
    const credsText = [
      'Name: Ojasvi Kathuria',
      'Email: ojasvikathuria2005@gmail.com',
      'Phone: +91 9779918777',
      'LinkedIn: https://linkedin.com/in/ojasvi-kathuria-2a8932299',
      'GitHub: https://github.com/Ojasvi777',
      'Website: https://ojasvikathuria.in',
      'Resume: /assets/Ojasvi_Resume_Google_APM_VITVellore.pdf'
    ].join('\n');
    navigator.clipboard.writeText(credsText);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedProject = selectedProjectId
    ? PROJECTS_DATA.find((p) => p.id === selectedProjectId)
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-[#04112e]/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        className="relative w-full max-w-5xl max-h-[94dvh] flex flex-col rounded-2xl border-2 border-white/20 shadow-2xl bg-[#091a3d] text-white overflow-hidden"
      >
        {/* ================= MODAL TOP BAR (CARGO MANIFEST HEADER) ================= */}
        <div className="relative px-4 sm:px-6 py-3.5 sm:py-4 bg-[#071533] border-b border-white/15 flex items-center justify-between gap-2 select-none">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shadow-sm shadow-emerald-400/50 flex-shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] sm:text-xs font-black tracking-widest text-blue-200 uppercase truncate">
                  CARGO MANIFEST // DEPOT RECORD
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  OJASVI · VIT &apos;27
                </span>
              </div>
              <p className="text-[11px] text-blue-200/70 font-sans truncate">
                Evidence-backed product portfolio &amp; technical deep dive
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Cargo Manifest"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ================= TAB NAVIGATION STRIP ================= */}
        <div className="px-6 py-2.5 bg-[#06122b] border-b border-white/10 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {[
            { id: 'work', label: 'THE WORK', count: '7 Projects', icon: FolderKanban },
            { id: 'leadership', label: 'LEADERSHIP & AWARDS', count: 'Dramatics & Hackathons', icon: Trophy },
            { id: 'cases', label: 'PM WORK & PRDs', count: 'Perplexity PRD', icon: BookOpen },
            { id: 'observe', label: 'METRICS BY PROJECT', count: 'Audited', icon: Activity },
            { id: 'about', label: 'ABOUT & CERTS', count: 'Bio', icon: Sparkles },
            { id: 'contact', label: 'SAY HELLO', count: 'Credentials', icon: KeyRound }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as ManifestTab);
                  setSelectedProjectId(null);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/40 border border-blue-400/50'
                    : 'text-blue-200/70 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded ${
                    isActive ? 'bg-black/25 text-blue-100' : 'text-blue-300/60'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ================= TAB CONTENT SCROLLER ================= */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 text-slate-200">
          {/* TAB 1: THE WORK (INTERACTIVE PROJECT DEEP DIVES) */}
          {activeTab === 'work' && (
            <div className="space-y-6">
              {!selectedProject ? (
                // PROJECTS GRID LIST (1 to 7 in exact order)
                <>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                        The Work · 7 Projects, Platforms &amp; ML
                      </h3>
                      <p className="text-xs md:text-sm text-slate-300 mt-1">
                        Click on any project to inspect why and what I built, trade-off decisions, and empirical results.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-blue-300/80">
                      7 Projects
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {PROJECTS_DATA.map((project, idx) => (
                      <div
                        key={project.id}
                        onClick={() => setSelectedProjectId(project.id)}
                        className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3 hover:border-blue-400/50 hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] text-blue-300/70 font-semibold">
                                0{idx + 1}
                              </span>
                              {project.status.startsWith('[TODO') ? (
                                <TodoBadge label={project.status} />
                              ) : (
                                <span
                                  className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded border ${project.statusColor}`}
                                >
                                  {project.status}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-[11px] font-mono text-blue-300 group-hover:text-white transition-colors">
                              <span>Inspect</span>
                              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>

                          <h4 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                            {project.title}
                          </h4>

                          <p className="text-xs text-slate-300 leading-relaxed">
                            {project.summary}
                          </p>
                        </div>

                        <div className="space-y-3 pt-2">
                          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                            <span>{project.role}</span>
                            {project.timeframe && (
                              project.timeframe === '[TODO]' ? (
                                <TodoBadge label="[TODO]" />
                              ) : (
                                <span>{project.timeframe}</span>
                              )
                            )}
                          </div>

                          {/* Tech Stack Pills */}
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 3).map((tech, i) => (
                              tech.includes('[TODO]') ? (
                                <TodoBadge key={i} label={tech} />
                              ) : (
                                <span
                                  key={i}
                                  className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/30 border border-white/10 text-slate-300"
                                >
                                  {tech}
                                </span>
                              )
                            ))}
                            {project.stack.length > 3 && (
                              <span className="text-[10px] font-mono px-1.5 py-0.5 text-slate-400">
                                +{project.stack.length - 3} more
                              </span>
                            )}
                          </div>

                          {/* Primary Evidence Metric */}
                          {project.whatHappened.evidenceChips[0] && (
                            <div className="pt-2 flex items-center justify-between border-t border-white/5">
                              <span className="text-[11px] font-mono text-white font-semibold">
                                {project.whatHappened.evidenceChips[0].label}
                              </span>
                              <EvidenceChip
                                type={project.whatHappened.evidenceChips[0].type}
                                method={project.whatHappened.evidenceChips[0].method}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                // SINGLE PROJECT INTERACTIVE DEEP DIVE (6-PART TEMPLATE)
                <div className="space-y-6 animate-in fade-in duration-200">
                  {/* Back button */}
                  <button
                    onClick={() => setSelectedProjectId(null)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-blue-200 hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to All 7 Projects</span>
                  </button>

                  {/* 1. TITLE, ONE-LINE SUMMARY, STATUS TAG, MY ROLE, TIMEFRAME, STACK CHIPS */}
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {selectedProject.status.startsWith('[TODO') ? (
                          <TodoBadge label={selectedProject.status} />
                        ) : (
                          <span
                            className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded border ${selectedProject.statusColor}`}
                          >
                            {selectedProject.status}
                          </span>
                        )}
                        <span className="text-xs font-mono text-slate-300">
                          Role: <strong className="text-white">{selectedProject.role}</strong>
                        </span>
                      </div>

                      {selectedProject.timeframe && (
                        selectedProject.timeframe === '[TODO]' ? (
                          <TodoBadge label="Timeframe [TODO]" />
                        ) : (
                          <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-black/40 border border-white/10 text-blue-300">
                            {selectedProject.timeframe}
                          </span>
                        )
                      )}
                    </div>

                    <div>
                      <h3 className="text-2xl md:text-3xl font-extrabold text-white">
                        {selectedProject.title}
                      </h3>
                      <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                        {selectedProject.summary}
                      </p>
                    </div>

                    {/* Stack chips */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/10">
                      <span className="text-xs font-mono text-slate-400 mr-1">Stack:</span>
                      {selectedProject.stack.map((tech, i) => (
                        tech.includes('[TODO]') ? (
                          <TodoBadge key={i} label={tech} />
                        ) : (
                          <span
                            key={i}
                            className="text-xs font-mono px-2.5 py-0.5 rounded bg-black/40 border border-white/10 text-slate-200"
                          >
                            {tech}
                          </span>
                        )
                      ))}
                    </div>
                  </div>

                  {/* 2 & 3. WHY I BUILT IT & WHAT I BUILT */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* 2. Why I built it */}
                    <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                      <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-wider block">
                        02 / {selectedProject.whyBuiltLabel || 'Why I built it'}
                      </span>
                      <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                        {selectedProject.whyBuilt}
                      </p>
                    </div>

                    {/* 3. What I built */}
                    <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                      <span className="font-mono text-xs font-bold text-blue-400 uppercase tracking-wider block">
                        03 / {selectedProject.whatIBuiltLabel || 'What I built'}
                      </span>
                      <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                        {selectedProject.whatIBuilt}
                      </p>
                    </div>
                  </div>

                  {/* 4. DECISIONS I MADE (3 to 4 items, each Decision + Why) */}
                  <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3">
                    <span className="font-mono text-xs font-bold text-purple-400 uppercase tracking-wider block">
                      04 / Decisions I made
                    </span>

                    <div className="space-y-3">
                      {selectedProject.decisions.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/20 space-y-2"
                        >
                          <div className="flex items-start gap-2">
                            <span className="font-mono text-xs font-bold text-amber-400 whitespace-nowrap">
                              Decision {idx + 1}:
                            </span>
                            <span className="text-xs font-semibold text-white">
                              {item.decision.includes('[TODO]') ? (
                                <TodoBadge label={item.decision} />
                              ) : (
                                item.decision
                              )}
                            </span>
                          </div>
                          <div className="text-xs text-slate-300 pl-4 border-l-2 border-amber-400/30 ml-2 leading-relaxed">
                            <strong className="text-amber-200 font-mono">Why:</strong>{' '}
                            {item.why.includes('[TODO]') ? (
                              <TodoBadge label={item.why} />
                            ) : (
                              item.why
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 5. WHAT HAPPENED: results with evidence chips, plus anything that broke and how I fixed it */}
                  <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-4">
                    <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                      05 / What happened
                    </span>

                    <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                      {selectedProject.whatHappened.text}
                    </p>

                    {/* Evidence Chips row */}
                    {selectedProject.whatHappened.evidenceChips.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                        {selectedProject.whatHappened.evidenceChips.map((chip, idx) => {
                          if (chip.isTodo) {
                            return <TodoBadge key={idx} label={chip.label} />;
                          }
                          return (
                            <div
                              key={idx}
                              className="inline-flex items-center gap-2 p-2 rounded-lg bg-black/40 border border-white/10"
                            >
                              <span className="text-xs font-medium text-white">{chip.label}</span>
                              <EvidenceChip type={chip.type} method={chip.method} />
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Anything that broke and how I fixed it */}
                    {selectedProject.whatHappened.brokenAndFixed && (
                      <div className="p-3.5 rounded-lg bg-rose-950/30 border border-rose-500/30 space-y-1 text-xs">
                        <span className="font-mono text-[11px] font-bold text-rose-300 uppercase tracking-wider block">
                          What broke &amp; how I fixed it:
                        </span>
                        <p className="text-rose-100/90 leading-relaxed">
                          {selectedProject.whatHappened.brokenAndFixed}
                        </p>
                      </div>
                    )}

                    {/* Known Limit */}
                    {selectedProject.whatHappened.knownLimit && (
                      <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-500/20 text-xs">
                        <span className="font-mono text-[11px] font-semibold text-amber-300 mr-2">
                          Known Limit:
                        </span>
                        <span className="text-slate-300">{selectedProject.whatHappened.knownLimit}</span>
                      </div>
                    )}

                    {/* Visible TODOs in dev */}
                    {selectedProject.whatHappened.todos && selectedProject.whatHappened.todos.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {selectedProject.whatHappened.todos.map((todo, idx) => (
                          <TodoBadge key={idx} label={todo} />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 6. LINKS ROW */}
                  <div className="p-4 rounded-xl bg-[#06122b] border border-white/15 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-slate-400 uppercase tracking-wider">
                        06 / Links //
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {/* GitHub Button */}
                      {selectedProject.links.githubUrl && (
                        selectedProject.links.githubUrl === '[TODO]' ? (
                          <TodoBadge label="GitHub [TODO]" />
                        ) : (
                          <a
                            href={selectedProject.links.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs font-semibold border border-white/20 shadow transition-all hover:scale-[1.02]"
                          >
                            <Github className="w-4 h-4 text-slate-200" />
                            <span>{selectedProject.links.githubLabel || 'View on GitHub'}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                          </a>
                        )
                      )}

                      {/* Live site Button */}
                      {selectedProject.links.liveUrl && (
                        selectedProject.links.liveUrl === '[TODO]' ? (
                          <TodoBadge label="Live site [TODO]" />
                        ) : selectedProject.links.liveUrl.startsWith('mailto:') ? (
                          <a
                            href={selectedProject.links.liveUrl}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-semibold shadow transition-all hover:scale-[1.02]"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>{selectedProject.links.liveLabel || 'Live site'}</span>
                          </a>
                        ) : (
                          <a
                            href={selectedProject.links.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-semibold shadow transition-all hover:scale-[1.02]"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>{selectedProject.links.liveLabel || 'Live site'}</span>
                          </a>
                        )
                      )}

                      {/* PRD Button */}
                      {selectedProject.links.prdUrl && (
                        selectedProject.links.prdUrl === '[TODO]' ? (
                          <TodoBadge label="PRD [TODO]" />
                        ) : selectedProject.links.prdUrl.startsWith('/') ? (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedProjectId(null);
                              setActiveTab('cases');
                            }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold shadow transition-all hover:scale-[1.02] cursor-pointer"
                          >
                            <FileText className="w-4 h-4" />
                            <span>{selectedProject.links.prdLabel || 'PRD'}</span>
                          </button>
                        ) : (
                          <a
                            href={selectedProject.links.prdUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold shadow transition-all hover:scale-[1.02]"
                          >
                            <FileText className="w-4 h-4" />
                            <span>{selectedProject.links.prdLabel || 'PRD'}</span>
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: LEADERSHIP, DRAMATICS CONTINGENT & HACKATHONS */}
          {activeTab === 'leadership' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                  Leadership, Dramatics Club Contingent &amp; Hackathons
                </h3>
                <p className="text-xs md:text-sm text-slate-300 mt-1">
                  Led and managed the Dramatics Club contingent — and performed on stage — across India&apos;s premier national fests, alongside leading hackathon teams and VIT club operations.
                </p>
              </div>

              {/* Vice Chairperson, Dramatics VIT */}
              <div className="p-5 rounded-xl bg-blue-500/10 border border-blue-400/30 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-blue-300">
                    <Sparkles className="w-4 h-4" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider">
                      Vice Chairperson, Dramatics · VIT Vellore
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/30 text-blue-200 border border-blue-400/20">
                    Rs. 60K+ Sponsorships · 45+ Events
                  </span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Raised Rs. 60K+ in sponsorships and secured student welfare committee budgets to fund 5 Riviera events (~1,000 attendees); planned 45+ events and ~6 fests managing teams, judges, and faculty approvals; led outreach at 3 schools (200–300 students each).
                </p>
              </div>

              {/* National Fests Grid (Dramatics Club Contingent) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-amber-400">
                    <Trophy className="w-4 h-4" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider">
                      NIT Trichy · Festember
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white">
                    Dramatics Club Contingent Lead &amp; Performer
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Led and managed the Dramatics Club contingent to NIT Trichy and performed on stage, competing against top college teams across India and winning premier trophies.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/30 text-slate-300">
                      Dramatics Contingent
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/30 text-slate-300">
                      Performed &amp; Won
                    </span>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-blue-400">
                    <Trophy className="w-4 h-4" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider">
                      IIT Madras · Saarang
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white">
                    Dramatics Club Contingent Lead &amp; Performer
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Led and managed the Dramatics Club contingent at IIT Madras Saarang while performing across competitive stage and cultural tracks.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/30 text-slate-300">
                      IIT Madras Saarang
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/30 text-slate-300">
                      Led, Managed &amp; Performed
                    </span>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Trophy className="w-4 h-4" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider">
                      IIM Bangalore · Unmaad
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white">
                    Dramatics Club Contingent Lead &amp; Performer
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Led and managed the Dramatics Club contingent to IIM Bangalore Unmaad and performed in the competitions, earning national-stage accolades.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/30 text-slate-300">
                      IIM Bangalore Unmaad
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/30 text-slate-300">
                      Dramatics &amp; Stage
                    </span>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-purple-400">
                    <Trophy className="w-4 h-4" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider">
                      IIT Bombay · Mood Indigo
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white">
                    Dramatics Club Contingent Lead &amp; Performer
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Led and managed the Dramatics Club contingent at Asia&apos;s largest collegiate festival and performed across dramatics, acting, and modelling events.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/30 text-slate-300">
                      IIT Bombay Mood Indigo
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/30 text-slate-300">
                      Acting &amp; Modelling
                    </span>
                  </div>
                </div>
              </div>

              {/* Hackathons & Honors */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="font-mono text-[10px] text-amber-400 uppercase font-bold">
                    Smart India Hackathon 2025
                  </div>
                  <h4 className="text-sm font-bold text-white">Team Leader · Top 100 of 300 at VIT</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Led a 6-member team building an AI, cloud-native hazard-reporting platform.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="font-mono text-[10px] text-blue-400 uppercase font-bold">
                    JETRO Global Hackathon, Japan
                  </div>
                  <h4 className="text-sm font-bold text-white">Top 180 of 3,000 Global</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Built an AI crop-demand estimation solution for Japan at national scale.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="font-mono text-[10px] text-emerald-400 uppercase font-bold">
                    Caterpillar Hackathon
                  </div>
                  <h4 className="text-sm font-bold text-white">Top 30 of 400 Teams</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Built an offline voice app with ML hazard detection for on-site workers.
                  </p>
                </div>
              </div>

              {/* Additional Honors */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-amber-400">
                    <Award className="w-4 h-4" />
                    <span className="font-mono text-xs font-bold uppercase">VIT Top Coder &amp; IEEE CS</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">Top 200 of 6,000 · Senior Core Member</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Ranked among Top 200 programmers out of 6,000 students at VIT; mentored juniors in the AI department as Senior Core Member, IEEE CS.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-purple-400">
                    <Award className="w-4 h-4" />
                    <span className="font-mono text-xs font-bold uppercase">Public Speaking &amp; Outreach</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">Ambassador of Hope (Govt. of Punjab) · Art of Living</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Top 100 of 3,000 for COVID-19 awareness public speaking; conducted Art of Living outreach events reaching 1,200 attendees.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PM WORK & PRDs */}
          {activeTab === 'cases' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                  Product Management Work, Perplexity PRD &amp; Strategic Decisions
                </h3>
                <p className="text-xs md:text-sm text-slate-300 mt-1">
                  Interactive 3D product decision cards, Perplexity AI Search UX teardown, and user-validated trade-offs.
                </p>
              </div>

              {/* 3D Interactive Decision Flip Cards */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <RotateCw className="w-4 h-4 text-amber-400" />
                    <span className="font-mono text-xs font-bold text-amber-300 uppercase tracking-wider">
                      PM DECISIONS IN ACTION // CLICK ANY CARD TO FLIP
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    Problem &amp; Decision ↺ Trade-Off &amp; Impact
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      id: 'perplexity',
                      tag: 'SEARCH UX PRD',
                      title: 'Perplexity AI — Evidence-First Answers',
                      frontProblem: '20-user study across 4 query types showed users could not separate verified claims from outdated citations.',
                      frontDecision: 'Designed claim-level source mapping with explicit labels (supported, conflicting, unverified).',
                      backTradeoff: 'Added a verification layer over raw speed; authored PRD, user stories & MVP scope in ChatPRD, Notion AI & Confluence.',
                      backImpact: 'Metrics: Claim-support precision, unsupported-claim rate & time-to-verified-answer.'
                    },
                    {
                      id: 'kgh',
                      tag: 'MONETIZATION FRICTION',
                      title: 'KGH Platform — Rs 500 Credited Fee',
                      frontProblem: '40% of CEO consultation bookings ended in no-purchase visits, wasting high-value advisory time.',
                      frontDecision: 'Introduced a Rs 500 booking fee credited 100% toward the Rs 5,000+ product price if the customer buys.',
                      backTradeoff: 'Added intentional checkout friction to filter low-intent visitors while staying cost-neutral for real buyers.',
                      backImpact: 'Outcome: Cut no-purchase consultations from 40% to 10%; shipped full platform in 2 months (500+ users).'
                    },
                    {
                      id: 'finassist',
                      tag: 'AI TRUST vs LATENCY',
                      title: 'FinAssist — Confidence-Gated RAG',
                      frontProblem: 'Standard ~5 ms vector search returns nearest neighbors even when context is weak, risking costly card errors.',
                      frontDecision: 'Added Monte Carlo dropout confidence filtering and strict refusal when supporting context is absent.',
                      backTradeoff: 'Traded ~195 ms latency for financial reliability; built offline evaluation benchmark to measure faithfulness.',
                      backImpact: 'Outcome: Precision@4 95%, faithfulness 90%, answer correctness ~82%, MRR 1.0.'
                    },
                    {
                      id: 'stageconnect',
                      tag: 'MARKETPLACE PIVOT',
                      title: 'StageConnect — Live-Performance Focus',
                      frontProblem: '10+ benchmarked talent platforms offered bloated directories that buried brands in unverified spam.',
                      frontDecision: 'Pivoted after ~325 conversations to verified live-performance gigs with MoSCoW-prioritized contract bookings.',
                      backTradeoff: 'Chose niche trust and role matching over broad vanity supply; validated UI hierarchy via comparative tests.',
                      backImpact: 'Outcome: Reached 700–800 prospects, ~500 waitlist sign-ups, and 25–30 committed brands.'
                    }
                  ].map((card) => {
                    const isFlipped = !!flippedCards[card.id];
                    return (
                      <div
                        key={card.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isFlipped}
                        onClick={() => toggleFlip(card.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleFlip(card.id);
                          }
                        }}
                        className="cursor-pointer h-[250px] sm:h-[230px] select-none focus:outline-none focus:ring-2 focus:ring-amber-400 rounded-xl"
                        style={{ perspective: '1000px' }}
                      >
                        <motion.div
                          initial={false}
                          animate={{ rotateY: isFlipped ? 180 : 0 }}
                          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                          className="relative w-full h-full"
                          style={{ transformStyle: 'preserve-3d' }}
                        >
                          {/* FRONT FACE */}
                          <div
                            className="absolute inset-0 rounded-xl border border-white/15 bg-white/5 hover:border-amber-400/50 p-4 sm:p-5 flex flex-col justify-between transition-colors overflow-y-auto"
                            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/15 border border-amber-400/30 text-amber-300 uppercase font-bold">
                                {card.tag}
                              </span>
                              <span className="text-[10px] font-mono text-slate-300 flex items-center gap-1">
                                <RotateCw className="w-3 h-3 text-amber-400" />
                                Flip for Impact
                              </span>
                            </div>

                            <div className="space-y-1.5">
                              <h4 className="font-bold text-white text-sm">{card.title}</h4>
                              <p className="text-xs text-slate-300 leading-relaxed">
                                <strong className="text-rose-300">Problem:</strong> {card.frontProblem}
                              </p>
                              <p className="text-xs text-slate-200 leading-relaxed">
                                <strong className="text-blue-300">Action:</strong> {card.frontDecision}
                              </p>
                            </div>

                            <div className="text-[10px] font-mono text-blue-300/90 flex items-center justify-between border-t border-white/10 pt-2">
                              <span>SIDE A // DECISION</span>
                              <span>Click to flip →</span>
                            </div>
                          </div>

                          {/* BACK FACE */}
                          <div
                            className="absolute inset-0 rounded-xl border border-emerald-400/40 bg-[#0d2247] p-4 sm:p-5 flex flex-col justify-between shadow-xl overflow-y-auto"
                            style={{
                              backfaceVisibility: 'hidden',
                              WebkitBackfaceVisibility: 'hidden',
                              transform: 'rotateY(180deg)'
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 uppercase font-bold">
                                TRADE-OFF &amp; OUTCOME
                              </span>
                              <span className="text-[10px] font-mono text-slate-300 flex items-center gap-1">
                                <RotateCw className="w-3 h-3 text-emerald-400" />
                                Flip back
                              </span>
                            </div>

                            <div className="space-y-1.5">
                              <h4 className="font-bold text-white text-sm">{card.title}</h4>
                              <p className="text-xs text-slate-200 leading-relaxed">
                                <strong className="text-amber-300">Trade-off:</strong> {card.backTradeoff}
                              </p>
                              <p className="text-xs text-emerald-200 leading-relaxed font-medium">
                                {card.backImpact}
                              </p>
                            </div>

                            <div className="text-[10px] font-mono text-emerald-300/90 flex items-center justify-between border-t border-white/10 pt-2">
                              <span>SIDE B // RESULT</span>
                              <span>↺ Return</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Perplexity AI Product Teardown Preview */}
              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-blue-400 uppercase">
                    Product Teardown &amp; PRD
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/15 border border-blue-400/30 text-blue-200">
                    ChatPRD · Notion AI · Confluence
                  </span>
                </div>
                <h4 className="text-lg font-bold text-white">
                  Perplexity AI Product Teardown: Search UX and Evidence Verification
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Conducted a 20-user search study across 4 query types (factual, technical, comparative, time-sensitive), identifying gaps in source freshness, outdated citations, and users&apos; ability to distinguish verified from unsupported claims. Proposed an Evidence-First Answers feature with claim-level source mapping and verification labels (supported, conflicting, unverified), and authored the PRD, user stories, and MVP scope defining claim-support precision, unsupported-claim rate, and time-to-verified-answer as success metrics.
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
                  <span>Author: Ojasvi Kathuria (Independent)</span>
                  <span>•</span>
                  <span>20-User Search Study · 4 Query Types</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: METRICS LEDGER (SEPARATED BY PROJECT!) */}
          {activeTab === 'observe' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                  Portfolio Metrics Ledger · Separated by Product
                </h3>
                <p className="text-xs md:text-sm text-slate-300 mt-1">
                  Every numerical claim across all products is organized by project, tagged with empirical evidence tiers.
                </p>
              </div>

              <div className="space-y-4">
                {PROJECTS_DATA.map((project) => (
                  <div
                    key={project.id}
                    className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-bold text-white">
                          {project.title}
                        </h4>
                        {project.status.startsWith('[TODO') ? (
                          <TodoBadge label={project.status} />
                        ) : (
                          <span
                            className={`font-mono text-[10px] px-2 py-0.5 rounded border ${project.statusColor}`}
                          >
                            {project.status}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => {
                          setActiveTab('work');
                          setSelectedProjectId(project.id);
                        }}
                        className="text-xs font-mono text-blue-300 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        <span>Open Project</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      {project.whatHappened.evidenceChips.map((metric, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-lg bg-black/30 border border-white/5 flex items-center justify-between"
                        >
                          <div>
                            <div className="text-xs font-bold text-white">
                              {metric.label}
                            </div>
                            <div className="text-[11px] font-mono text-slate-400">
                              Verification: {metric.method || 'Empirical measurement'}
                            </div>
                          </div>
                          <EvidenceChip type={metric.type} method={metric.method} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Academic & Certifications Block */}
                <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3">
                  <h4 className="text-base font-bold text-white">
                    Academic &amp; Professional Credentials
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-black/30 border border-white/5 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-white">B.Tech (CS &amp; Business Systems) · May 2027</div>
                        <div className="text-[11px] font-mono text-slate-400">
                          VIT Vellore · CGPA 8.88 / 10
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/15 border border-blue-400/30 text-blue-300">
                        Transcript
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-black/30 border border-white/5 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-white">AWS Certified AI Practitioner (AIF-C01)</div>
                        <div className="text-[11px] font-mono text-slate-400">
                          Amazon Web Services credential
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                        Certified
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-black/30 border border-white/5 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-white">Deep Learning (A-Z)™</div>
                        <div className="text-[11px] font-mono text-slate-400">
                          Udemy certification in neural architectures &amp; CNNs
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                        Certified
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-black/30 border border-white/5 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-white">Power BI (TechTip&apos;24)</div>
                        <div className="text-[11px] font-mono text-slate-400">
                          Business intelligence, DAX &amp; executive dashboarding
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                        Certified
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: ABOUT OJASVI & CERTIFICATIONS */}
          {activeTab === 'about' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                  About Ojasvi Kathuria
                </h3>
                <p className="text-xs md:text-sm text-slate-300 mt-1">
                  AI/ML &amp; Software Engineer · Aspiring Product Manager. Turning real user friction into shipped systems, ML models, and data-backed PRDs.
                </p>
              </div>

              {/* Certifications Block (Including Deep Learning and PowerBI) */}
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  CERTIFICATIONS & TECHNICAL CREDENTIALS
                </span>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                    <span className="font-mono text-[10px] text-emerald-400 uppercase font-bold">
                      Amazon Web Services
                    </span>
                    <h4 className="text-sm font-bold text-white">
                      AWS Certified AI Practitioner
                    </h4>
                    <p className="text-xs text-slate-300">
                      Grounded in generative models, foundation model fine-tuning, and scalable inference architecture.
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                    <span className="font-mono text-[10px] text-blue-400 uppercase font-bold">
                      Udemy Certification
                    </span>
                    <h4 className="text-sm font-bold text-white">
                      Deep Learning (A-Z)™
                    </h4>
                    <p className="text-xs text-slate-300">
                      Mastery of Artificial Neural Networks (ANN), Convolutional Neural Networks (CNN), and RNNs with PyTorch.
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                    <span className="font-mono text-[10px] text-amber-400 uppercase font-bold">
                      Microsoft BI
                    </span>
                    <h4 className="text-sm font-bold text-white">
                      PowerBI Certification
                    </h4>
                    <p className="text-xs text-slate-300">
                      Enterprise business intelligence modeling, DAX queries, and executive product metric dashboards.
                    </p>
                  </div>
                </div>
              </div>

              {/* Education & Bio */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <span className="font-mono text-xs font-bold text-blue-400 uppercase">
                    Education & Degrees
                  </span>
                  <h4 className="text-sm font-bold text-white">
                    VIT Vellore (2023 - 2027)
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    B.Tech in Computer Science and Business Systems. Built to bridge engineering feasibility, AI implementation, and business viability.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <span className="font-mono text-xs font-bold text-amber-400 uppercase">
                    Product Philosophy
                  </span>
                  <h4 className="text-sm font-bold text-white">
                    Discover · Decide · Ship · Measure
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    My favorite part of product work is where a vague, messy customer problem turns into a definitive engineering decision.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: SAY HELLO & CONTACT */}
          {activeTab === 'contact' && (
            <div className="space-y-6 max-w-2xl mx-auto py-4">
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Hi, I&apos;m Ojasvi · Let&apos;s Connect
                </h3>
                <p className="text-xs text-slate-300">
                  AI/ML &amp; Full-Stack Software Builder · Aspiring Product Manager (VIT Vellore &apos;27). Generate my contact credentials below to reach out or download my resume.
                </p>
              </div>

              {/* Generate Credentials Protocol */}
              <div className="p-5 rounded-xl bg-black/40 border border-white/15 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                      Recruiter &amp; Contact Credentials
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-blue-300">
                    {apiKeyGenerated ? 'UNLOCKED' : 'CLICK TO UNLOCK'}
                  </span>
                </div>

                {!apiKeyGenerated ? (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-slate-300">
                      Click Generate API Key to reveal Ojasvi&apos;s direct email, phone, LinkedIn, GitHub, and resume PDF.
                    </p>
                    <button
                      onClick={handleGenerateKey}
                      disabled={isGeneratingKey}
                      className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all border border-blue-400/40 shadow-md cursor-pointer flex-shrink-0 flex items-center gap-2"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>{isGeneratingKey ? 'Generating...' : 'Generate API Key'}</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 pt-1 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between text-xs text-emerald-400 font-mono">
                      <span>CREDENTIALS UNLOCKED // DIRECT CHANNELS</span>
                      <button
                        onClick={handleCopyCredentials}
                        className="flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer px-2 py-1 rounded bg-white/10 border border-white/15"
                      >
                        {copiedKey ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedKey ? 'Copied All' : 'Copy All'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <a
                        href="mailto:ojasvikathuria2005@gmail.com"
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-400/50 flex items-center gap-3 transition-colors text-white group"
                      >
                        <Mail className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono text-slate-400 uppercase">Email</div>
                          <div className="text-xs font-bold truncate">ojasvikathuria2005@gmail.com</div>
                        </div>
                      </a>

                      <a
                        href="tel:+919779918777"
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-400/50 flex items-center gap-3 transition-colors text-white group"
                      >
                        <div className="w-4 h-4 text-emerald-400 font-bold text-xs flex items-center justify-center">☎</div>
                        <div>
                          <div className="text-[10px] font-mono text-slate-400 uppercase">Phone &amp; WhatsApp</div>
                          <div className="text-xs font-bold truncate">+91 9779918777</div>
                        </div>
                      </a>

                      <a
                        href="https://linkedin.com/in/ojasvi-kathuria-2a8932299"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-400/50 flex items-center gap-3 transition-colors text-white group"
                      >
                        <Linkedin className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono text-slate-400 uppercase">LinkedIn</div>
                          <div className="text-xs font-bold truncate">in/ojasvi-kathuria-2a8932299</div>
                        </div>
                      </a>

                      <a
                        href="https://github.com/Ojasvi777"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-400/50 flex items-center gap-3 transition-colors text-white group"
                      >
                        <Github className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono text-slate-400 uppercase">GitHub</div>
                          <div className="text-xs font-bold truncate">github.com/Ojasvi777</div>
                        </div>
                      </a>
                    </div>

                    <a
                      href="/assets/Ojasvi_Resume_Google_APM_VITVellore.pdf"
                      download="Ojasvi_Resume_Google_APM_VITVellore.pdf"
                      className="w-full p-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 border border-blue-400/40 flex items-center justify-between text-white transition-all shadow-lg group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-white" />
                        <div>
                          <div className="text-xs font-bold">Download Official Resume (PDF)</div>
                          <div className="text-[10px] font-mono text-blue-100">
                            ATS-Compliant · VIT Vellore · ojasvikathuria.in
                          </div>
                        </div>
                      </div>
                      <div className="px-3 py-1 rounded-md bg-white/20 text-xs font-mono font-bold uppercase tracking-wider group-hover:bg-white group-hover:text-blue-700 transition-all">
                        Download PDF ↓
                      </div>
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ================= MODAL FOOTER ================= */}
        <div className="px-6 py-3 bg-[#071533] border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>DEPOT LAYER EXTENSION // NO PAGE REDIRECT REQUIRED</span>
          <span>Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-white">Esc</kbd> to return to yard</span>
        </div>
      </motion.div>
    </div>
  );
}
