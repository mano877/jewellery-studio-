import { usePageTitle } from '../hooks/usePageTitle';
import { ButtonLink } from '../components/ui';
import { DiamondMark } from '../components/Logo';

export function NotFoundPage() {
  usePageTitle('Page not found');
  return (
    <section className="container-luxe flex flex-col items-center py-28 text-center sm:py-36">
      <DiamondMark className="h-10 w-10 text-champagne" />
      <p className="eyebrow mt-6 text-gold-deep">Error 404</p>
      <h1 className="mt-4 text-5xl sm:text-6xl">This page has been misplaced</h1>
      <p className="mt-4 max-w-md text-[15px] text-stone">Unlike our jewellery, some things aren't made to last. Let us guide you back.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink to="/">Return home</ButtonLink>
        <ButtonLink to="/shop" variant="outline">
          Shop all jewellery
        </ButtonLink>
      </div>
    </section>
  );
}
