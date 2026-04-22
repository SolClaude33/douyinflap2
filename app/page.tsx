'use client';

import { Button } from '@/components/ui/button';
import { ConnectWalletButton } from '@/components/connect-wallet-button';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useLanguage } from '@/lib/i18n';
import { useTokenHolder } from '@/lib/use-token-holder';
import { useConnect } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { REWARD_PER_VIDEO, VAULT_BASE_BNB, TOKEN_ADDRESS } from '@/lib/token-config';
import { DOUYIN_FEED } from '@/lib/douyin-feed';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

function VaultCounter() {
  const [amount, setAmount] = useState(VAULT_BASE_BNB);

  useEffect(() => {
    const interval = setInterval(() => {
      setAmount((prev) => parseFloat((prev + 0.001).toFixed(3)));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="tabular-nums font-mono">
      {amount.toFixed(3)}
    </span>
  );
}

function EligibilityPanel() {
  const { t } = useLanguage();
  const { isConnected, isHolder, isLoading } = useTokenHolder();
  const { connect } = useConnect();

  const steps = [
    {
      num: 1,
      title: t('step1Title'),
      desc: t('step1Desc'),
      done: isConnected,
    },
    {
      num: 2,
      title: t('step2Title'),
      desc: t('step2Desc'),
      done: isHolder,
      loading: isConnected && isLoading,
    },
    {
      num: 3,
      title: t('step3Title'),
      desc: t('step3Desc'),
      done: false,
    },
  ];

  return (
    <section className="max-w-4xl mx-auto px-6 py-20 relative z-10">
      <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">{t('eligibilityTitle')}</h2>
          <p className="text-muted-foreground">{t('eligibilityDesc')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-[calc(100%+0px)] w-full h-0.5 bg-border z-0" />
              )}
              <div
                className={`relative z-10 flex flex-col items-center text-center p-6 rounded-xl border transition-colors ${
                  step.done
                    ? 'border-emerald-500/50 bg-emerald-500/5'
                    : 'border-border bg-muted/20'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 text-lg font-bold ${
                    step.done
                      ? 'bg-emerald-500 text-white'
                      : 'bg-muted border-2 border-border text-muted-foreground'
                  }`}
                >
                  {step.loading ? (
                    <span className="w-4 h-4 border-2 border-muted-foreground border-t-transparent rounded-full animate-spin" />
                  ) : step.done ? (
                    '✓'
                  ) : (
                    step.num
                  )}
                </div>
                <h3 className="font-semibold mb-1">{step.title}</h3>
                <p className="text-xs text-muted-foreground">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {isConnected && isHolder ? (
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/30 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 font-semibold">{t('eligibleBanner')}</span>
            </div>
            <br />
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-10" asChild>
              <Link href="/watch">{t('goToWatch')}</Link>
            </Button>
          </div>
        ) : isConnected && !isHolder && !isLoading ? (
          <div className="text-center space-y-4">
            <p className="text-amber-400 font-medium">{t('notHolder')}</p>
            <Button
              variant="outline"
              className="border-amber-500/50 text-amber-400 hover:bg-amber-500/10"
            >
              {t('buyToken')}
            </Button>
          </div>
        ) : isConnected && isLoading ? (
          <div className="text-center text-muted-foreground">{t('checkingBalance')}</div>
        ) : (
          <div className="text-center">
            <p className="text-muted-foreground mb-4">{t('notConnected')}</p>
            <ConnectWalletButton />
          </div>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="bg-background text-foreground min-h-screen font-sans relative overflow-hidden">
      {/* Floating Background Logo */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse-glow scale-150" />
          <Image
            src="/douyinclaimlogo.png"
            alt=""
            width={500}
            height={500}
            className="w-[400px] h-[400px] md:w-[500px] md:h-[500px] opacity-[0.05] animate-float"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/douyinclaimlogo.png"
            alt={t('brandName')}
            width={40}
            height={40}
            className="w-10 h-10"
          />
          <span className="text-xl font-bold">{t('brandName')}</span>
        </Link>
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="hidden md:inline-flex" asChild>
            <Link href="/how-it-works">{t('howItWorks')}</Link>
          </Button>
          <Button variant="ghost" className="hidden md:inline-flex" asChild>
            <Link href="/watch">{t('watchDouyins')}</Link>
          </Button>
          <LanguageSwitcher />
          <ConnectWalletButton />
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-12 md:pt-28 md:pb-16 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">{t('nowOnFlap')}</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
            {t('heroTitle1')}
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent block md:inline">
              {' '}{t('heroTitle2')}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            {t('heroDescription')}
          </p>
        </div>

        {/* Vault Stats Card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative rounded-2xl border border-primary/30 bg-card/60 backdrop-blur-xl p-8 md:p-10 shadow-2xl">
            {/* Glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />

            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {/* Vault Pool */}
              <div className="col-span-2 md:col-span-2">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {t('liveCounter')}
                </p>
                <p className="text-4xl md:text-5xl font-bold text-foreground">
                  <VaultCounter />
                  <span className="text-2xl text-muted-foreground ml-1">BNB</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">{t('vaultPool')}</p>
              </div>

              {/* Reward Rate */}
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{t('rewardRate')}</p>
                <p className="text-2xl font-bold text-amber-400 tabular-nums">
                  {REWARD_PER_VIDEO}
                </p>
                <p className="text-xs text-muted-foreground mt-1">BNB / Douyin</p>
              </div>

              {/* Videos */}
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{t('availableVideos')}</p>
                <p className="text-2xl font-bold tabular-nums">{DOUYIN_FEED.length}</p>
                <p className="text-xs text-muted-foreground mt-1">Douyins</p>
              </div>
            </div>

            {/* Chain badges */}
            <div className="flex items-center gap-3 mb-8">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
                BNB Chain
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold">
                Flap Network
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/30 text-secondary text-xs font-semibold">
                抖音 Douyin
              </span>
            </div>

            <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-base py-6" asChild>
              <Link href="/watch">{t('startWatching')}</Link>
            </Button>

            {/* Contract Address */}
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="text-xs text-muted-foreground font-mono">
                CA: {TOKEN_ADDRESS}
              </span>
              <button
                onClick={() => navigator.clipboard.writeText(TOKEN_ADDRESS)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                title="Copy CA"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Panel */}
      <EligibilityPanel />

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('howItWorksTitle')}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t('howItWorksDescription')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              color: 'primary',
              title: t('hiw1Title'),
              desc: t('hiw1Desc'),
              badge: '10,000 TOKEN min.',
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              color: 'accent',
              title: t('hiw2Title'),
              desc: t('hiw2Desc'),
              badge: '60s per video',
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              ),
              color: 'secondary',
              title: t('hiw3Title'),
              desc: t('hiw3Desc'),
              badge: '0.001 BNB / Douyin',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-card border border-border rounded-xl p-6 flex flex-col gap-4 hover:border-primary/30 transition-colors"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${item.color}/10 text-${item.color}`}
              >
                {item.icon}
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
              <span className="mt-auto self-start px-3 py-1 rounded-full bg-muted text-xs font-mono text-muted-foreground">
                {item.badge}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <Image
                src="/douyinclaimlogo.png"
                alt={t('brandName')}
                width={28}
                height={28}
                className="w-7 h-7"
              />
              <span className="font-semibold">{t('brandName')}</span>
              <span className="text-xs text-muted-foreground hidden md:block">· {t('poweredBy')}</span>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex gap-3">
                <a
                  href="https://web.telegram.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                  aria-label="Telegram"
                >
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.481-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.14.121.098.155.23.171.324.016.093.036.306.02.472z" />
                  </svg>
                </a>
                <a
                  href="https://x.com/home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                  aria-label="X"
                >
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
              <div className="h-5 w-px bg-border" />
              <div className="flex gap-4 text-sm text-muted-foreground">
                <a href="#" className="hover:text-foreground transition-colors">{t('terms')}</a>
                <a href="#" className="hover:text-foreground transition-colors">{t('privacy')}</a>
                <a href="#" className="hover:text-foreground transition-colors">{t('support')}</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
