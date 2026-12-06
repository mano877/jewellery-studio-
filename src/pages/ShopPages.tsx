import { Navigate, useParams } from 'react-router-dom';
import { collections, getCollection, productsInCollection, products } from '../data/catalog';
import { Breadcrumbs, PageHero } from '../components/Layout';
import { CollectionCard } from '../components/CollectionCard';
import { ProductBrowser } from '../components/ProductBrowser';
import { Reveal } from '../components/Reveal';
import { usePageTitle } from '../hooks/usePageTitle';

export function ShopPage() {
  usePageTitle('Shop all jewellery');
  return (
    <>
      <PageHero
        eyebrow="The collection"
        title="Shop all jewellery"
        intro="Rings, necklaces, earrings and bracelets, each handcrafted to order in our atelier."
      />
      <section className="container-luxe py-10 sm:py-14">
        <ProductBrowser products={products} />
      </section>
    </>
  );
}

export function CollectionsIndexPage() {
  usePageTitle('Collections');
  return (
    <>
      <PageHero eyebrow="Collections" title="Our collections" intro="Four distinct worlds, united by an obsession with light, proportion and craft." />
      <section className="container-luxe grid gap-3 py-12 sm:grid-cols-2 sm:gap-5 sm:py-16">
        {collections.map((c, i) => (
          <Reveal key={c.slug} delay={(i % 2) * 120}>
            <CollectionCard collection={c} />
          </Reveal>
        ))}
      </section>
    </>
  );
}

export function CollectionPage() {
  const { slug = '' } = useParams();
  const collection = getCollection(slug);
  usePageTitle(collection ? `${collection.name} collection` : 'Collection');
  if (!collection) return <Navigate to="/collections" replace />;

  return (
    <>
      <PageHero eyebrow="Collection" title={collection.name} intro={collection.description} image={collection.image} />
      <section className="container-luxe py-10 sm:py-14">
        <div className="mb-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Collections', to: '/collections' }, { label: collection.name }]} />
        </div>
        <ProductBrowser products={productsInCollection(collection.slug)} />
      </section>
    </>
  );
}
