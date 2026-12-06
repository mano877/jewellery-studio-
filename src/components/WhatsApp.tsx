import type { ReactNode } from 'react';
import { whatsappUrl } from '../lib/whatsapp';
import { buttonClass } from './ui';

export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12.04 2a9.93 9.93 0 0 0-8.5 15.06L2 22l5.07-1.5A9.94 9.94 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.2-1.16l-.3-.18-3.01.9.92-2.93-.2-.31a8.19 8.19 0 1 1 6.8 3.68Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.98-1.22a7.4 7.4 0 0 1-1.37-1.7c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31 2.79 2.79 0 0 0-.87 2.07c0 1.22.89 2.4 1.01 2.57.12.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.57.1.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

interface EnquiryButtonProps {
  message: string;
  children?: ReactNode;
  variant?: 'outline' | 'primary' | 'gold' | 'ghost-light';
  className?: string;
}

/** Opens WhatsApp with a pre-filled enquiry. The number is a placeholder (see config/site.ts). */
export function WhatsAppEnquiryButton({ message, children = 'Enquire on WhatsApp', variant = 'outline', className = '' }: EnquiryButtonProps) {
  return (
    <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)}>
      <WhatsAppIcon className="h-[18px] w-[18px]" />
      {children}
    </a>
  );
}

/** Floating WhatsApp button shown on every page. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl("Hello, I'd like to speak with a jewellery advisor.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with an advisor on WhatsApp (opens in a new tab)"
      className="group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex items-center gap-0 rounded-full bg-ink p-3.5 text-champagne shadow-[0_10px_30px_-10px_rgba(17,17,17,0.6)] ring-1 ring-champagne/40 transition-all duration-500 hover:gap-2.5 hover:pr-5 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="max-w-0 overflow-hidden text-[11px] font-medium tracking-[0.2em] whitespace-nowrap text-ivory uppercase transition-[max-width] duration-500 group-hover:max-w-40">
        Speak to an advisor
      </span>
    </a>
  );
}
