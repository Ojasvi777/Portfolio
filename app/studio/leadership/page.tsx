import React from 'react';
import { Users, Trophy, Globe } from 'lucide-react';

export default function StudioLeadershipPage() {
  return (
    <div className="space-y-8 max-w-4xl pb-12">
      <div className="border-b border-[#3c4043] pb-5 space-y-2">
        <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
          <Users className="w-3.5 h-3.5 text-blue-400" />
          <span>LEADERSHIP, DRAMATICS CONTINGENT &amp; HACKATHONS</span>
        </div>
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Leadership &amp; Community
        </h1>
        <p className="text-xs text-[#9aa0a6] max-w-2xl leading-relaxed">
          Led and managed Dramatics Club contingents (and performed in all of them), directed 45+ campus events, mentored AI juniors in IEEE CS, and led hackathon teams.
        </p>
      </div>

      {/* Vice Chairperson, Dramatics */}
      <div className="bg-[#1e1f20] border border-[#3c4043] rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#282a2c] pb-3">
          <div>
            <h2 className="text-base font-bold text-white">Vice Chairperson, Dramatics, VIT</h2>
            <div className="text-xs text-[#9aa0a6] font-mono">VIT Vellore · Club Leadership &amp; National Contingents</div>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950/60 text-blue-400 border border-blue-800">
            Operations &amp; Stage
          </span>
        </div>

        <ul className="space-y-2.5 text-xs text-zinc-300">
          <li className="flex items-start gap-2">
            <span className="text-blue-400 mt-0.5">●</span>
            <div>
              Led and managed the <strong>Dramatics Club contingent</strong> — and performed in all of them — at <strong>NIT Trichy (Festember)</strong>, <strong>IIT Madras (Saarang)</strong>, <strong>IIM Bangalore (Unmaad)</strong>, and <strong>IIT Bombay (Mood Indigo)</strong>, winning national accolades in acting, dramatics, and modelling.
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-400 mt-0.5">●</span>
            <div>
              Raised <strong>Rs. 60K+ in sponsorships</strong> and secured student welfare committee budgets to fund 5 Riviera events (~1,000 attendees).
            </div>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400 mt-0.5">●</span>
            <div>
              Planned <strong>45+ events and ~6 fests</strong>, managing teams, judges, and faculty approvals; led outreach at <strong>3 schools (200–300 students each)</strong>.
            </div>
          </li>
        </ul>
      </div>

      {/* Hackathons */}
      <div className="bg-[#1e1f20] border border-[#3c4043] rounded-2xl p-6 space-y-4">
        <div className="border-b border-[#282a2c] pb-3">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Competitive Hackathons &amp; Coding</span>
          </h2>
          <div className="text-xs text-[#9aa0a6]">Building practical AI applications under tight hackathon deadlines.</div>
        </div>

        <div className="space-y-3 text-xs">
          <div className="bg-[#18191b] p-4 rounded-xl border border-[#3c4043] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">Smart India Hackathon 2025 (Team Leader)</span>
              <span className="text-[10px] font-mono text-emerald-400 font-semibold">
                Top 100 of 300 at VIT
              </span>
            </div>
            <p className="text-zinc-300 leading-relaxed">
              Led a 6-member team building an AI, cloud-native hazard-reporting platform.
            </p>
          </div>

          <div className="bg-[#18191b] p-4 rounded-xl border border-[#3c4043] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">JETRO Global Hackathon, Japan</span>
              <span className="text-[10px] font-mono text-blue-400 font-semibold">
                Top 180 of 3,000 global
              </span>
            </div>
            <p className="text-zinc-300 leading-relaxed">
              Built an AI crop-demand solution for Japan at national scale to reduce agricultural waste.
            </p>
          </div>

          <div className="bg-[#18191b] p-4 rounded-xl border border-[#3c4043] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">Caterpillar Hackathon</span>
              <span className="text-[10px] font-mono text-amber-400 font-semibold">
                Top 30 of 400 teams
              </span>
            </div>
            <p className="text-zinc-300 leading-relaxed">
              Built a hands-free voice app with ML hazard detection for on-site workers.
            </p>
          </div>

          <div className="bg-[#18191b] p-4 rounded-xl border border-[#3c4043] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">VIT Top Coder</span>
              <span className="text-[10px] font-mono text-purple-400 font-semibold">
                Top 200 of 6,000 students
              </span>
            </div>
            <p className="text-zinc-300 leading-relaxed">
              Ranked among the top 200 programmers out of 6,000 students at VIT Vellore.
            </p>
          </div>
        </div>
      </div>

      {/* Community & Outreach */}
      <div className="bg-[#1e1f20] border border-[#3c4043] rounded-2xl p-6 space-y-3">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-400" />
          <span>Community, Mentoring &amp; Public Speaking</span>
        </h2>
        <ul className="space-y-2 text-xs text-zinc-300">
          <li>• <strong>Senior Core Member, IEEE CS:</strong> Mentored juniors in the AI department and collaborated on cross-functional tech projects.</li>
          <li>• <strong>Ambassador of Hope Award, Govt. of Punjab:</strong> Top 100 of 3,000 awarded for COVID-19 awareness through public speaking.</li>
          <li>• <strong>Volunteer, Art of Living:</strong> Conducted outreach events reaching 1,200 attendees to promote yoga, health, and meditation.</li>
          <li>• <strong>Google DevFest:</strong> Attended and networked with engineers across sectors.</li>
        </ul>
      </div>
    </div>
  );
}
