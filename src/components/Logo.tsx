import { Link } from 'react-router-dom';
import { site } from '../config/site';

export function DiamondMark({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
      <path d="M16 3 27 13 16 29 5 13Z" />
      <path d="M5 13h22M16 3l-4.5 10L16 29l4.5-16Z" />
    </svg>
  );
}

/** Wordmark: a leading "The" is set in italic champagne for an editorial touch. */
function Wordmark({ name, tone }: { name: string; tone: 'dark' | 'light' }) {
  const match = /^(The)\s+(.*)$/i.exec(name);
  if (!match) return <>{name}</>;
  return (
    <>
      <em className={`mr-[0.28em] font-normal ${tone === 'dark' ? 'text-gold-deep' : 'text-champagne'}`}>{match[1]}</em>
      {match[2]}
    </>
  );
}

export function Logo({ tone = 'dark', onClick }: { tone?: 'dark' | 'light'; onClick?: () => void }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${site.name} home page`}
      className={`group flex items-center gap-2 sm:gap-2.5 ${tone === 'dark' ? 'text-ink' : 'text-ivory'}`}
    >
      <DiamondMark className="h-[18px] w-[18px] shrink-0 text-champagne transition-transform duration-700 group-hover:rotate-[360deg] sm:h-5 sm:w-5" />
      <span className="font-display text-[19px] leading-none font-medium tracking-[0.04em] whitespace-nowrap sm:text-[24px]">
        <Wordmark name={site.name} tone={tone} />
      </span>
    </Link>
  );
}
