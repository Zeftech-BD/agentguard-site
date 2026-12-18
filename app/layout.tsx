import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono, IBM_Plex_Sans } from 'next/font/google'
import { Courier_Prime } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _courierPrime = Courier_Prime({ weight: ["400", "700"], subsets: ["latin"] });
const _ibmPlexSans = IBM_Plex_Sans({ weight: ["300", "400", "500", "600"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'AgentGuard — Local Security for Coding Agents',
  description: 'Help block risky actions, redact secrets, and control agent spend with local security checks. Watch real dashboard recordings and follow the installation guide.',
  keywords: ['AgentGuard', 'AI agent security', 'runtime firewall', 'Threat-RAG', 'GraphRAG', 'circuit breaker', 'MCP server', 'OpenCode', 'Claude Code', 'Codex CLI', 'Google Antigravity', 'OpenClaw'],
  authors: [{ name: 'AgentGuard Team' }],
  openGraph: {
    title: 'AgentGuard — Local Security for Coding Agents',
    description: 'Help block risky actions, redact secrets, and control agent spend with local security checks. See AgentGuard in action and set it up on your machine.',
    type: 'website',
    url: 'https://github.com/Sajibv1/AgentGuard',
    siteName: 'AgentGuard',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgentGuard — Local Security for Coding Agents',
    description: 'Help block risky actions, redact secrets, and control agent spend with local security checks. See AgentGuard in action and set it up on your machine.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
    shortcut: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
