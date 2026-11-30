'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ProjectItem } from '@/lib/content';
import EvidenceChip from '@/components/EvidenceChip';
import TodoBadge from '@/components/TodoBadge';
import { ArrowUpRight, Filter } from 'lucide-react';

interface WorkTableClientProps {
  projects: ProjectItem[];
  basePath?: string;
}

const STAGE_FILTERS = ['ALL', 'Shipped / Live', 'Pre-launch / Demo', 'Concept'] as const;

export default function WorkTableClient({
  projects,
  basePath = '/work'
}: WorkTableClientProps) {
  const [stageFilter, setStageFilter] = useState<(typeof STAGE_FILTERS)[number]>('ALL');
  const router = useRouter();

  const filteredProjects = useMemo(() => {
    if (stageFilter === 'ALL') return projects;
    if (stageFilter === 'Shipped / Live') {
      return projects.filter((p) =>
        ['Live', 'Shipped to Client', 'Shipped to the startup', 'Complete'].includes(p.stage)
      );
    }
    if (stageFilter === 'Pre-launch / Demo') {
      return projects.filter((p) => p.stage.includes('Pre-launch') || p.stage === 'Demo');
    }
    return projects.filter((p) => p.stage.includes('Concept'));
  }, [projects, stageFilter]);

  return (
    <div className="bg-[#1e1f20] border border-[#3c4043] rounded-2xl overflow-hidden shadow-lg">
      {/* Table Top Controls */}
      <div className="px-5 py-3.5 border-b border-[#3c4043] flex flex-wrap items-center justify-between gap-3 bg-[#18191b]">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-zinc-200">
            All Shipped Work ({filteredProjects.length})
          </span>
          <span className="text-[11px] text-[#80868b] hidden sm:inline">
            • Click any row to inspect decisions and trade-offs
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
          <Filter className="w-3 h-3 text-zinc-400 mr-1" />
          {STAGE_FILTERS.map((filter) => {
            const active = stageFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setStageFilter(filter)}
                className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white border-blue-400/50'
                    : 'bg-[#131314] text-zinc-400 border-[#3c4043] hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-[#3c4043] bg-[#1e1f20] text-[10px] font-mono uppercase tracking-wider text-[#9aa0a6]">
              <th className="py-3 px-5">Project</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Stage</th>
              <th className="py-3 px-4">Impact</th>
              <th className="py-3 px-4">Evidence</th>
              <th className="py-3 px-5 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#282a2c]">
            {filteredProjects.map((proj) => {
              const detailHref = `${basePath}/${proj.slug}`;
              return (
                <tr
                  key={proj.slug}
                  onClick={() => router.push(detailHref)}
                  className="hover:bg-[#282a2c]/70 transition-colors group cursor-pointer"
                >
                  <td className="py-4 px-5 font-medium text-white max-w-[260px]">
                    <Link
                      href={detailHref}
                      onClick={(e) => e.stopPropagation()}
                      className="block"
                    >
                      <div className="flex items-center space-x-1.5 font-bold text-white group-hover:text-blue-400 transition-colors">
                        <span>{proj.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="text-[11px] text-[#9aa0a6] truncate mt-0.5 font-normal">
                        {proj.oneLiner}
                      </div>
                    </Link>
                  </td>

                  <td className="py-4 px-4 text-zinc-300 whitespace-nowrap">
                    {proj.role}
                  </td>

                  <td className="py-4 px-4 whitespace-nowrap font-mono text-[11px]">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#131314] text-zinc-300 border border-[#3c4043]">
                      {proj.stage}
                    </span>
                  </td>

                  <td className="py-4 px-4 text-zinc-200 font-medium">
                    {proj.impact}
                  </td>

                  <td className="py-4 px-4 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                    <EvidenceChip type={proj.evidence} method={proj.evidenceMethod} />
                  </td>

                  <td className="py-4 px-5 text-right whitespace-nowrap font-mono">
                    {proj.status.startsWith('[TODO') ? (
                      <TodoBadge label={proj.status} />
                    ) : (
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          proj.status === 'Live'
                            ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800'
                            : proj.status.includes('waitlist')
                            ? 'bg-blue-950/60 text-blue-400 border border-blue-800'
                            : proj.status === 'Shipped to the startup'
                            ? 'bg-purple-950/60 text-purple-400 border border-purple-800'
                            : proj.status.includes('Concept') || proj.status.includes('PRD')
                            ? 'bg-rose-950/60 text-rose-400 border border-rose-800'
                            : proj.status === 'Demo'
                            ? 'bg-cyan-950/60 text-cyan-400 border border-cyan-800'
                            : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                        }`}
                      >
                        {proj.status}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="px-5 py-3 border-t border-[#3c4043] bg-[#18191b] flex items-center justify-between text-[11px] text-[#80868b] font-mono">
        <span>{filteredProjects.length} systems shown ({projects.length} total)</span>
        <Link href="/observe" className="text-blue-400 hover:underline">
          View all metrics in Observe →
        </Link>
      </div>
    </div>
  );
}
