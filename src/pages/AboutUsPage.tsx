import { DESIGN_IMAGES } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';

export function AboutUsPage() {
  return (
    <main className="flex-1">
      <section className="bg-surface-container-low py-section lg:py-section-lg border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md text-primary uppercase">Our Story</span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
              Beauty Should Feel Personal, Effortless &amp; Luxurious.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              AURELIA believes that beauty is an expression of individuality. With a thoughtfully curated collection of skincare and makeup essentials, we aim to make every beauty routine feel like a luxurious experience.
            </p>
          </div>
          <div className="lg:col-span-6">
            <SafeImage
              src={DESIGN_IMAGES.brandAtelier}
              alt="AURELIA Atelier"
              className="w-full aspect-[4/3] object-cover rounded-sm border border-outline-variant"
            />
          </div>
        </div>
      </section>

      <section className="py-section bg-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <div className="bg-surface-container-low border border-outline-variant rounded-sm p-8 flex flex-col gap-3">
            <span className="font-label text-label-md text-primary uppercase">Mission</span>
            <h2 className="font-headline text-headline-sm text-on-surface">Everyday Rituals</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              To elevate daily skincare and colour routines into calm, restorative moments of self-care.
            </p>
          </div>
          <div className="bg-surface-container-low border border-outline-variant rounded-sm p-8 flex flex-col gap-3">
            <span className="font-label text-label-md text-primary uppercase">Philosophy</span>
            <h2 className="font-headline text-headline-sm text-on-surface">Skin-First Colour</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Every makeup formula is infused with barrier-supporting botanicals so colour nourishes as it wears.
            </p>
          </div>
          <div className="bg-surface-container-low border border-outline-variant rounded-sm p-8 flex flex-col gap-3">
            <span className="font-label text-label-md text-primary uppercase">Quality</span>
            <h2 className="font-headline text-headline-sm text-on-surface">Conscious Craft</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Dermatologically tested, cruelty-free formulations housed in recyclable frosted glass vessels.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
