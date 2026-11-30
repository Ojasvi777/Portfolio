import React from 'react';
import { getProjects } from '@/lib/content';
import WorkTableClient from '@/components/WorkTableClient';
import { FolderKanban } from 'lucide-react';

export default function StudioWorkPage() {
  const projects = getProjects();

  return (
    <div className="space-y-6 pb-12">
      {/* Header section */}
      <div className="border-b border-[#3c4043] pb-5 space-y-2">
        <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
          <FolderKanban className="w-3.5 h-3.5 text-blue-400" />
          <span>PROJECTS &amp; SYSTEMS</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              The Work
            </h1>
            <p className="text-xs text-[#9aa0a6] mt-1 max-w-2xl leading-relaxed">
              I turn messy user problems into shipped AI products. Explore the systems, trade-offs, and empirical outcomes across all projects.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#1e1f20] border border-[#3c4043] text-zinc-300">
              Total Systems: <span className="text-blue-400 font-bold">{projects.length}</span>
            </span>
          </div>
        </div>
      </div>

      <WorkTableClient projects={projects} basePath="/studio/work" />
    </div>
  );
}
