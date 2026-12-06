import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useOverlay } from '../hooks/useBodyLock';
import { formatPrice } from '../lib/format';
import { cartEnquiry } from '../lib/whatsapp';
import { site } from '../config/site';
import { CartLineItem } from './CartLineItem';
import { ButtonLink } from './ui';
import { WhatsAppEnquiryButton } from './WhatsApp';

export function CartDrawer() {
  const { lines, count, subtotal, isOpen, close } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useOverlay(isOpen, close);
  useEffect(() => close(), [pathname, close]);
  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'visible' : 'invisible'}`} aria-hidden={!isOpen} inert={!isOpen}>
      <div
        className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={close}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory shadow-2xl transition-transform duration-500 ease-[var(--ease-luxe)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 sm:px-7">
          <h2 className="font-display text-2xl">
            Your bag <span className="text-stone">({count})</span>
          </h2>
          <button ref={closeRef} type="button" onClick={close} className="-mr-2 flex h-11 w-11 items-center justify-center" aria-label="Close bag">
            <X className="h-5 w-5" strokeWidth={1.4} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <ShoppingBag className="h-10 w-10 text-champagne" strokeWidth={1} />
            <p className="font-display text-3xl">Your bag is empty</p>
            <p className="text-[14px] text-stone">Discover pieces made to be treasured.</p>
            <ButtonLink to="/shop" onClick={close} className="mt-2">
              Explore the collection
            </ButtonLink>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto overscroll-contain px-5 sm:px-7">
              {lines.map((l) => (
                <CartLineItem key={l.key} line={l} onNavigate={close} />
              ))}
            </ul>
            <div className="shrink-0 border-t border-line bg-pearl px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-7">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow text-stone">Subtotal</span>
                <span className="font-display text-2xl tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-[12px] text-stone">Complimentary insured delivery. Duties confirmed on enquiry.</p>
              <div className="mt-5 grid gap-2.5">
                <WhatsAppEnquiryButton message={cartEnquiry(lines, subtotal)} variant="primary">
                  Enquire about these pieces
                </WhatsAppEnquiryButton>
                <ButtonLink to="/cart" variant="outline" onClick={close}>
                  View full bag
                </ButtonLink>
              </div>
              <p className="mt-4 text-center text-[11px] leading-relaxed text-stone">{site.demoNotice}</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
