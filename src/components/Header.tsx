import { useCallback, useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { navLinks, site } from '../config/site';
import { categories } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { useOverlay } from '../hooks/useBodyLock';
import { Logo } from './Logo';

function AnnouncementBar() {
  return (
    <div className="bg-ink text-ivory">
      <p className="container-luxe py-2 text-center text-[10px] tracking-[0.16em] whitespace-nowrap uppercase sm:text-[11px] sm:tracking-[0.22em]">
        <span className="sm:hidden">Insured global delivery</span>
        <span className="hidden sm:inline">Complimentary insured delivery worldwide</span>
        <span aria-hidden className="mx-3 text-champagne">◆</span>
        <span className="text-champagne">Demo store</span>
      </p>
    </div>
  );
}

const navClass = ({ isActive }: { isActive: boolean }) =>
  `relative py-2 text-[12px] font-medium tracking-[0.22em] uppercase transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-champagne after:transition-transform after:duration-500 hover:text-gold-deep ${
    isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
  }`;

export function Header() {
  const { count, open: openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useOverlay(menuOpen, closeMenu);
  useEffect(() => closeMenu(), [pathname, closeMenu]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />
      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled
            ? 'border-line bg-ivory/90 shadow-[0_8px_30px_-20px_rgba(17,17,17,0.25)] backdrop-blur-md'
            : 'border-transparent bg-ivory'
        }`}
      >
        <div className={`container-luxe grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-500 ${scrolled ? 'h-16' : 'h-16 lg:h-20'}`}>
          {/* Left: mobile menu toggle / desktop nav */}
          <div className="flex items-center">
            <button
              type="button"
              className="-ml-2 flex h-11 w-11 items-center justify-center lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
              {navLinks.slice(0, 2).map((l) => (
                <NavLink key={l.to} to={l.to} className={navClass}>
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <Logo />

          <div className="flex items-center justify-end gap-9">
            <nav aria-label="Secondary" className="hidden items-center gap-9 lg:flex">
              {navLinks.slice(2).map((l) => (
                <NavLink key={l.to} to={l.to} className={navClass}>
                  {l.label}
                </NavLink>
              ))}
            </nav>
            <button
              type="button"
              onClick={openCart}
              className="relative -mr-2 flex h-11 w-11 items-center justify-center transition-colors hover:text-gold-deep"
              aria-label={`Open shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`}
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.4} />
              {count > 0 && (
                <span
                  key={count}
                  className="absolute top-1.5 right-1 flex h-[18px] min-w-[18px] animate-fade-in items-center justify-center rounded-full bg-champagne px-1 text-[10px] font-medium text-ink"
                >
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      id="mobile-menu"
      className={`fixed inset-0 z-50 lg:hidden ${open ? 'visible' : 'invisible'}`}
      aria-hidden={!open}
      inert={!open}
    >
      <div
        className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col bg-ivory transition-transform duration-500 ease-[var(--ease-luxe)] ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <Logo onClick={onClose} />
          <button type="button" onClick={onClose} className="-mr-2 flex h-11 w-11 items-center justify-center" aria-label="Close menu">
            <X className="h-5 w-5" strokeWidth={1.4} />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-8">
          <ul className="space-y-1">
            {navLinks.map((l, i) => (
              <li
                key={l.to}
                className={`transition-all duration-700 ease-[var(--ease-luxe)] ${open ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}
              >
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `block py-2.5 font-display text-[34px] leading-tight ${isActive ? 'text-gold-deep italic' : 'text-ink'}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-10 mb-4 text-stone">Shop by category</p>
          <ul className="grid grid-cols-2 gap-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <NavLink
                  to={`/shop?category=${c.slug}`}
                  className="block border border-line px-4 py-3 text-[12px] tracking-[0.16em] uppercase"
                >
                  {c.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-line px-5 py-5 text-[13px] text-stone">
          <p>{site.phoneDisplay}</p>
          <p>{site.email}</p>
        </div>
      </div>
    </div>
  );
}
