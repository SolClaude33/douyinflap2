'use client';

import { Button } from '@/components/ui/button';
import { ConnectWalletButton } from '@/components/connect-wallet-button';
import { LanguageSwitcher } from '@/components/language-switcher';
import { TwitterButton } from '@/components/twitter-button';
import { VideoTestLiveChat } from '@/components/video-test-live-chat';
import { useLanguage } from '@/lib/i18n';
import { useTokenHolder } from '@/lib/use-token-holder';
import { DOUYIN_FEED, getShareUrl, getDouyinUrl } from '@/lib/douyin-feed';
import { REWARD_PER_VIDEO, WATCH_DURATION_SECONDS } from '@/lib/token-config';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

function VideoGate({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  const { isConnected, isHolder, isLoading } = useTokenHolder();

  if (!isConnected) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-3">{t('walletRequiredTitle')}</h2>
          <p className="text-muted-foreground mb-8">{t('walletRequiredDesc')}</p>
          <ConnectWalletButton />
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">{t('checkingBalance')}</p>
        </div>
      </div>
    );
  }

  if (!isHolder) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-3">{t('holderRequiredTitle')}</h2>
          <p className="text-muted-foreground mb-8">{t('holderRequiredDesc')}</p>
          <Button
            variant="outline"
            className="border-amber-500/50 text-amber-400 hover:bg-amber-500/10"
          >
            {t('buyToken')}
          </Button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

function WatchSession() {
  const { t } = useLanguage();
  const { address } = useTokenHolder();
  const [mounted, setMounted] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeWatching, setTimeWatching] = useState(0);
  const [videosCompleted, setVideosCompleted] = useState(0);
  const [showCompletionFlash, setShowCompletionFlash] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  const currentVideo = DOUYIN_FEED[currentIndex];
  const totalVideos = DOUYIN_FEED.length;
  const progressPct = (timeWatching / WATCH_DURATION_SECONDS) * 100;
  const totalEarned = (videosCompleted * REWARD_PER_VIDEO).toFixed(3);
  const timeLeft = WATCH_DURATION_SECONDS - timeWatching;

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeWatching((prev) => {
        if (prev >= WATCH_DURATION_SECONDS - 1) {
          setVideosCompleted((c) => c + 1);
          setShowCompletionFlash(true);
          setTimeout(() => setShowCompletionFlash(false), 2500);
          setCurrentIndex((i) => (i + 1) % totalVideos);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [totalVideos]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-1">{t('watchTitle')}</h1>
        <p className="text-muted-foreground text-sm">{t('watchDesc')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video Player */}
        <div className="lg:col-span-2 space-y-4">
          {/* Progress bar */}
          <div className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-center justify-between mb-2 text-sm">
              <span className="text-muted-foreground">
                {t('videoOf')} {currentIndex + 1} / {totalVideos}
              </span>
              <span className={`font-mono font-semibold tabular-nums ${timeLeft <= 10 ? 'text-amber-400' : 'text-muted-foreground'}`}>
                {timeLeft}s
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000 ease-linear rounded-full"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            {showCompletionFlash && (
              <div className="mt-2 text-center text-emerald-400 text-sm font-semibold animate-pulse">
                {t('completed')}
              </div>
            )}
          </div>

          {/* Video Player */}
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div
              style={{
                position: 'relative',
                backgroundColor: '#000',
                height: '580px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <video
                key={currentIndex}
                style={{ height: '100%', width: 'auto', maxWidth: '100%', display: 'block' }}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                src="/videos/douyin-test.mp4"
              />
              {/* Verified badge */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2">
                <div className="bg-background/90 backdrop-blur-sm border border-primary/50 rounded-full px-3 py-1.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs font-semibold text-primary">DouyinFlap · Verified</span>
                </div>
              </div>
              {/* Timer ring overlay */}
              <div className="absolute bottom-4 right-4">
                <div className="relative w-14 h-14">
                  <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                    <circle cx="28" cy="28" r="24" fill="rgba(0,0,0,0.5)" stroke="rgba(255,255,255,0.15)" strokeWidth="3" />
                    <circle
                      cx="28" cy="28" r="24"
                      fill="none"
                      stroke="oklch(0.62 0.22 285)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 24}`}
                      strokeDashoffset={`${2 * Math.PI * 24 * (1 - progressPct / 100)}`}
                      className="transition-all duration-1000 ease-linear"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-white font-mono font-bold text-xs tabular-nums">
                    {timeLeft}s
                  </span>
                </div>
              </div>
            </div>

            {/* Video footer */}
            <div className="p-4 flex items-center justify-between border-t border-border">
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20">
                  #DouyinFlap
                </span>
                <span className="px-2.5 py-1 bg-amber-500/10 text-amber-400 text-xs rounded-full border border-amber-500/20">
                  BNB Chain
                </span>
              </div>
              <a
                href={getDouyinUrl(currentVideo.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
              >
                {t('openOnDouyin')} ↗
              </a>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-1 space-y-4">
          {/* Session Earnings */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              {t('sessionEarnings')}
            </h3>

            <div className="space-y-4">
              <div className="flex items-end justify-between">
                <span className="text-sm text-muted-foreground">{t('earnedThisSession')}</span>
                <span className="text-3xl font-bold tabular-nums text-amber-400 font-mono">
                  {totalEarned}
                  <span className="text-base text-muted-foreground ml-1">BNB</span>
                </span>
              </div>

              <div className="h-px bg-border" />

              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{t('videosWatched')}</span>
                <span className="font-semibold tabular-nums">{videosCompleted}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{t('rewardRate')}</span>
                <span className="font-semibold text-amber-400 tabular-nums">{REWARD_PER_VIDEO} BNB</span>
              </div>

              {mounted && address && (
                <div className="bg-muted/40 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Wallet</p>
                  <p className="text-xs font-mono truncate">{address}</p>
                </div>
              )}

              <div className="bg-muted/40 rounded-lg p-3">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {t('distributionNote')}
                </p>
              </div>
            </div>
          </div>

          {/* Live Chat */}
          <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col" style={{ height: '480px' }}>
            <div className="p-4 border-b border-border flex items-center gap-3 shrink-0">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-sm">{t('liveChat')}</h3>
                <p className="text-xs text-muted-foreground">{t('realTimeInteraction')}</p>
              </div>
            </div>
            <VideoTestLiveChat />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WatchPage() {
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
          <Button variant="ghost" className="hidden md:inline-flex" asChild>
            <Link href="/how-it-works">{t('howItWorks')}</Link>
          </Button>
          <TwitterButton />
          <LanguageSwitcher />
          <ConnectWalletButton />
        </div>
      </nav>

      <VideoGate>
        <WatchSession />
      </VideoGate>
    </div>
  );
}
