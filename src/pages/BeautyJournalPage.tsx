import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { JOURNAL_ARTICLES, JournalArticle } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

type FilterId = 'all' | 'skincare' | 'makeup' | 'ingredients';

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Essays' },
  { id: 'skincare', label: 'Skincare Routines' },
  { id: 'makeup', label: 'Makeup Tutorials' },
  { id: 'ingredients', label: 'Ingredient Education' },
];

export function BeautyJournalPage() {
  const { navigate } = useStore();
  const [filter, setFilter] = useState<FilterId>('all');
  const [activeEssay, setActiveEssay] = useState<JournalArticle | null>(null);

  useEffect(() => {
    if (!activeEssay) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEssay(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeEssay]);

  const featured = JOURNAL_ARTICLES.find((a) => a.featured) || JOURNAL_ARTICLES[0];
  const stories = JOURNAL_ARTICLES.filter((a) => !a.featured).filter(
    (a) => filter === 'all' || a.category === filter
  );

  return (
    <main className="flex-1">
      {/* Featured Editorial Hero */}
      <section className="bg-surface-container-low border-b border-outline-variant py-section">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 aspect-[4/3] rounded-sm overflow-hidden bg-surface border border-outline-variant">
            <SafeImage
              src={featured.image}
              alt={featured.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-label text-label-md text-primary uppercase">
              The Beauty Journal · Featured Essay
            </span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
              {featured.title}
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant">{featured.excerpt}</p>
            <div className="flex items-center gap-4 text-on-surface-variant font-label text-label-sm uppercase">
              <span>By {featured.author}</span>
              <span aria-hidden="true">·</span>
              <span>{featured.readTime}</span>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setActiveEssay(featured)}
                className="px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-on-primary-container transition-colors"
              >
                Read Essay
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Stories Grid */}
      <section className="py-section">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant pb-5">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Latest Stories
            </h2>
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-sm uppercase transition-colors whitespace-nowrap ${
                    filter === f.id
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface hover:text-primary'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {stories.map((story) => (
              <article
                key={story.id}
                className="border border-outline-variant rounded-sm overflow-hidden flex flex-col bg-surface"
              >
                <div className="aspect-[4/3] bg-surface-container-low overflow-hidden">
                  <SafeImage
                    src={story.image}
                    alt={story.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-label-sm text-primary uppercase">
                      {story.categoryLabel} · {story.readTime}
                    </span>
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {story.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {story.excerpt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveEssay(story)}
                    className="self-start font-label text-label-lg text-primary uppercase hover:underline"
                  >
                    Read Story
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Essay Reader Modal */}
      {activeEssay && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveEssay(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="essay-title"
            className="bg-surface border border-outline-variant rounded-sm max-w-2xl w-full p-6 sm:p-8 flex flex-col gap-4 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <span className="font-label text-label-sm text-primary uppercase">
                {activeEssay.categoryLabel} · {activeEssay.readTime}
              </span>
              <button
                type="button"
                aria-label="Close essay"
                onClick={() => setActiveEssay(null)}
                className="text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <h3
              id="essay-title"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
            >
              {activeEssay.title}
            </h3>
            <p className="font-label text-label-sm text-on-surface-variant uppercase">
              By {activeEssay.author}
            </p>
            <div className="flex flex-col gap-4 pt-1">
              {activeEssay.body.map((para, idx) => (
                <p
                  key={idx}
                  className="font-body text-body-lg text-on-surface-variant leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
            <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveEssay(null);
                  navigate(activeEssay.category === 'makeup' ? 'makeup' : 'skincare');
                }}
                className="px-5 py-2.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-on-primary-container transition-colors"
              >
                Shop Featured Ritual
              </button>
              <button
                type="button"
                onClick={() => setActiveEssay(null)}
                className="font-label text-label-sm text-on-surface-variant hover:text-primary uppercase"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
