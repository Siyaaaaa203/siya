import { useState, useMemo } from 'react';
import { DESIGN_IMAGES, PRODUCTS } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';

const FINISH_FILTERS = ['all', 'Matte', 'Satin', 'Dewy', 'Glossy'];

export function MakeupPage() {
  const [activeFinish, setActiveFinish] = useState('all');

  const items = useMemo(() => {
    const makeupProducts = PRODUCTS.filter(
      (p) => p.category === 'makeup' && p.id !== 'final-mist'
    );
    if (activeFinish === 'all') return makeupProducts;
    return makeupProducts.filter((p) => (p.finishes || []).includes(activeFinish));
  }, [activeFinish]);

  return (
    <main className="flex-1">
      <section className="bg-surface-container-low border-b border-outline-variant py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="font-label text-label-md text-primary uppercase">AURELIA COLOUR</span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
              The Makeup Collection
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              Weightless mineral pigments and serum-infused colour designed to enhance natural radiance in matte, satin, dewy, and glossy finishes.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/9] rounded-sm overflow-hidden border border-outline-variant">
              <SafeImage
                src={DESIGN_IMAGES.catMakeup}
                alt="AURELIA COLOUR makeup collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 border-b border-outline-variant bg-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {FINISH_FILTERS.map((finish) => {
              const active = activeFinish === finish;
              return (
                <button
                  key={finish}
                  type="button"
                  onClick={() => setActiveFinish(finish)}
                  className={`px-4 py-2 rounded-full font-label text-label-sm uppercase transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary'
                  }`}
                >
                  {finish === 'all' ? 'All Finishes' : finish}
                </button>
              );
            })}
          </div>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            Showing {items.length} Signature Essential{items.length === 1 ? '' : 's'}
          </span>
        </div>
      </section>

      <section className="py-section bg-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showSwatches
              showQuickView
              showRating
            />
          ))}
        </div>
      </section>
    </main>
  );
}
