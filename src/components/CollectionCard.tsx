import { Link } from 'react-router-dom';
import type { Collection } from '../data/types';
import { productsInCollection } from '../data/catalog';

export function CollectionCard({ collection }: { collection: Collection }) {
  const count = productsInCollection(collection.slug).length;
  return (
    <Link
      to={`/collections/${collection.slug}`}
      className="group relative block h-full overflow-hidden bg-ink text-ivory"
    >
      <img
        src={collection.image}
        alt=""
        loading="lazy"
        decoding="async"
        className="aspect-[5/4] w-full sm:aspect-[4/5] object-cover opacity-90 transition-transform duration-[1.6s] ease-[var(--ease-luxe)] group-hover:scale-105 lg:aspect-auto lg:h-[540px]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
        <p className="eyebrow text-[10px] text-champagne">{count} pieces</p>
        <h3 className="mt-2 text-3xl sm:text-4xl">{collection.name}</h3>
        <p className="mt-1 text-[14px] text-ivory/80">{collection.tagline}</p>
        <span className="mt-4 inline-flex items-center gap-2 border-b border-champagne/70 pb-1 text-[11px] font-medium tracking-[0.22em] uppercase transition-[gap] duration-500 group-hover:gap-4">
          Discover <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}
