import { Link } from 'react-router-dom';
import type { DetailedCartLine } from '../context/cartReducer';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/format';
import { QuantityStepper } from './QuantityStepper';

export function CartLineItem({ line, size = 'sm', onNavigate }: { line: DetailedCartLine; size?: 'sm' | 'lg'; onNavigate?: () => void }) {
  const { setQty, remove } = useCart();
  const { product } = line;
  const options = [line.metal, line.size && `Size ${line.size}`].filter(Boolean).join(' · ');
  const large = size === 'lg';

  return (
    <li className="flex gap-4 py-6 sm:gap-6">
      <Link
        to={`/product/${product.slug}`}
        onClick={onNavigate}
        className={`shrink-0 overflow-hidden bg-ivory-deep ${large ? 'w-28 sm:w-36' : 'w-24'}`}
      >
        <img src={product.image} alt={product.name} width={1000} height={1250} className="aspect-[4/5] h-full w-full object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/product/${product.slug}`}
              onClick={onNavigate}
              className={`font-display leading-tight hover:text-gold-deep ${large ? 'text-2xl' : 'text-xl'}`}
            >
              {product.name}
            </Link>
            {options && <p className="mt-1 text-[13px] text-stone">{options}</p>}
          </div>
          <p className="shrink-0 text-[14px] tabular-nums">{formatPrice(product.price * line.qty)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-4">
          <QuantityStepper size="sm" value={line.qty} onChange={(q) => setQty(line.key, q)} label={`Quantity for ${product.name}`} />
          <button
            type="button"
            onClick={() => remove(line.key)}
            className="text-[11px] tracking-[0.18em] text-stone uppercase underline-offset-4 hover:text-ink hover:underline"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
