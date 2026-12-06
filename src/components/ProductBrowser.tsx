import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import type { Category, Product } from '../data/types';
import { categories } from '../data/catalog';
import { ProductGrid } from './ProductCard';
import { Button } from './ui';

export const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'bestsellers', label: 'Best sellers' },
  { value: 'new', label: 'New arrivals' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
] as const;

export const priceBands = [
  { value: 'under-1500', label: 'Under $1,500', test: (p: number) => p < 1500 },
  { value: '1500-5000', label: '$1,500 – $5,000', test: (p: number) => p >= 1500 && p <= 5000 },
  { value: 'over-5000', label: 'Over $5,000', test: (p: number) => p > 5000 },
] as const;

type Sort = (typeof sortOptions)[number]['value'];

/** Pure filtering/sorting so it can be unit tested. */
export function filterProducts(list: Product[], opts: { category?: string | null; price?: string | null; sort?: string | null }) {
  let out = list;
  if (opts.category) out = out.filter((p) => p.category === opts.category);
  const band = priceBands.find((b) => b.value === opts.price);
  if (band) out = out.filter((p) => band.test(p.price));
  const sort = (opts.sort ?? 'featured') as Sort;
  const sorted = [...out];
  if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  if (sort === 'bestsellers') sorted.sort((a, b) => Number(!!b.bestseller) - Number(!!a.bestseller));
  if (sort === 'new') sorted.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
  return sorted;
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`h-10 shrink-0 border px-4 text-[11px] font-medium tracking-[0.18em] whitespace-nowrap uppercase transition-colors duration-300 ${
        active ? 'border-ink bg-ink text-ivory' : 'border-line bg-pearl text-ink hover:border-ink'
      }`}
    >
      {children}
    </button>
  );
}

export function ProductBrowser({ products, showCategories = true }: { products: Product[]; showCategories?: boolean }) {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') as Category | null;
  const price = params.get('price');
  const sort = params.get('sort') ?? 'featured';

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const results = useMemo(() => filterProducts(products, { category, price, sort }), [products, category, price, sort]);
  const availableCategories = categories.filter((c) => products.some((p) => p.category === c.slug));

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {showCategories && (
            <>
              <Chip active={!category} onClick={() => update('category', null)}>
                All
              </Chip>
              {availableCategories.map((c) => (
                <Chip key={c.slug} active={category === c.slug} onClick={() => update('category', category === c.slug ? null : c.slug)}>
                  {c.label}
                </Chip>
              ))}
              <span aria-hidden className="mx-1 w-px shrink-0 self-stretch bg-line" />
            </>
          )}
          {priceBands.map((b) => (
            <Chip key={b.value} active={price === b.value} onClick={() => update('price', price === b.value ? null : b.value)}>
              {b.label}
            </Chip>
          ))}
        </div>
        <div className="flex items-center justify-between gap-4 lg:justify-end">
          <p className="text-[13px] text-stone" aria-live="polite">
            {results.length} {results.length === 1 ? 'piece' : 'pieces'}
          </p>
          <label className="relative flex items-center gap-2 text-[13px]">
            <span className="text-stone">Sort</span>
            <select
              value={sort}
              onChange={(e) => update('sort', e.target.value === 'featured' ? null : e.target.value)}
              className="h-10 cursor-pointer appearance-none border border-line bg-pearl py-0 pr-9 pl-3 text-[13px] focus:border-ink focus:outline-none"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-3 h-4 w-4 text-stone" strokeWidth={1.5} />
          </label>
        </div>
      </div>

      <div className="mt-10 sm:mt-12">
        {results.length ? (
          <ProductGrid products={results} priorityCount={4} />
        ) : (
          <div className="flex flex-col items-center gap-5 py-20 text-center">
            <p className="font-display text-3xl">No pieces match these filters</p>
            <Button variant="outline" onClick={() => setParams({}, { replace: true })}>
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
