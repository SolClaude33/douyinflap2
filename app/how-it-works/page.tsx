'use client';

import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { LanguageSwitcher } from '@/components/language-switcher';
import { ConnectWalletButton } from '@/components/connect-wallet-button';
import { TwitterButton } from '@/components/twitter-button';
import { useLanguage } from '@/lib/i18n';
import { REWARD_PER_VIDEO } from '@/lib/token-config';
import Image from 'next/image';
import Link from 'next/link';

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <div className="bg-background text-foreground min-h-screen font-sans">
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
          <Button variant="ghost" asChild>
            <Link href="/">{t('home')}</Link>
          </Button>
          <TwitterButton />
          <LanguageSwitcher />
          <ConnectWalletButton />
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 py-20 md:py-28 text-center">
        <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
          {t('vaultPool')}
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            {t('howItWorksPageTitle')}
          </span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {t('howItWorksPageDesc')}
        </p>
      </section>

      {/* Vault Mechanics */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                {t('vaultMechanicsTitle')}
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-5">
                {t('vaultMechanicsTitle')}
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {t('vaultMechanicsDesc')}
              </p>
              <div className="space-y-4">
                {[
                  t('mechanic1'),
                  t('mechanic2'),
                  t('mechanic3'),
                  t('mechanic4'),
                ].map((mechanic, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-primary text-xs font-bold">{i + 1}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{mechanic}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Fee Flow Diagram */}
            <div className="flex-1 flex justify-center">
              <div className="space-y-3 w-full max-w-xs">
                {[
                  { label: 'Flap Token Trade', sub: 'BNB Chain', color: 'amber' },
                  { label: 'Fee Generated', sub: '→ Vault', color: 'primary' },
                  { label: 'Holder Watches Douyin', sub: `+${REWARD_PER_VIDEO} BNB`, color: 'emerald' },
                  { label: 'Weekly Distribution', sub: 'to wallet', color: 'secondary' },
                ].map((item, i) => (
                  <div key={i}>
                    <div
                      className={`rounded-xl border p-4 ${
                        item.color === 'amber'
                          ? 'border-amber-500/30 bg-amber-500/5'
                          : item.color === 'emerald'
                          ? 'border-emerald-500/30 bg-emerald-500/5'
                          : 'border-border bg-muted/20'
                      }`}
                    >
                      <p className="font-semibold text-sm">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.sub}</p>
                    </div>
                    {i < 3 && (
                      <div className="flex justify-center my-1">
                        <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t('requirementsTitle')}</h2>
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
          <div className="space-y-10">
            {[
              {
                num: 1,
                title: t('step1Title'),
                desc: t('step1Desc'),
                badges: ['MetaMask', 'WalletConnect', 'BNB Chain'],
              },
              {
                num: 2,
                title: t('step2Title'),
                desc: t('req1'),
                badges: ['20,000 TOKEN min.', 'BNB Chain'],
              },
              {
                num: 3,
                title: t('hiw2Title'),
                desc: t('req3'),
                badges: ['60s per video', `${REWARD_PER_VIDEO} BNB earned`],
              },
              {
                num: 4,
                title: t('hiw3Title'),
                desc: t('req4'),
                badges: ['Weekly', 'Manual distribution'],
              },
            ].map((step, i, arr) => (
              <div key={step.num} className="flex gap-6 relative">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center shrink-0 z-10">
                    <span className="text-primary font-bold">{step.num}</span>
                  </div>
                  {i < arr.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border mt-2" />
                  )}
                </div>
                <div className={`flex-1 ${i < arr.length - 1 ? 'pb-10' : ''}`}>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm">{step.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {step.badges.map((b) => (
                      <Badge key={b} variant="outline" className="text-xs">
                        {b}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-10" asChild>
            <Link href="/watch">{t('goToWatch')}</Link>
          </Button>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">{t('faq')}</h2>
          <p className="text-muted-foreground">{t('faqDescription')}</p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {[
            { q: t('faq1Q'), a: t('faq1A') },
            { q: t('faq2Q'), a: t('faq2A') },
            { q: t('faq3Q'), a: t('faq3A') },
            { q: t('faq4Q'), a: t('faq4A') },
          ].map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-card border border-border rounded-xl px-6">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="font-semibold">{item.q}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-sm">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/douyinclaimlogo.png"
                alt={t('brandName')}
                width={28}
                height={28}
                className="w-7 h-7"
              />
              <span className="font-semibold">{t('brandName')}</span>
            </Link>
            <div className="flex items-center gap-5">
              <TwitterButton />
              <div className="flex gap-5 text-sm text-muted-foreground">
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
