import { cartReducer, cartTotals, lineKey, MAX_QTY, parseStoredCart, withProducts } from '../context/cartReducer';
import { cartEnquiry, whatsappUrl } from '../lib/whatsapp';
import { filterProducts } from '../components/ProductBrowser';
import { products } from '../data/catalog';

describe('cartReducer', () => {
  it('merges identical product + options into one line', () => {
    let s = cartReducer([], { type: 'add', productId: 'lm-01', metal: 'Platinum', size: '6' });
    s = cartReducer(s, { type: 'add', productId: 'lm-01', metal: 'Platinum', size: '6', qty: 2 });
    expect(s).toHaveLength(1);
    expect(s[0].qty).toBe(3);
  });

  it('keeps different sizes as separate lines', () => {
    let s = cartReducer([], { type: 'add', productId: 'lm-01', size: '6' });
    s = cartReducer(s, { type: 'add', productId: 'lm-01', size: '7' });
    expect(s).toHaveLength(2);
  });

  it('clamps quantity and removes a line when set below 1', () => {
    const key = lineKey('hg-04');
    let s = cartReducer([], { type: 'add', productId: 'hg-04', qty: 50 });
    expect(s[0].qty).toBe(MAX_QTY);
    s = cartReducer(s, { type: 'setQty', key, qty: 0 });
    expect(s).toEqual([]);
  });

  it('computes count and subtotal from catalogue prices', () => {
    const s = cartReducer(cartReducer([], { type: 'add', productId: 'hg-04', qty: 2 }), { type: 'add', productId: 'hg-05' });
    expect(cartTotals(withProducts(s))).toEqual({ count: 3, subtotal: 890 * 2 + 760 });
  });

  it('ignores corrupted or unknown stored data', () => {
    expect(parseStoredCart('not json')).toEqual([]);
    expect(parseStoredCart('{"a":1}')).toEqual([]);
    const stored = parseStoredCart(JSON.stringify([{ key: 'x', productId: 'missing', qty: 1 }, { bad: true }]));
    expect(stored).toHaveLength(1);
    expect(withProducts(stored)).toEqual([]);
  });
});

describe('WhatsApp enquiry', () => {
  it('builds an encoded wa.me link listing cart items', () => {
    const lines = withProducts(cartReducer([], { type: 'add', productId: 'ce-03', metal: 'Platinum' }));
    const msg = cartEnquiry(lines, 7200);
    expect(msg).toContain('Océane Sapphire Drop Earrings (Platinum) × 1');
    expect(whatsappUrl(msg)).toMatch(/^https:\/\/wa\.me\/\d+\?text=Hello%2C%20I'd%20like/);
  });
});

describe('filterProducts', () => {
  it('filters by category and price band, then sorts by price', () => {
    const out = filterProducts(products, { category: 'rings', price: '1500-5000', sort: 'price-asc' });
    expect(out.length).toBeGreaterThan(0);
    expect(out.every((p) => p.category === 'rings' && p.price >= 1500 && p.price <= 5000)).toBe(true);
    expect(out.map((p) => p.price)).toEqual([...out.map((p) => p.price)].sort((a, b) => a - b));
  });
});
