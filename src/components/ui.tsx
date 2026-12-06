import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type Variant = 'primary' | 'outline' | 'gold' | 'ghost-light';

const base =
  'inline-flex min-h-12 items-center justify-center gap-2.5 px-7 text-[12px] font-medium tracking-[0.2em] uppercase transition-all duration-500 ease-[var(--ease-luxe)] disabled:pointer-events-none disabled:opacity-40';

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-ivory hover:bg-gold-deep',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-ivory',
  gold: 'bg-champagne text-ink hover:bg-champagne-light',
  'ghost-light': 'border border-ivory/60 text-ivory hover:bg-ivory hover:text-ink',
};

export function buttonClass(variant: Variant = 'primary', className = '') {
  return `${base} ${variants[variant]} ${className}`;
}

export function Button({
  variant = 'primary',
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type="button" className={buttonClass(variant, className)} {...props} />;
}

export function ButtonLink({ variant = 'primary', className, ...props }: LinkProps & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

/** External link that always opens in a new tab safely. */
export function ExternalLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

/** Text link with an animated champagne underline. */
export function TextLink({ className = '', children, ...props }: LinkProps) {
  return (
    <Link
      className={`group inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.2em] uppercase ${className}`}
      {...props}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
        {children}
      </span>
      <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'center' | 'left';
  tone?: 'dark' | 'light';
  as?: 'h1' | 'h2';
}

export function SectionHeading({ eyebrow, title, intro, align = 'center', tone = 'dark', as: H = 'h2' }: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={`flex flex-col gap-4 ${centered ? 'items-center text-center' : 'items-start text-left'}`}>
      {eyebrow && (
        <p className={`eyebrow flex items-center gap-3 ${tone === 'dark' ? 'text-gold-deep' : 'text-champagne'}`}>
          <span aria-hidden className="hairline w-8" />
          {eyebrow}
          {centered && <span aria-hidden className="hairline w-8" />}
        </p>
      )}
      <H className={`text-4xl leading-[1.05] sm:text-5xl lg:text-[3.5rem] ${tone === 'dark' ? 'text-ink' : 'text-ivory'}`}>
        {title}
      </H>
      {intro && (
        <p className={`max-w-xl text-[15px] leading-relaxed sm:text-base ${tone === 'dark' ? 'text-stone' : 'text-ivory/75'}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

export function Badge({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'dark' }) {
  return (
    <span
      className={`px-2.5 py-1 text-[10px] font-medium tracking-[0.2em] uppercase ${
        tone === 'light' ? 'bg-pearl/95 text-ink' : 'bg-ink text-ivory'
      }`}
    >
      {children}
    </span>
  );
}
