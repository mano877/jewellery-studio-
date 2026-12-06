import { useEffect, type ReactNode } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { WhatsAppFloat } from './WhatsApp';

/** Resets scroll on navigation, or scrolls to #hash targets when present. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

export function Layout() {
  const { pathname } = useLocation();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      {/* Keyed by path so each page fades in on navigation. */}
      <main id="main" key={pathname} className="animate-fade-in">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <WhatsAppFloat />
    </>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-[11px] tracking-[0.16em] text-stone uppercase">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight aria-hidden className="h-3 w-3 text-champagne" />}
            {item.to ? (
              <Link to={item.to} className="hover:text-ink">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Banner used at the top of inner pages. */
export function PageHero({ eyebrow, title, intro, image, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; image?: string; children?: ReactNode }) {
  if (image) {
    return (
      <section className="relative overflow-hidden bg-ink text-ivory">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/40 to-transparent" />
        <div className="container-luxe relative flex min-h-[46vh] flex-col justify-end py-14 sm:min-h-[52vh] sm:py-20">
          <p className="eyebrow text-champagne">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
          {intro && <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ivory/80 sm:text-base">{intro}</p>}
          {children}
        </div>
      </section>
    );
  }
  return (
    <section className="border-b border-line">
      <div className="container-luxe py-12 text-center sm:py-16">
        <p className="eyebrow text-gold-deep">{eyebrow}</p>
        <h1 className="mt-4 text-5xl leading-[1.02] sm:text-6xl">{title}</h1>
        {intro && <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-stone sm:text-base">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
