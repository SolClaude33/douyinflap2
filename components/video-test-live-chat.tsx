'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLanguage } from '@/lib/i18n';

type ChatMessage = {
  id: string;
  text: string;
  senderName: string;
  createdAtMs: number;
  isBot: boolean;
};

const BOT_COMMENTS = [
  { name: '用户8823', text: '刚看完第3个视频，赚了0.003 BNB！💰' },
  { name: '王小明', text: '这个平台太赞了，看抖音就能赚钱🔥' },
  { name: '李芳', text: '持有代币就能分享手续费收益，太香了！' },
  { name: '陈豪', text: '已经累积0.01 BNB了，继续看！' },
  { name: '用户5571', text: 'Flap手续费分红每周都有，很稳定👍' },
  { name: '赵倩', text: '今天看了5个视频，等待分红到账💎' },
];

let botIndex = 0;

export function VideoTestLiveChat() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      text: t('welcomeMessage'),
      senderName: 'DouyinVault',
      createdAtMs: 0,
      isBot: true,
    },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-post bot comments every 4-7 seconds
  useEffect(() => {
    const tick = () => {
      const comment = BOT_COMMENTS[botIndex % BOT_COMMENTS.length];
      botIndex++;
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          text: comment.text,
          senderName: comment.name,
          createdAtMs: Date.now(),
          isBot: true,
        },
      ]);
      // Schedule next with random delay 4-7s
      timer = setTimeout(tick, 4000 + Math.random() * 3000);
    };

    let timer = setTimeout(tick, 4000 + Math.random() * 3000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        text,
        senderName: 'You',
        createdAtMs: Date.now(),
        isBot: false,
      },
    ]);
    setInput('');
  };

  return (
    <>
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-3">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
              <div
                className={`max-w-[85%] rounded-xl px-3 py-2 ${
                  msg.isBot
                    ? 'bg-muted text-foreground'
                    : 'bg-primary text-primary-foreground'
                }`}
              >
                {msg.isBot && (
                  <p className="text-xs opacity-60 mb-0.5">{msg.senderName}</p>
                )}
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <p className="text-xs opacity-50 mt-0.5 text-right">
                  {new Date(msg.createdAtMs).toLocaleTimeString('zh-CN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder={t('typeMessage')}
            className="flex-1 bg-background"
          />
          <Button
            onClick={sendMessage}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            aria-label="Send"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </Button>
        </div>
      </div>
    </>
  );
}
