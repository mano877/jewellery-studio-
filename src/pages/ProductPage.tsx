import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Gem, RotateCcw, Truck } from 'lucide-react';
import { getCollection, getProduct, lifestyleByCategory, relatedProducts } from '../data/catalog';
import type { Product } from '../data/types';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/format';
import { productEnquiry } from '../lib/whatsapp';
import { usePageTitle } from '../hooks/usePageTitle';
import { Breadcrumbs } from '../components/Layout';
import { ProductGallery } from '../components/ProductGallery';
import { QuantityStepper } from '../components/QuantityStepper';
import { AccordionItem } from '../components/Accordion';
import { ProductGrid } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { Badge, Button, SectionHeading } from '../components/ui';
import { WhatsAppEnquiryButton } from '../components/WhatsApp';
import { NotFoundPage } from './NotFoundPage';

function OptionGroup({ label, options, value, onChange, error }: { label: string; options: string[]; value?: string; onChange: (v: string) => void; error?: string }) {
  return (
    <fieldset>
      <legend className="mb-3 flex w-full justify-between text-[12px] tracking-[0.18em] uppercase">
        <span>
          {label}
          {value && <span className="tracking-normal text-stone normal-case">: {value}</span>}
        </span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={`min-h-11 min-w-11 border px-4 text-[13px] transition-colors duration-300 ${
              value === o ? 'border-ink bg-ink text-ivory' : 'border-line bg-pearl hover:border-ink'
            }`}
          >
            {o}
          </button>
        ))}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-[13px] text-[#9b2c2c]">
          {error}
        </p>
      )}
    </fieldset>
  );
}

function PurchasePanel({ product }: { product: Product }) {
  const { add, open } = useCart();
  const [metal, setMetal] = useState(product.metals[0]);
  const [size, setSize] = useState<string>();
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState<string>();
  const [added, setAdded] = useState(false);
  const collection = getCollection(product.collection);

  const addToBag = () => {
    if (product.sizes && !size) {
      setSizeError('Please select a ring size.');
      return;
    }
    add(product.id, { metal, size, qty });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
    open();
  };

  return (
    <div className="lg:sticky lg:top-28">
      <div className="flex flex-wrap items-center gap-3">
        {collection && (
          <Link to={`/collections/${collection.slug}`} className="eyebrow text-gold-deep hover:text-ink">
            {collection.name} collection
          </Link>
        )}
        {product.isNew && <Badge tone="dark">New</Badge>}
        {product.bestseller && <Badge tone="dark">Bestseller</Badge>}
      </div>
      <h1 className="mt-4 text-[2.6rem] leading-[1.02] sm:text-5xl lg:text-[3.4rem]">{product.name}</h1>
      <p className="mt-3 text-[14px] text-stone">{product.summary}</p>
      <p className="mt-6 font-display text-3xl tabular-nums">{formatPrice(product.price)}</p>
      <p className="mt-6 text-[15px] leading-relaxed text-ink/85">{product.description}</p>

      <div className="mt-8 space-y-7 border-t border-line pt-8">
        {product.metals.length > 1 ? (
          <OptionGroup label="Metal" options={product.metals} value={metal} onChange={setMetal} />
        ) : (
          <p className="text-[12px] tracking-[0.18em] uppercase">
            Metal<span className="tracking-normal text-stone normal-case">: {metal}</span>
          </p>
        )}
        {product.sizes && (
          <OptionGroup
            label="Ring size (US)"
            options={product.sizes}
            value={size}
            error={sizeError}
            onChange={(s) => {
              setSize(s);
              setSizeError(undefined);
            }}
          />
        )}
        <div className="flex gap-3">
          <QuantityStepper value={qty} onChange={setQty} label="Quantity" />
          <Button onClick={addToBag} className="flex-1">
            {added ? (
              <>
                <Check className="h-4 w-4" strokeWidth={1.6} /> Added to bag
              </>
            ) : (
              'Add to bag'
            )}
          </Button>
        </div>
        <WhatsAppEnquiryButton message={productEnquiry(product, { metal, size })} className="w-full">
          Enquire about this piece
        </WhatsAppEnquiryButton>
      </div>

      <ul className="mt-8 grid grid-cols-3 gap-3 border-y border-line py-6 text-center text-[11px] leading-snug text-stone">
        <li className="flex flex-col items-center gap-2">
          <Truck className="h-5 w-5 text-gold-deep" strokeWidth={1.2} /> Insured delivery
        </li>
        <li className="flex flex-col items-center gap-2">
          <RotateCcw className="h-5 w-5 text-gold-deep" strokeWidth={1.2} /> 30-day returns
        </li>
        <li className="flex flex-col items-center gap-2">
          <Gem className="h-5 w-5 text-gold-deep" strokeWidth={1.2} /> Lifetime care
        </li>
      </ul>

      <div className="mt-2">
        <AccordionItem title="Details" defaultOpen>
          <ul className="space-y-2">
            {product.details.map((d) => (
              <li key={d} className="flex gap-3">
                <span aria-hidden className="text-champagne">◆</span>
                {d}
              </li>
            ))}
          </ul>
        </AccordionItem>
        <AccordionItem title="Materials & care">
          Crafted in recycled precious metals with responsibly sourced stones. Store each piece separately in the pouch provided, avoid
          contact with perfume and chlorine, and visit us once a year for a complimentary clean and claw check.
        </AccordionItem>
        <AccordionItem title="Delivery & returns">
          Each piece is made to order and dispatched within 2–3 weeks in our signature presentation box, fully insured and
          signed for. Unworn pieces may be returned within 30 days; engraved and bespoke pieces are final sale.
        </AccordionItem>
      </div>
    </div>
  );
}

export function ProductPage() {
  const { slug = '' } = useParams();
  const product = getProduct(slug);
  usePageTitle(product?.name ?? 'Piece not found');
  if (!product) return <NotFoundPage />;

  const collection = getCollection(product.collection);
  const gallery = [
    { src: product.image, alt: product.name },
    { src: product.image, alt: `${product.name}, close-up detail`, zoom: true },
    { src: lifestyleByCategory[product.category], alt: `${product.category} styled on a model` },
  ];

  return (
    <>
      <section className="container-luxe pt-0 pb-16 sm:pt-8 sm:pb-24">
        <div className="mb-6 hidden sm:block">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              ...(collection ? [{ label: collection.name, to: `/collections/${collection.slug}` }] : []),
              { label: product.name },
            ]}
          />
        </div>
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <ProductGallery images={gallery} />
          {/* key resets selections when navigating between products */}
          <PurchasePanel key={product.id} product={product} />
        </div>
      </section>

      <section className="border-t border-line bg-pearl py-20 sm:py-24">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading eyebrow="You may also love" title="Complete the look" />
          </Reveal>
          <Reveal className="mt-12">
            <ProductGrid products={relatedProducts(product)} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
