import { site } from '../config/site';
import type { Product } from '../data/types';
import type { DetailedCartLine } from '../context/cartReducer';
import { formatPrice } from './format';

export function whatsappUrl(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function productEnquiry(product: Product, options?: { metal?: string; size?: string }): string {
  const lines = [
    `Hello, I'd like to enquire about the ${product.name} (${formatPrice(product.price)}).`,
  ];
  const chosen = [options?.metal, options?.size && `size ${options.size}`].filter(Boolean);
  if (chosen.length) lines.push(`Preferred: ${chosen.join(', ')}.`);
  lines.push('Could you share availability and delivery details?');
  return lines.join('\n');
}

export function cartEnquiry(lines: DetailedCartLine[], subtotal: number): string {
  const items = lines.map((l) => {
    const opts = [l.metal, l.size && `size ${l.size}`].filter(Boolean).join(', ');
    return `• ${l.product.name}${opts ? ` (${opts})` : ''} × ${l.qty}: ${formatPrice(l.product.price * l.qty)}`;
  });
  return [
    "Hello, I'd like to enquire about the following pieces:",
    ...items,
    `Subtotal: ${formatPrice(subtotal)}`,
    'Could you confirm availability and next steps?',
  ].join('\n');
}
