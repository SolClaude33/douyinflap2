import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/i18n'
import { Web3Provider } from '@/lib/web3-provider'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: '抖音FLAP | DouyinFlap',
  description: '连接抖音内容与 Flap 交易手续费，让代币持有者通过观看精选视频累积 BNB 奖励。',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/favicon.ico',
      },
      {
        url: '/douyinclaimlogo.png',
        type: 'image/png',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh" className="dark">
      <body className={`font-sans antialiased bg-background text-foreground`}>
        <Web3Provider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </Web3Provider>
        <Analytics />
      </body>
    </html>
  )
}
