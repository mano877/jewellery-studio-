import { Gem, HandHeart, Recycle, ShieldCheck } from 'lucide-react';
import { bestsellers, collections, products } from '../data/catalog';
import { site } from '../config/site';
import { CollectionCard } from '../components/CollectionCard';
import { ProductGrid } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { ButtonLink, SectionHeading, TextLink } from '../components/ui';
import { WhatsAppEnquiryButton } from '../components/WhatsApp';
import { formatPrice } from '../lib/format';

function Hero() {
  const featured = products.find((p) => p.slug === 'lumiere-halo-pendant')!;
  return (
    <section className="relative overflow-hidden">
      <div className="grid lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.05fr_1fr]">
        {/* Image first on mobile so the photography leads. */}
        <div className="relative order-first lg:order-last">
          <img
            src="/images/editorial/hero.webp"
            alt="A model wearing a fine gold pendant necklace"
            width={1400}
            height={1750}
            fetchPriority="high"
            className="h-[46svh] min-h-[300px] w-full object-cover object-[50%_30%] sm:h-[58svh] lg:absolute lg:inset-0 lg:h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ivory/30 to-transparent lg:hidden" />
          {/* Floating product tag */}
          <div className="absolute bottom-4 left-4 hidden animate-fade-in bg-pearl/90 p-4 backdrop-blur-md [animation-delay:600ms] sm:flex sm:items-center sm:gap-4 lg:bottom-8 lg:left-8">
            <img src={featured.image} alt="" className="h-16 w-14 object-cover" />
            <div>
              <p className="eyebrow text-[9px] text-gold-deep">Featured</p>
              <p className="font-display text-lg leading-tight">{featured.name}</p>
              <p className="text-[12px] text-stone">{formatPrice(featured.price)}</p>
            </div>
          </div>
        </div>

        <div className="container-luxe flex items-center py-10 sm:py-16 lg:py-20 lg:pr-16 lg:pl-[max(3rem,calc((100vw-1320px)/2+3rem))]">
          <div className="max-w-xl">
            <p className="eyebrow flex animate-fade-in items-center gap-3 text-gold-deep">
              <span className="hairline w-8" /> {site.tagline}
            </p>
            <h1 className="mt-6 animate-fade-in text-[3.25rem] leading-[0.98] [animation-delay:120ms] sm:text-7xl lg:text-[5.5rem]">
              Light, held
              <br />
              <em className="font-normal text-gold-deep">forever.</em>
            </h1>
            <p className="mt-6 max-w-md animate-fade-in text-[15px] leading-relaxed text-stone [animation-delay:240ms] sm:text-base">
              Fine jewellery handcrafted in recycled gold and responsibly sourced stones, designed in our atelier to
              be worn every day and treasured for generations.
            </p>
            <div className="mt-9 flex animate-fade-in flex-col gap-3 [animation-delay:360ms] sm:flex-row">
              <ButtonLink to="/shop">Shop the collection</ButtonLink>
              <ButtonLink to="/about" variant="outline">
                Discover our story
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const promises = [
  'Recycled 18k gold',
  'Conflict-free diamonds',
  'Handcrafted in our atelier',
  'Lifetime care & cleaning',
  'Insured worldwide delivery',
  'Complimentary engraving',
];

function PromiseMarquee() {
  const items = [...promises, ...promises];
  return (
    <div className="overflow-hidden border-y border-line bg-pearl py-4" aria-label="Our promises">
      <ul className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {items.map((p, i) => (
          <li key={i} aria-hidden={i >= promises.length} className="flex items-center gap-10 text-[11px] tracking-[0.26em] whitespace-nowrap text-stone uppercase">
            {p}
            <span className="text-champagne">◆</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FeaturedCollections() {
  // Asymmetric editorial rhythm on desktop: wide/narrow, then narrow/wide.
  const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];
  return (
    <section className="container-luxe py-20 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Collections"
          title="Four stories, told in gold"
          intro="From diamonds that hold the light to heirloom gold sculpted by hand, each collection is designed around a single idea."
        />
      </Reveal>
      <div className="mt-12 grid gap-3 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
        {collections.map((c, i) => (
          <Reveal key={c.slug} delay={(i % 2) * 120} className={spans[i]}>
            <CollectionCard collection={c} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function BestSellers() {
  return (
    <section className="bg-pearl py-20 sm:py-28">
      <div className="container-luxe">
        <Reveal className="flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading align="left" eyebrow="Most loved" title="Best sellers" />
          <div className="hidden sm:block">
            <TextLink to="/shop?sort=bestsellers">View all pieces</TextLink>
          </div>
        </Reveal>
        <Reveal className="mt-12 sm:mt-14">
          <ProductGrid products={bestsellers.slice(0, 8)} hideBadges />
        </Reveal>
        <div className="mt-12 text-center sm:hidden">
          <ButtonLink to="/shop" variant="outline">
            View all pieces
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function AtelierStory() {
  const stats = [
    { value: '1,200+', label: 'hours to master our pavé' },
    { value: '100%', label: 'recycled gold & platinum' },
    { value: String(new Date().getFullYear() - site.founded), label: 'years at the bench' },
  ];
  return (
    <section id="atelier" className="overflow-hidden bg-ink text-ivory">
      <div className="grid lg:grid-cols-2">
        <Reveal className="relative min-h-[420px] lg:min-h-[640px]">
          <img src="/images/editorial/portrait.webp" alt="A client trying on a gold ring and pendant" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </Reveal>
        <div className="flex items-center px-5 py-16 sm:px-12 sm:py-20 lg:px-20">
          <Reveal className="max-w-lg">
            <SectionHeading
              align="left"
              tone="light"
              eyebrow="The Atelier"
              title={
                <>
                  Made slowly, <em className="text-champagne">by hand</em>
                </>
              }
              intro="Every piece we make passes through the hands of five master jewellers, from the first wax model to the final polish. We work only with recycled precious metals and stones traced to their origin."
            />
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-ivory/15 pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl text-champagne sm:text-4xl">{s.value}</dd>
                  <dd className="mt-1 text-[12px] leading-snug text-ivory/65">{s.label}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <ButtonLink to="/about" variant="ghost-light">
                Our story
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const services = [
  { icon: Gem, title: 'Certified stones', text: 'Every diamond over 0.5 ct is independently graded and delivered with its certificate.' },
  { icon: Recycle, title: 'Responsible gold', text: 'We cast only in recycled 18k gold and platinum, refined to the highest standard.' },
  { icon: HandHeart, title: 'Lifetime care', text: 'Complimentary cleaning, polishing and claw checks for as long as you own the piece.' },
  { icon: ShieldCheck, title: 'Insured delivery', text: 'Fully insured, signature-on-delivery shipping to over 60 countries.' },
];

function Services() {
  return (
    <section className="container-luxe py-20 sm:py-24">
      <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {services.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 90} className="flex flex-col items-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-champagne/60 text-gold-deep">
              <s.icon className="h-6 w-6" strokeWidth={1.2} />
            </span>
            <h3 className="mt-5 text-2xl">{s.title}</h3>
            <p className="mt-2 max-w-[260px] text-[14px] leading-relaxed text-stone">{s.text}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

const testimonials = [
  { quote: 'The Étoile ring is even more beautiful in person. The team guided us through every detail of the stone.', name: 'Amara O.', city: 'Lagos' },
  { quote: 'My Perle de Lune strand arrived in the most exquisite box. It already feels like an heirloom.', name: 'Sofia L.', city: 'Milan' },
  { quote: 'They resized our Eterna bands in days and engraved them by hand. Impeccable service from start to finish.', name: 'Daniel & Wei', city: 'Singapore' },
];

function Testimonials() {
  return (
    <section className="border-t border-line bg-ivory-deep/60 py-20 sm:py-28">
      <div className="container-luxe">
        <Reveal>
          <SectionHeading eyebrow="Client stories" title="Words from our clients" />
        </Reveal>
        <ul className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:mx-0 sm:mt-16 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 100} className="w-[85%] shrink-0 snap-center sm:w-auto">
              <figure className="flex h-full flex-col bg-pearl p-8 sm:p-10">
                <span aria-hidden className="font-display text-6xl leading-none text-champagne">
                  “
                </span>
                <blockquote className="mt-2 flex-1 font-display text-[22px] leading-snug italic">{t.quote}</blockquote>
                <figcaption className="mt-8 text-[11px] tracking-[0.22em] text-stone uppercase">
                  {t.name} · {t.city}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-center text-[12px] text-stone">Testimonials are illustrative and written for this demo.</p>
      </div>
    </section>
  );
}

function AppointmentCta() {
  return (
    <section className="relative overflow-hidden bg-ink text-ivory">
      <img src="/images/editorial/pendants.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 to-ink/80" />
      <Reveal className="container-luxe relative flex flex-col items-center py-24 text-center sm:py-32">
        <SectionHeading
          tone="light"
          eyebrow="Private appointments"
          title="Bespoke, by invitation"
          intro="Visit our salon or speak with an advisor from anywhere in the world to create something entirely your own."
        />
        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink to="/contact" variant="gold">
            Book an appointment
          </ButtonLink>
          <WhatsAppEnquiryButton variant="ghost-light" message="Hello, I'd like to discuss a bespoke commission.">
            Message us
          </WhatsAppEnquiryButton>
        </div>
      </Reveal>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <PromiseMarquee />
      <FeaturedCollections />
      <BestSellers />
      <AtelierStory />
      <Services />
      <Testimonials />
      <AppointmentCta />
    </>
  );
}
