import type { Metadata } from 'next';
import React from 'react';
import './globals.css';
import AppShell from '@/components/AppShell';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://ojasvikathuria.in'),
  title: 'Ojasvi Kathuria | AI/ML, Software & Aspiring Product Manager',
  description:
    "AI/ML & Software Builder · Aspiring Product Manager · VIT '27 (CGPA 8.88/10). Built StageConnect, KGH Platform, FinAssist RAG, CropSky ML & Perplexity Teardown.",
  icons: {
    icon: '/favicon.svg'
  },
  openGraph: {
    type: 'website',
    title: 'Ojasvi Kathuria | AI/ML, Software & Aspiring Product Manager',
    description:
      "AI/ML & Software Builder · Aspiring Product Manager · VIT '27. Built StageConnect, KGH Platform, FinAssist RAG & Perplexity Teardown.",
    images: ['/ojasvi.png']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ojasvi Kathuria | AI/ML, Software & Aspiring Product Manager',
    description:
      "AI/ML & Software Builder · Aspiring Product Manager · VIT '27. Built StageConnect, KGH Platform, FinAssist RAG & Perplexity Teardown.",
    images: ['/ojasvi.png']
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0a0a0c] text-[#e3e3e3] antialiased selection:bg-blue-500/20 selection:text-white font-sans min-h-screen">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
