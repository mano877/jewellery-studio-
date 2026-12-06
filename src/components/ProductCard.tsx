import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import type { Product } from '../data/types';
import { getCollection } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/format';
import { Badge } from './ui';

interface ProductCardProps {
  product: Product;
  /** Load eagerly when the card is likely above the fold. */
  priority?: boolean;
  /** Hide New/Bestseller labels, e.g. inside a section that is already "Best sellers". */
  hideBadge?: boolean;
}

export function ProductCard({ product, priority = false, hideBadge = false }: ProductCardProps) {
  const { add, open } = useCart();
  const collection = getCollection(product.collection);
  const needsSize = Boolean(product.sizes?.length);
  const href = `/product/${product.slug}`;

  const quickAdd = () => {
    add(product.id, { metal: product.metals[0] });
    open();
  };

  return (
    <article className="group relative flex flex-col">
      <div className="relative overflow-hidden bg-ivory-deep">
        <Link to={href} aria-label={product.name} className="block">
          <img
            src={product.image}
            alt={product.name}
            width={1000}
            height={1250}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="aspect-[4/5] w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.06]"
          />
          <span className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/5" />
        </Link>
        {!hideBadge && (product.isNew || product.bestseller) && (
          <div className="pointer-events-none absolute top-3 left-3">
            <Badge>{product.isNew ? 'New' : 'Bestseller'}</Badge>
          </div>
        )}
        {/* Quick action: slides up on hover (desktop); always reachable by keyboard. */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-3 opacity-0 transition-all duration-500 ease-[var(--ease-luxe)] group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:block">
          {needsSize ? (
            <Link
              to={href}
              className="flex h-11 w-full items-center justify-center bg-pearl/95 text-[11px] font-medium tracking-[0.2em] uppercase backdrop-blur hover:bg-ink hover:text-ivory"
            >
              Select size
            </Link>
          ) : (
            <button
              type="button"
              onClick={quickAdd}
              className="flex h-11 w-full items-center justify-center gap-2 bg-pearl/95 text-[11px] font-medium tracking-[0.2em] uppercase backdrop-blur transition-colors hover:bg-ink hover:text-ivory"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.6} /> Add to bag
              <span className="sr-only">: {product.name}</span>
            </button>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-4 text-center sm:pt-5">
        {collection && <p className="eyebrow text-[10px] text-gold-deep">{collection.name}</p>}
        <h3 className="mt-1.5 font-display text-[19px] leading-snug sm:text-[22px]">
          <Link to={href} className="transition-colors hover:text-gold-deep">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-[14px] tracking-wide text-stone tabular-nums">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}

export function ProductGrid({ products, priorityCount = 0, hideBadges = false }: { products: Product[]; priorityCount?: number; hideBadges?: boolean }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-4 lg:gap-x-8">
      {products.map((p, i) => (
        <li key={p.id}>
          <ProductCard product={p} priority={i < priorityCount} hideBadge={hideBadges} />
        </li>
      ))}
    </ul>
  );
}
