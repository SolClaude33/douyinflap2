const TWITTER_URL = process.env.NEXT_PUBLIC_TWITTER_URL?.trim() || 'https://x.com/';

export function TwitterButton() {
  return (
    <a
      href={TWITTER_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 shrink-0 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
      aria-label="X / Twitter"
      title="X / Twitter"
    >
      <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    </a>
  );
}
