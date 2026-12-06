import { getProductById } from '../data/catalog';
import type { Product } from '../data/types';

export interface CartLine {
  /** Unique per product + chosen options, so the same ring in two sizes is two lines. */
  key: string;
  productId: string;
  metal?: string;
  size?: string;
  qty: number;
}

export interface DetailedCartLine extends CartLine {
  product: Product;
}

export type CartAction =
  | { type: 'add'; productId: string; metal?: string; size?: string; qty?: number }
  | { type: 'setQty'; key: string; qty: number }
  | { type: 'remove'; key: string }
  | { type: 'clear' };

export const MAX_QTY = 10;

export function lineKey(productId: string, metal?: string, size?: string): string {
  return [productId, metal ?? '', size ?? ''].join('|');
}

const clampQty = (n: number) => Math.max(1, Math.min(MAX_QTY, Math.floor(n)));

export function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case 'add': {
      const key = lineKey(action.productId, action.metal, action.size);
      const qty = clampQty(action.qty ?? 1);
      const existing = state.find((l) => l.key === key);
      if (existing) {
        return state.map((l) => (l.key === key ? { ...l, qty: clampQty(l.qty + qty) } : l));
      }
      return [...state, { key, productId: action.productId, metal: action.metal, size: action.size, qty }];
    }
    case 'setQty':
      if (action.qty < 1) return state.filter((l) => l.key !== action.key);
      return state.map((l) => (l.key === action.key ? { ...l, qty: clampQty(action.qty) } : l));
    case 'remove':
      return state.filter((l) => l.key !== action.key);
    case 'clear':
      return [];
  }
}

/** Joins lines with their product data, dropping any line whose product no longer exists. */
export function withProducts(lines: CartLine[]): DetailedCartLine[] {
  return lines.flatMap((l) => {
    const product = getProductById(l.productId);
    return product ? [{ ...l, product }] : [];
  });
}

export function cartTotals(lines: DetailedCartLine[]) {
  return {
    count: lines.reduce((n, l) => n + l.qty, 0),
    subtotal: lines.reduce((sum, l) => sum + l.qty * l.product.price, 0),
  };
}

/** Validates data read from storage so a corrupted entry can't break the app. */
export function parseStoredCart(raw: string | null): CartLine[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(
      (l): l is CartLine =>
        typeof l === 'object' &&
        l !== null &&
        typeof l.key === 'string' &&
        typeof l.productId === 'string' &&
        typeof l.qty === 'number' &&
        l.qty >= 1,
    );
  } catch {
    return [];
  }
}
