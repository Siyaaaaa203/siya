import { PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

const BESTSELLER_IDS = ['radiance-serum', 'signature-lip', 'cloud-cream', 'purifying-cleanser'];

export function BestsellersPage() {
  const items = BESTSELLER_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <main className="flex-1">
      <section className="bg-surface-container-low border-b border-outline-variant py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-3">
          <span className="font-label text-label-md text-primary uppercase">Most Loved Icons</span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
            Bestsellers
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
            The signature formulations our community reaches for morning and night.
          </p>
        </div>
      </section>

      <section className="py-section bg-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showBadge
              showQuickView={false}
              showRating
              variant="compact"
            />
          ))}
        </div>
      </section>
    </main>
  );
}
