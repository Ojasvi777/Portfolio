import type { Metadata } from 'next';
import React from 'react';
import './globals.css';
import AppShell from '@/components/AppShell';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://ojasvikathuria.in'),
  title: 'Ojasvi Kathuria | AI Product Manager & Builder',
  description:
    "AI Product Manager and Builder · VIT '27. Shipped StageConnect, FinAssist RAG, License Verification, CropSky ML. I find the problem first, then build the AI.",
  icons: {
    icon: '/favicon.svg'
  },
  openGraph: {
    type: 'website',
    title: 'Ojasvi Kathuria | AI Product Manager & Builder',
    description:
      "AI Product Manager and Builder · VIT '27. Shipped StageConnect, FinAssist RAG, License Automation. I find the problem first, then build the AI.",
    images: ['/ojasvi.png']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ojasvi Kathuria | AI Product Manager & Builder',
    description:
      "AI Product Manager and Builder · VIT '27. Shipped StageConnect, FinAssist RAG, License Automation. I find the problem first, then build the AI.",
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
