import { ArrowRight } from 'lucide-react';
import { DESIGN_IMAGES, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';

export function HomePage() {
  const { navigate } = useStore();
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);

  return (
    <main className="flex-1">
      {/* Hero Campaign */}
      <section className="bg-surface-container-low border-b border-outline-variant py-12 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md text-primary uppercase">
              Silk Radiance Collection · 2026
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
              The Art of Everyday Beauty.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              Clinical-grade botanical skincare and serum-infused colour cosmetics crafted to turn daily routines into calm, luminous rituals.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('skincare')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-on-primary-container transition-colors whitespace-nowrap"
              >
                Explore Skincare
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('makeup')}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-sm border border-primary text-primary font-label text-label-lg uppercase tracking-wider hover:bg-surface transition-colors whitespace-nowrap"
              >
                Shop Makeup
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-outline-variant bg-surface">
              <SafeImage
                src={DESIGN_IMAGES.brandAtelier}
                alt="AURELIA luxury skincare and colour collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Most Loved Bestsellers */}
      <section className="py-section bg-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-outline-variant pb-5">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md text-primary uppercase">Most Loved Icons</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Signature Bestsellers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('bestsellers')}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 font-label text-label-lg text-primary uppercase hover:underline whitespace-nowrap"
            >
              View All Bestsellers
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {bestsellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showBadge
                showQuickView={false}
                variant="compact"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Category Duo */}
      <section className="py-section bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          <article className="group bg-surface border border-outline-variant rounded-sm overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() => navigate('skincare')}
              className="aspect-[16/9] overflow-hidden bg-surface-container-low block w-full"
            >
              <SafeImage
                src={DESIGN_IMAGES.catSkincare}
                alt="AURELIA SKIN collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </button>
            <div className="p-8 flex flex-col gap-3 flex-1 justify-between">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-primary uppercase">AURELIA SKIN</span>
                <h2 className="font-headline text-headline-md text-on-surface">Skincare Rituals</h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Gentle, clinical-grade botanical formulations crafted to cleanse, hydrate, and protect every skin type.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('skincare')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-lg text-primary uppercase hover:underline pt-2"
              >
                Explore 8 Essentials
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          <article className="group bg-surface border border-outline-variant rounded-sm overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() => navigate('makeup')}
              className="aspect-[16/9] overflow-hidden bg-surface-container-low block w-full"
            >
              <SafeImage
                src={DESIGN_IMAGES.catMakeup}
                alt="AURELIA COLOUR collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </button>
            <div className="p-8 flex flex-col gap-3 flex-1 justify-between">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-primary uppercase">AURELIA COLOUR</span>
                <h2 className="font-headline text-headline-md text-on-surface">The Makeup Collection</h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Weightless mineral pigments and serum-infused colour designed to enhance natural radiance.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('makeup')}
                className="self-start inline-flex items-center gap-1.5 font-label text-label-lg text-primary uppercase hover:underline pt-2"
              >
                Shop 6 Signatures
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Beauty Journal Feature */}
      <section className="py-section bg-surface border-t border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 aspect-[4/3] rounded-sm overflow-hidden border border-outline-variant bg-surface-container-low">
            <SafeImage
              src={DESIGN_IMAGES.journalRitual}
              alt="The Architecture of the Evening Glow"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-4 lg:pl-4">
            <span className="font-label text-label-md text-primary uppercase">
              The Beauty Journal · Featured Essay
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
              The Architecture of the Evening Glow
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant">
              Why layering botanical peptides beneath a breathable ceramide cream transforms overnight barrier recovery—and how to prepare your skin for effortless morning makeup.
            </p>
            <div className="flex items-center gap-3 font-label text-label-sm text-on-surface-variant uppercase">
              <span>By Élodie Vance</span>
              <span aria-hidden="true">·</span>
              <span>6 Min Read</span>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('journal')}
                className="inline-flex items-center justify-center px-6 py-3 rounded-sm border border-primary text-primary font-label text-label-lg uppercase tracking-wider hover:bg-primary hover:text-on-primary transition-colors"
              >
                Read the Journal
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
