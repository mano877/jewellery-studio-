import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { bestsellers } from '../data/catalog';
import { site } from '../config/site';
import { formatPrice } from '../lib/format';
import { cartEnquiry } from '../lib/whatsapp';
import { usePageTitle } from '../hooks/usePageTitle';
import { CartLineItem } from '../components/CartLineItem';
import { ProductGrid } from '../components/ProductCard';
import { ButtonLink, SectionHeading, TextLink } from '../components/ui';
import { WhatsAppEnquiryButton } from '../components/WhatsApp';

export function CartPage() {
  const { lines, count, subtotal, clear } = useCart();
  usePageTitle('Shopping bag');

  if (lines.length === 0) {
    return (
      <>
        <section className="container-luxe flex flex-col items-center py-24 text-center sm:py-32">
          <ShoppingBag className="h-12 w-12 text-champagne" strokeWidth={1} />
          <h1 className="mt-6 text-5xl sm:text-6xl">Your bag is empty</h1>
          <p className="mt-4 max-w-md text-[15px] text-stone">Take your time. Every piece is made to order and worth waiting for.</p>
          <ButtonLink to="/shop" className="mt-8">
            Explore the collection
          </ButtonLink>
        </section>
        <section className="border-t border-line bg-pearl py-20">
          <div className="container-luxe">
            <SectionHeading eyebrow="Most loved" title="Begin with a favourite" />
            <div className="mt-12">
              <ProductGrid products={bestsellers.slice(0, 4)} />
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <section className="container-luxe py-12 sm:py-16">
      <div className="flex items-end justify-between gap-4 border-b border-line pb-6">
        <h1 className="text-5xl sm:text-6xl">
          Your bag <span className="text-3xl text-stone">({count})</span>
        </h1>
        <div className="hidden sm:block">
          <TextLink to="/shop">Continue shopping</TextLink>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-16">
        <div>
          <ul className="divide-y divide-line">
            {lines.map((l) => (
              <CartLineItem key={l.key} line={l} size="lg" />
            ))}
          </ul>
          <button
            type="button"
            onClick={clear}
            className="mt-2 text-[11px] tracking-[0.18em] text-stone uppercase underline-offset-4 hover:text-ink hover:underline"
          >
            Clear bag
          </button>
        </div>

        <aside className="h-fit bg-pearl p-6 sm:p-8 lg:sticky lg:top-28 lg:mt-6" aria-label="Order summary">
          <h2 className="text-3xl">Summary</h2>
          <dl className="mt-6 space-y-3 text-[14px]">
            <div className="flex justify-between">
              <dt className="text-stone">Subtotal</dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone">Insured delivery</dt>
              <dd>Complimentary</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone">Duties & taxes</dt>
              <dd>Confirmed on enquiry</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-line pt-4">
              <dt className="eyebrow">Estimated total</dt>
              <dd className="font-display text-3xl tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
          </dl>
          <div className="mt-8 grid gap-3">
            <WhatsAppEnquiryButton message={cartEnquiry(lines, subtotal)} variant="primary">
              Enquire on WhatsApp
            </WhatsAppEnquiryButton>
            <ButtonLink to="/contact" variant="outline">
              Book a private viewing
            </ButtonLink>
          </div>
          <p className="mt-6 border-t border-line pt-5 text-[12px] leading-relaxed text-stone">
            {site.demoNotice} Our advisors would normally confirm availability, sizing and delivery before arranging payment.
          </p>
        </aside>
      </div>
    </section>
  );
}
