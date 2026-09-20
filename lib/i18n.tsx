'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'zh' | 'en';

interface Translations {
  [key: string]: {
    zh: string;
    en: string;
  };
}

export const translations: Translations = {
  // Brand
  brandName: { zh: '抖音FLAP', en: 'DouyinFlap' },

  // Navbar
  howItWorks: { zh: '如何运作', en: 'How It Works' },
  connectWallet: { zh: '连接钱包', en: 'Connect Wallet' },
  connecting: { zh: '连接中...', en: 'Connecting...' },
  home: { zh: '首页', en: 'Home' },
  backToHome: { zh: '返回首页', en: 'Back to Home' },
  wrongNetwork: { zh: '切换到BNB链', en: 'Switch to BNB Chain' },
  watchDouyins: { zh: '观看抖音', en: 'Watch Douyin' },

  // Hero
  nowOnFlap: { zh: 'BNB链 · 由Flap手续费驱动', en: 'BNB Chain · Powered by Flap Fees' },
  heroTitle1: { zh: '观看抖音，', en: 'Watch Douyin,' },
  heroTitle2: { zh: '赚取BNB', en: 'Earn BNB' },
  heroDescription: {
    zh: '持有我们的代币并观看精选抖音内容，即可从由Flap网络交易手续费支持的奖励池中累积BNB奖励。',
    en: 'Hold our token and watch curated Douyin content to accumulate BNB rewards from a pool funded by Flap network trading fees.',
  },
  startWatching: { zh: '连接钱包开始赚取', en: 'Connect Wallet & Start Earning' },
  goToWatch: { zh: '开始观看', en: 'Start Watching' },

  // Vault counter
  vaultPool: { zh: '金库总额', en: 'Vault Pool' },
  rewardRate: { zh: '每个抖音奖励', en: 'Reward per video' },
  activeHolders: { zh: '活跃持有者', en: 'Active Holders' },
  availableVideos: { zh: '精选视频', en: 'Curated Videos' },
  liveCounter: { zh: '实时累计', en: 'Accumulating Live' },

  // Eligibility
  eligibilityTitle: { zh: '资格验证', en: 'Eligibility Check' },
  eligibilityDesc: {
    zh: '完成以下步骤即可开始赚取BNB',
    en: 'Complete the steps below to start earning BNB',
  },
  step1Title: { zh: '连接钱包', en: 'Connect Wallet' },
  step1Desc: { zh: '使用MetaMask或WalletConnect连接', en: 'Connect with MetaMask or WalletConnect' },
  step2Title: { zh: '持有20,000代币', en: 'Hold 20,000 TOKEN' },
  step2Desc: { zh: '在BNB链上持有至少20,000个代币', en: 'Hold at least 20,000 TOKEN on BNB Chain' },
  step3Title: { zh: '观看并赚取', en: 'Watch & Earn' },
  step3Desc: { zh: '每观看一个完整抖音获得0.001 BNB', en: 'Earn 0.001 BNB per complete Douyin' },
  eligibleBanner: { zh: '✓ 您已符合资格 — 开始观看', en: '✓ You\'re eligible — Start Watching' },
  notConnected: { zh: '请先连接您的钱包', en: 'Please connect your wallet first' },
  notHolder: { zh: '您需要至少20,000个代币才能参与', en: 'You need at least 20,000 TOKEN to participate' },
  buyToken: { zh: '在Flap购买代币', en: 'Buy TOKEN on Flap' },
  checkingBalance: { zh: '正在验证持有量...', en: 'Verifying holdings...' },

  // How it works (home strip)
  howItWorksTitle: { zh: '如何运作', en: 'How It Works' },
  howItWorksDescription: {
    zh: 'Flap网络上的每笔代币交易都会产生手续费，这些手续费进入金库，由观看抖音的持有者瓜分。',
    en: 'Every token trade on Flap generates fees that flow into the vault, distributed to holders who watch Douyin videos.',
  },
  hiw1Title: { zh: '持有代币', en: 'Hold TOKEN' },
  hiw1Desc: { zh: '在BNB链上持有至少20,000个代币以获得参与资格', en: 'Hold at least 20,000 TOKEN on BNB Chain to qualify' },
  hiw2Title: { zh: '观看精选抖音', en: 'Watch Curated Douyin Videos' },
  hiw2Desc: { zh: '浏览我们精选的抖音内容，每个视频自动计时', en: 'Browse our curated Douyin feed — each video auto-timed' },
  hiw3Title: { zh: '赚取BNB', en: 'Earn BNB' },
  hiw3Desc: { zh: '每看完一个视频累积0.001 BNB，由金库主手动分配', en: 'Accumulate 0.001 BNB per video, distributed manually from the vault' },

  // Footer
  documentation: { zh: '文档', en: 'Docs' },
  support: { zh: '支持', en: 'Support' },
  terms: { zh: '条款', en: 'Terms' },
  privacy: { zh: '隐私', en: 'Privacy' },
  poweredBy: { zh: '由Flap Network提供支持', en: 'Powered by Flap Network' },

  // Watch page
  watchTitle: { zh: '观看抖音并赚取', en: 'Watch Douyin & Earn' },
  watchDesc: { zh: '观看完整视频以累积BNB奖励', en: 'Watch each video completely to accumulate BNB rewards' },
  sessionEarnings: { zh: '本次收益', en: 'Session Earnings' },
  videosWatched: { zh: '已完成视频', en: 'Videos Completed' },
  earnedThisSession: { zh: '本次累计', en: 'Earned This Session' },
  watchProgress: { zh: '观看进度', en: 'Watch Progress' },
  videoOf: { zh: '视频', en: 'Video' },
  openOnDouyin: { zh: '在抖音打开', en: 'Open on Douyin' },
  distributionNote: {
    zh: '奖励由金库主每周手动分配到您的钱包',
    en: 'Rewards are manually distributed to your wallet weekly by the vault owner',
  },
  walletRequiredTitle: { zh: '需要连接钱包', en: 'Wallet Required' },
  walletRequiredDesc: {
    zh: '请连接您的BNB钱包并持有20,000个代币以开始观看',
    en: 'Connect your BNB wallet and hold 20,000 TOKEN to start watching',
  },
  holderRequiredTitle: { zh: '需要持有代币', en: 'Token Required' },
  holderRequiredDesc: {
    zh: '您需要在BNB链上持有至少20,000个代币才能访问此页面',
    en: 'You need at least 20,000 TOKEN on BNB Chain to access this page',
  },
  videoLoading: { zh: '视频加载中...', en: 'Loading video...' },
  videoNotLoading: { zh: '视频无法显示？', en: "Video not loading?" },
  clickToOpen: { zh: '点击在抖音打开', en: 'Click to open on Douyin' },
  nextVideoIn: { zh: '下一个视频', en: 'Next video' },
  completed: { zh: '已完成！+0.001 BNB', en: 'Completed! +0.001 BNB' },

  // How It Works page
  howItWorksPageTitle: { zh: '如何运作', en: 'How It Works' },
  howItWorksPageDesc: {
    zh: '抖音FLAP将Flap代币交易手续费汇入奖励金库，观看抖音内容的代币持有者可累积BNB奖励。',
    en: 'DouyinFlap routes Flap token trading fees into a reward vault where token holders can accumulate BNB rewards by watching Douyin content.',
  },
  vaultMechanicsTitle: { zh: '金库运作机制', en: 'Vault Mechanics' },
  vaultMechanicsDesc: {
    zh: '每次您的代币在Flap网络上被交易，就会产生手续费。这些手续费积累在金库中，定期分配给活跃持有者。',
    en: 'Every time the token is traded on Flap Network, fees are generated. These fees accumulate in the vault and are periodically distributed to active holders.',
  },
  mechanic1: { zh: '代币在Flap上交易产生手续费', en: 'Token trades on Flap generate fees' },
  mechanic2: { zh: '手续费积累在金库中', en: 'Fees accumulate in the vault' },
  mechanic3: { zh: '持有者通过观看抖音赚取份额', en: 'Holders earn their share by watching Douyin videos' },
  mechanic4: { zh: '每周手动分配到钱包', en: 'Distributed weekly to wallets manually' },
  requirementsTitle: { zh: '参与要求', en: 'Requirements' },
  req1: { zh: '在BNB链上持有至少20,000个代币', en: 'Hold at least 20,000 TOKEN on BNB Chain' },
  req2: { zh: '连接兼容BNB链的钱包（MetaMask等）', en: 'Connect a BNB Chain-compatible wallet (MetaMask, etc.)' },
  req3: { zh: '观看精选抖音内容（每个1分钟）', en: 'Watch curated Douyin content (1 min per video)' },
  req4: { zh: '等待每周手动分配', en: 'Wait for weekly manual distribution' },

  // FAQ
  faq: { zh: '常见问题', en: 'FAQ' },
  faqDescription: { zh: '关于抖音FLAP您需要了解的一切', en: 'Everything you need to know about DouyinFlap' },
  faq1Q: { zh: '什么是Flap网络？', en: 'What is Flap Network?' },
  faq1A: {
    zh: 'Flap是BNB链上的meme代币平台，每笔交易会产生手续费。这些手续费流入我们的金库，分配给持有代币并观看抖音内容的用户。',
    en: 'Flap is a meme token platform on BNB Chain where every trade generates fees. These fees flow into our vault and are distributed to token holders who watch Douyin content.',
  },
  faq2Q: { zh: '我需要持有多少代币？', en: 'How many tokens do I need?' },
  faq2A: {
    zh: '最少20,000个代币。您可以在Flap平台上购买我们的代币。钱包连接后，网站会自动验证您的余额。',
    en: 'A minimum of 20,000 TOKEN. You can buy our token on the Flap platform. Your balance is verified automatically when you connect your wallet.',
  },
  faq3Q: { zh: '奖励何时发放？', en: 'When are rewards distributed?' },
  faq3A: {
    zh: '奖励每周由金库主手动发送到您的钱包地址。系统会记录您的观看历史，确保公平分配。',
    en: 'Rewards are sent manually to your wallet address every week by the vault owner. Your viewing history is recorded to ensure fair distribution.',
  },
  faq4Q: { zh: '视频观看有什么要求？', en: 'What counts as a completed video?' },
  faq4A: {
    zh: '每个抖音视频需要观看完整的60秒计时。视频将自动轮播，计时器满后自动计入您的收益。',
    en: 'Each Douyin requires the full 60-second timer to complete. Videos rotate automatically, and the timer must finish for earnings to count.',
  },

  // Live chat
  liveChat: { zh: '实时聊天', en: 'Live Chat' },
  realTimeInteraction: { zh: '持有者专属频道', en: 'Holders-only channel' },
  welcomeMessage: {
    zh: '欢迎来到抖音FLAP！观看抖音，赚取BNB。',
    en: 'Welcome to DouyinFlap! Watch Douyin, earn BNB.',
  },
  systemResponse: {
    zh: '消息已收到。继续观看以累积奖励。',
    en: 'Message received. Keep watching to accumulate rewards.',
  },
  typeMessage: { zh: '输入消息...', en: 'Type a message...' },

  // Language
  language: { zh: '语言', en: 'Language' },
  chinese: { zh: '中文', en: 'Chinese' },
  english: { zh: '英文', en: 'English' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('zh');

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
