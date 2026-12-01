'use client';

import React, { useState } from 'react';
import { KeyRound, Mail, Linkedin, Github, FileText, Check, Copy, Phone, Globe } from 'lucide-react';

export default function ContactPage() {
  const [apiKeyGenerated, setApiKeyGenerated] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedCreds, setCopiedCreds] = useState(false);

  const handleGenerateKey = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setApiKeyGenerated(true);
    }, 450);
  };

  const handleCopyAll = () => {
    const creds = [
      'Ojasvi Kathuria',
      'Email: ojasvikathuria2005@gmail.com',
      'Phone: +91 9779918777',
      'LinkedIn: https://linkedin.com/in/ojasvi-kathuria-2a8932299',
      'GitHub: https://github.com/Ojasvi777',
      'Website: https://ojasvikathuria.in'
    ].join('\n');
    navigator.clipboard.writeText(creds);
    setCopiedCreds(true);
    setTimeout(() => setCopiedCreds(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-3xl pb-12">
      <div className="border-b border-[#3c4043] pb-5 space-y-2">
        <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
          <KeyRound className="w-3.5 h-3.5 text-blue-400" />
          <span>CONTACT &amp; DIRECT CREDENTIALS</span>
        </div>
        <h1 className="text-2xl font-semibold text-white tracking-tight">
          Get in Touch
        </h1>
        <p className="text-xs text-[#9aa0a6] max-w-xl leading-relaxed">
          AI/ML &amp; Software Builder · Aspiring Product Manager (VIT Vellore &apos;27). Generate access below to reveal direct contact channels and resume PDF.
        </p>
      </div>

      {/* Credential Reveal Container */}
      <div className="bg-[#1e1f20] border border-[#3c4043] rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#282a2c]">
          <div>
            <h2 className="text-sm font-semibold text-white">Direct Credentials Access</h2>
            <p className="text-xs text-[#9aa0a6]">Click Generate API Key to unlock Ojasvi&apos;s email, phone, LinkedIn, GitHub, and resume.</p>
          </div>

          <button
            onClick={handleGenerateKey}
            disabled={isGenerating || apiKeyGenerated}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:bg-[#282a2c] disabled:text-[#80868b] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5 text-white" />
            <span className="text-white font-semibold">
              {apiKeyGenerated ? 'Credentials Unlocked' : isGenerating ? 'Unlocking...' : 'Generate API Key'}
            </span>
          </button>
        </div>

        {apiKeyGenerated && (
          <div className="space-y-4 pt-1 animate-in fade-in duration-200">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-emerald-400 font-bold">● CREDENTIALS UNLOCKED</span>
              <button
                onClick={handleCopyAll}
                className="text-zinc-300 hover:text-white flex items-center gap-1 text-[11px] px-2.5 py-1 rounded bg-[#282a2c] border border-zinc-700 cursor-pointer"
              >
                {copiedCreds ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedCreds ? 'Copied All' : 'Copy All'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <a
                href="mailto:ojasvikathuria2005@gmail.com"
                className="bg-[#18191b] p-4 rounded-xl border border-[#3c4043] hover:border-blue-500/50 transition-colors space-y-1 block group"
              >
                <div className="flex items-center space-x-2 text-zinc-300 font-medium">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <span className="group-hover:text-blue-400 transition-colors">Email</span>
                </div>
                <div className="text-white font-mono text-xs font-semibold truncate">
                  ojasvikathuria2005@gmail.com
                </div>
              </a>

              <a
                href="tel:+919779918777"
                className="bg-[#18191b] p-4 rounded-xl border border-[#3c4043] hover:border-emerald-500/50 transition-colors space-y-1 block group"
              >
                <div className="flex items-center space-x-2 text-zinc-300 font-medium">
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span className="group-hover:text-emerald-400 transition-colors">Phone</span>
                </div>
                <div className="text-white font-mono text-xs font-semibold">
                  +91 9779918777
                </div>
              </a>

              <a
                href="https://linkedin.com/in/ojasvi-kathuria-2a8932299"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#18191b] p-4 rounded-xl border border-[#3c4043] hover:border-blue-400/50 transition-colors space-y-1 block group"
              >
                <div className="flex items-center space-x-2 text-zinc-300 font-medium">
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  <span className="group-hover:text-blue-400 transition-colors">LinkedIn</span>
                </div>
                <div className="text-[#9aa0a6] truncate font-mono text-[11px]">
                  linkedin.com/in/ojasvi-kathuria-2a8932299
                </div>
              </a>

              <a
                href="https://github.com/Ojasvi777"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#18191b] p-4 rounded-xl border border-[#3c4043] hover:border-blue-400/50 transition-colors space-y-1 block group"
              >
                <div className="flex items-center space-x-2 text-zinc-300 font-medium">
                  <Github className="w-4 h-4 text-zinc-300" />
                  <span className="group-hover:text-white transition-colors">GitHub</span>
                </div>
                <div className="text-[#9aa0a6] truncate font-mono text-[11px]">
                  github.com/Ojasvi777
                </div>
              </a>

              <a
                href="https://ojasvikathuria.in"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#18191b] p-4 rounded-xl border border-[#3c4043] hover:border-blue-400/50 transition-colors flex items-center justify-between sm:col-span-2 group"
              >
                <div className="flex items-center space-x-2 text-zinc-300 font-medium">
                  <Globe className="w-4 h-4 text-blue-400" />
                  <span className="group-hover:text-blue-400 transition-colors">Website</span>
                </div>
                <span className="text-[#9aa0a6] font-mono text-[11px]">ojasvikathuria.in</span>
              </a>

              <a
                href="/assets/Ojasvi_Resume_Google_APM_VITVellore.pdf"
                download="Ojasvi_Resume_Google_APM_VITVellore.pdf"
                className="bg-blue-600/20 hover:bg-blue-600/30 p-4 rounded-xl border border-blue-500/40 transition-colors flex items-center justify-between sm:col-span-2 group"
              >
                <div className="flex items-center space-x-2.5">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <div>
                    <div className="text-white font-semibold text-xs">Download Resume (PDF)</div>
                    <div className="text-[10px] text-blue-300 font-mono">ATS-compliant · Single-page professional resume</div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-md bg-blue-600 group-hover:bg-blue-500 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors">
                  Download PDF ↓
                </span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
