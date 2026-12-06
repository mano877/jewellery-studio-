import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../config/site';
import { categories, collections } from '../data/catalog';
import { Logo } from './Logo';

function Newsletter() {
  const [done, setDone] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };
  if (done) {
    return (
      <p role="status" className="text-[14px] leading-relaxed text-ivory/80">
        Thank you for subscribing. As this is a demo website, your email address has not been stored.
      </p>
    );
  }
  return (
    <form onSubmit={onSubmit} className="flex border-b border-ivory/30 focus-within:border-champagne">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        autoComplete="email"
        placeholder="Your email address"
        className="min-w-0 flex-1 bg-transparent py-3 text-[14px] text-ivory placeholder:text-ivory/45 focus:outline-none"
      />
      <button type="submit" className="px-2 text-[11px] font-medium tracking-[0.22em] text-champagne uppercase hover:text-ivory">
        Join
      </button>
    </form>
  );
}

function FooterColumn({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h3 className="eyebrow mb-5 font-sans text-champagne">{title}</h3>
      <ul className="space-y-3 text-[14px] text-ivory/75">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="transition-colors hover:text-ivory">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="container-luxe grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.3fr_repeat(3,1fr)_1.4fr] lg:gap-10">
        <div className="max-w-xs">
          <Logo tone="light" />
          <p className="mt-5 text-[14px] leading-relaxed text-ivory/65">
            Fine jewellery handcrafted in recycled gold and responsibly sourced stones since {site.founded}.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:contents">
          <FooterColumn title="Shop" links={categories.map((c) => ({ to: `/shop?category=${c.slug}`, label: c.label }))} />
          <FooterColumn title="Collections" links={collections.map((c) => ({ to: `/collections/${c.slug}`, label: c.name }))} />
          <FooterColumn
            title="Studio"
            links={[
              { to: '/about', label: 'Our story' },
              { to: '/contact', label: 'Book an appointment' },
              { to: '/contact', label: 'Bespoke commissions' },
              { to: '/cart', label: 'Shopping bag' },
            ]}
          />
        </div>
        <div>
          <h3 className="eyebrow mb-5 font-sans text-champagne">The Studio Letter</h3>
          <p className="mb-5 text-[14px] leading-relaxed text-ivory/65">New collections, atelier stories and private previews.</p>
          <Newsletter />
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-luxe flex flex-col gap-3 py-6 pb-24 text-[12px] text-ivory/50 sm:pb-6 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Demo website. Products and content are illustrative.</p>
          <p>
            Photography via{' '}
            <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-ivory hover:underline">
              Unsplash
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
