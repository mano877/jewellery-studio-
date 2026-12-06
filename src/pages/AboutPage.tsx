import { site } from '../config/site';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageHero } from '../components/Layout';
import { Reveal } from '../components/Reveal';
import { ButtonLink, SectionHeading } from '../components/ui';

const process = [
  { step: '01', title: 'Design', text: 'Every piece begins as a hand drawing in our studio, refined over weeks until the proportions feel inevitable.' },
  { step: '02', title: 'Source', text: 'We select each stone in person and trace it to its origin. Our gold and platinum are 100% recycled.' },
  { step: '03', title: 'Craft', text: 'Five master jewellers carve, cast, set and polish each piece by hand in our atelier.' },
  { step: '04', title: 'Care', text: 'We look after every piece for life, from cleaning and resizing to regular claw checks.' },
];

const values = [
  { title: 'Restraint', text: 'We design fewer pieces and design them better. Nothing is added that does not earn its place.' },
  { title: 'Provenance', text: 'Every material has a story we can tell you: where it came from, and who touched it along the way.' },
  { title: 'Permanence', text: 'We make jewellery that outlives trends and is handed down with the memories it gathers.' },
];

export function AboutPage() {
  usePageTitle('Our story');
  return (
    <>
      <PageHero
        eyebrow="Our Studio"
        title={
          <>
            Jewellery with <em className="text-champagne">a memory</em>
          </>
        }
        intro={`Founded in ${site.founded}, ${site.name} began with a single workbench and a belief that fine jewellery should be made slowly, honestly and to last.`}
        image="/images/editorial/layered.webp"
      />

      <section className="container-luxe grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="Our story"
            title="From a single bench to a dedicated studio"
            intro="Our very first commission, an engagement ring set with a recycled family diamond, still defines how we work: listening first, then making something that could only belong to you."
          />
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-stone">
            Today our atelier is home to a small team of master jewellers, gemmologists and designers who share that same
            patience. We still make every piece to order, and we still know every client by name.
          </p>
        </Reveal>
        <Reveal delay={120} className="grid grid-cols-2 gap-3 sm:gap-5">
          <img src="/images/editorial/gemstones.webp" alt="Gold rings set with coloured gemstones" loading="lazy" className="aspect-[3/4] w-full object-cover" />
          <img src="/images/editorial/ear.webp" alt="A model wearing a gold earring and chain" loading="lazy" className="mt-10 aspect-[3/4] w-full object-cover sm:mt-16" />
        </Reveal>
      </section>

      <section className="bg-ink py-20 text-ivory sm:py-28">
        <div className="container-luxe">
          <Reveal>
            <SectionHeading tone="light" eyebrow="How we work" title="Four steps, no shortcuts" />
          </Reveal>
          <ol className="mt-14 grid gap-px overflow-hidden bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 100} className="bg-ink p-8 sm:p-10">
                <span className="font-display text-5xl text-champagne">{p.step}</span>
                <h3 className="mt-6 text-3xl">{p.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ivory/70">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-luxe py-20 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow="What we believe" title="Our values" />
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-12">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 100} className="border-t border-champagne pt-8 text-center md:text-left">
              <h3 className="text-3xl italic">{v.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-stone">{v.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/shop">Explore the collection</ButtonLink>
          <ButtonLink to="/contact" variant="outline">
            Visit the salon
          </ButtonLink>
        </Reveal>
      </section>
    </>
  );
}
