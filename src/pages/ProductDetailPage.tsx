import { useState, useEffect } from 'react';
import { Heart, Minus, Plus, ArrowLeft } from 'lucide-react';
import { getProductById, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

export function ProductDetailPage() {
  const { activeProductId, navigate, addToBag, toggleWishlist, isWishlisted } = useStore();
  const product = getProductById(activeProductId);

  const [activeImage, setActiveImage] = useState(product.gallery[0] || product.image);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedShade, setSelectedShade] = useState(product.shades?.[0]?.name || '');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setActiveImage(product.gallery[0] || product.image);
    setSelectedSize(product.sizes[0]);
    setSelectedShade(product.shades?.[0]?.name || '');
    setQty(1);
  }, [product]);

  const related = PRODUCTS.filter((p) => p.id !== product.id && p.isBestseller).slice(0, 3);
  const saved = isWishlisted(product.id);

  return (
    <main className="flex-1">
      <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin pt-6">
        <button
          type="button"
          onClick={() => navigate(product.category === 'makeup' ? 'makeup' : 'skincare')}
          className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-variant hover:text-primary uppercase transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to {product.category === 'makeup' ? 'Makeup' : 'Skincare'}
        </button>
      </div>

      <section className="py-10 lg:py-16 bg-surface">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="aspect-[3/4] bg-surface-container-low border border-outline-variant rounded-sm overflow-hidden">
              <SafeImage
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.gallery.map((imgUrl, idx) => (
                <button
                  key={`${product.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  className={`aspect-square bg-surface-container-low rounded-sm overflow-hidden border transition-colors ${
                    activeImage === imgUrl ? 'border-primary' : 'border-outline-variant hover:border-outline'
                  }`}
                >
                  <SafeImage
                    src={imgUrl}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-6 flex flex-col gap-6 lg:pl-6 lg:sticky lg:top-28">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-label text-label-md text-primary uppercase">
                {product.line} · {product.subcategory}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {product.rating.toFixed(1)} ★ ({product.reviews} Reviews)
              </span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
                {product.name}
              </h1>
              <button
                type="button"
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                onClick={() => toggleWishlist(product.id)}
                className={`mt-1 w-10 h-10 rounded-full border inline-flex items-center justify-center shrink-0 transition-colors ${
                  saved
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-outline-variant text-on-surface hover:border-primary hover:text-primary'
                }`}
              >
                <Heart className="w-[18px] h-[18px]" fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
              </button>
            </div>

            <p className="font-title text-title-lg text-on-surface tabular-nums">
              ${selectedSize.price.toFixed(2)}
            </p>

            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {product.longDescription}
            </p>

            {/* Shade Selector (when applicable) */}
            {product.shades && product.shades.length > 0 && (
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-on-surface uppercase">
                  Shade · <span className="text-primary">{selectedShade}</span>
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {product.shades.map((shade) => {
                    const active = selectedShade === shade.name;
                    return (
                      <button
                        key={shade.name}
                        type="button"
                        onClick={() => setSelectedShade(shade.name)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border font-label text-label-sm transition-colors ${
                          active
                            ? 'border-primary bg-primary-container text-on-primary-container'
                            : 'border-outline-variant bg-surface text-on-surface hover:border-primary'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-outline-variant"
                          style={{ backgroundColor: shade.hex }}
                        />
                        {shade.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-on-surface uppercase">
                Size · Net Quantity
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {product.sizes.map((size) => {
                  const active = selectedSize.label === size.label;
                  return (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-sm border font-label text-label-sm transition-colors ${
                        active
                          ? 'border-primary bg-primary-container text-on-primary-container'
                          : 'border-outline-variant bg-surface text-on-surface hover:border-primary'
                      }`}
                    >
                      {size.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <div className="inline-flex items-center justify-between border border-outline rounded-sm px-2 py-2 sm:w-32">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 inline-flex items-center justify-center text-on-surface hover:text-primary"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-title text-title-md tabular-nums">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-8 h-8 inline-flex items-center justify-center text-on-surface hover:text-primary"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  addToBag(product.id, {
                    size: selectedSize.label,
                    price: selectedSize.price,
                    shade: selectedShade || undefined,
                    qty,
                  })
                }
                className="flex-1 py-3.5 px-6 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-on-primary-container transition-colors"
              >
                Add to Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  addToBag(product.id, {
                    size: selectedSize.label,
                    price: selectedSize.price,
                    shade: selectedShade || undefined,
                    qty,
                  });
                  navigate('checkout');
                }}
                className="py-3.5 px-6 rounded-sm border border-primary bg-surface text-primary font-label text-label-lg uppercase tracking-wider hover:bg-surface-container-low transition-colors whitespace-nowrap"
              >
                Buy Now
              </button>
            </div>

            {/* Product Details */}
            <div className="border-t border-outline-variant pt-6 flex flex-col gap-5">
              <div>
                <h2 className="font-label text-label-md text-on-surface uppercase mb-1">
                  Key Ingredients &amp; Benefits
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">{product.ingredients}</p>
              </div>
              <div>
                <h2 className="font-label text-label-md text-on-surface uppercase mb-1">
                  Directions for Use
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">{product.directions}</p>
              </div>
              <div>
                <h2 className="font-label text-label-md text-on-surface uppercase mb-1">
                  Skin Compatibility &amp; Warning
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {product.compatibility}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-section bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <h2 className="font-headline text-headline-lg text-on-surface mb-8">
            Complete Your Ritual
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg">
            {related.map((item) => (
              <article
                key={item.id}
                onClick={() => navigate('product', { productId: item.id })}
                className="cursor-pointer group bg-surface border border-outline-variant rounded-sm p-4 flex flex-col gap-3 hover:border-primary transition-colors"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-surface-container-low">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                <span className="font-title text-title-md text-on-surface tabular-nums">
                  ${item.price.toFixed(2)}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
