import { useState, useMemo } from 'react';
import { DESIGN_IMAGES, PRODUCTS } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';

const SKIN_FILTERS = [
  { id: 'all', label: 'All (8)' },
  { id: 'Dry skin', label: 'Dry Skin' },
  { id: 'Oily skin', label: 'Oily Skin' },
  { id: 'Combination skin', label: 'Combination' },
  { id: 'Sensitive skin', label: 'Sensitive' },
  { id: 'Dullness', label: 'Dullness' },
  { id: 'Fine lines', label: 'Fine Lines' },
];

type SortMode = 'popular' | 'newest' | 'price-asc' | 'price-desc';

export function SkincarePage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState<SortMode>('popular');

  const items = useMemo(() => {
    const base = PRODUCTS.filter((p) => p.category === 'skincare').filter(
      (p) => activeFilter === 'all' || p.tags.includes(activeFilter)
    );
    return [...base].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
      return b.popularity - a.popularity;
    });
  }, [activeFilter, sortBy]);

  return (
    <main className="flex-1">
      <section className="bg-surface-container-low border-b border-outline-variant py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="font-label text-label-md text-primary uppercase">AURELIA SKIN</span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
              Skincare Rituals
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              Gentle, clinical-grade botanical formulations crafted to cleanse, hydrate, and protect every skin type.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/9] rounded-sm overflow-hidden border border-outline-variant">
              <SafeImage
                src={DESIGN_IMAGES.catSkincare}
                alt="AURELIA SKIN collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 border-b border-outline-variant bg-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {SKIN_FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-sm uppercase transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label htmlFor="skin-sort" className="font-label text-label-sm text-on-surface-variant uppercase">
              Sort by
            </label>
            <select
              id="skin-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="bg-surface border border-outline rounded-sm px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none"
            >
              <option value="popular">Popularity</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      <section className="py-section bg-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} showQuickView showRating />
          ))}
        </div>
      </section>
    </main>
  );
}
