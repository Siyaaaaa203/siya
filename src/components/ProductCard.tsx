import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Product } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  showBadge?: boolean;
  showSwatches?: boolean;
  showQuickView?: boolean;
  showRating?: boolean;
  variant?: 'default' | 'compact';
}

export function ProductCard({
  product,
  showBadge = false,
  showSwatches = false,
  showQuickView = true,
  showRating = true,
  variant = 'default',
}: ProductCardProps) {
  const { navigate, addToBag, toggleWishlist, isWishlisted } = useStore();
  const [selectedShade, setSelectedShade] = useState(product.shades?.[0]?.name || '');
  const saved = isWishlisted(product.id);

  return (
    <article className="group bg-surface border border-outline-variant rounded-sm p-4 flex flex-col gap-4 h-full hover:border-secondary transition-colors">
      <div className="relative aspect-[3/4] bg-surface-container-low rounded-sm overflow-hidden">
        <button
          type="button"
          onClick={() => navigate('product', { productId: product.id })}
          className="w-full h-full block text-left"
          aria-label={`View ${product.name}`}
        >
          <SafeImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        </button>

        {showBadge && product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-sm font-label text-label-sm uppercase ${
              product.badge === 'New'
                ? 'bg-secondary text-on-secondary'
                : 'bg-primary-container text-on-primary-container'
            }`}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full inline-flex items-center justify-center transition-colors ${
            saved
              ? 'bg-primary text-on-primary'
              : 'bg-surface/90 text-on-surface hover:text-primary'
          }`}
        >
          <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </div>

      <header className="flex flex-col gap-1 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="font-label text-label-sm text-on-surface-variant uppercase truncate">
            {variant === 'compact' ? product.line : product.subcategory}
          </span>
          {showRating && (
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums shrink-0">
              {product.rating.toFixed(1)} ({product.reviews})
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => navigate('product', { productId: product.id })}
          className="text-left"
        >
          <h2 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors">
            {product.name}
          </h2>
        </button>
        <p className="font-body text-body-sm text-on-surface-variant">{product.description}</p>

        {showSwatches && product.shades && product.shades.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {product.shades.map((shade) => {
              const active = selectedShade === shade.name;
              return (
                <button
                  key={shade.name}
                  type="button"
                  onClick={() => setSelectedShade(shade.name)}
                  title={shade.name}
                  aria-label={`Select shade ${shade.name}`}
                  className={`w-5 h-5 rounded-full transition-all ${
                    active ? 'ring-1 ring-offset-2 ring-primary' : 'border border-outline-variant'
                  }`}
                  style={{ backgroundColor: shade.hex }}
                />
              );
            })}
            <span className="font-body text-body-sm text-on-surface-variant ml-1">
              {selectedShade}
            </span>
          </div>
        )}
      </header>

      <div className="flex items-center justify-between">
        <span className="font-title text-title-md text-on-surface tabular-nums">
          ${product.price.toFixed(2)}
        </span>
        {showQuickView && (
          <button
            type="button"
            onClick={() => navigate('product', { productId: product.id })}
            className="font-label text-label-sm text-primary uppercase hover:underline whitespace-nowrap"
          >
            Quick View
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => addToBag(product.id, { shade: selectedShade || undefined })}
        className="w-full py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-on-primary-container transition-colors"
      >
        Add to Bag
      </button>
    </article>
  );
}
