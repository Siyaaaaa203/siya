import { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS, JOURNAL_ARTICLES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './SafeImage';

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        products: PRODUCTS.filter((p) => p.isBestseller).slice(0, 4),
        articles: [],
      };
    }
    return {
      products: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          (p.finishes || []).some((f) => f.toLowerCase().includes(q))
      ).slice(0, 6),
      articles: JOURNAL_ARTICLES.filter(
        (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-charcoal/50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search AURELIA catalog"
        className="w-full max-w-2xl bg-surface border border-outline-variant rounded-sm overflow-hidden max-h-[80vh] flex flex-col"
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-outline-variant">
          <Search className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search serums, lipsticks, skin concerns, or journal essays..."
            className="flex-1 bg-transparent font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex flex-col gap-6">
          <div>
            <p className="font-label text-label-sm text-primary uppercase mb-3">
              {query.trim() ? `Products (${results.products.length})` : 'Popular Rituals'}
            </p>
            {results.products.length === 0 ? (
              <p className="font-body text-body-md text-on-surface-variant py-4">
                No products matched “{query}”. Try searching for “serum”, “lip”, or “dry skin”.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.products.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => navigate('product', { productId: product.id })}
                    className="flex items-center gap-3 p-2.5 rounded-sm border border-outline-variant hover:border-primary text-left transition-colors bg-surface"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-16 object-cover rounded-sm bg-surface-container-low shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-label text-[11px] text-on-surface-variant uppercase truncate">
                        {product.line}
                      </p>
                      <p className="font-headline text-body-lg text-on-surface truncate">
                        {product.name}
                      </p>
                      <p className="font-title text-body-sm text-primary tabular-nums">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {results.articles.length > 0 && (
            <div className="border-t border-outline-variant pt-4">
              <p className="font-label text-label-sm text-primary uppercase mb-2">Beauty Journal</p>
              <div className="flex flex-col gap-2">
                {results.articles.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => navigate('journal')}
                    className="flex items-center justify-between gap-2 py-2 px-3 rounded-sm bg-surface-container-low hover:bg-surface-container text-left transition-colors"
                  >
                    <div>
                      <p className="font-title text-title-md text-on-surface">{article.title}</p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {article.categoryLabel} · {article.readTime}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
