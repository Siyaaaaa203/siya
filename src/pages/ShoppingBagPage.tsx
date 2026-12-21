import { useState, FormEvent } from 'react';
import {
  ArrowLeft,
  ShoppingBag,
  Truck,
  Minus,
  Plus,
  Heart,
  Trash2,
  Lock,
} from 'lucide-react';
import { PRODUCTS, RITUAL_SAMPLES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

const CROSS_SELL_IDS = ['flush-blush', 'purifying-cleanser', 'glass-gloss', 'eye-edit'];

export function ShoppingBagPage() {
  const {
    navigate,
    bag,
    subtotal,
    discountRate,
    discountAmount,
    promoCode,
    shippingCost,
    taxAmount,
    estimatedTotal,
    selectedSamples,
    giftWrap,
    addToBag,
    updateBagQty,
    removeFromBag,
    saveBagItemForLater,
    toggleSample,
    setGiftWrap,
    applyPromoCode,
    clearPromoCode,
  } = useStore();

  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; text: string } | null>(
    promoCode ? { ok: true, text: `Code ${promoCode} applied.` } : null
  );

  const afterDiscount = subtotal - discountAmount;
  const remainingForFree = Math.max(0, 95 - afterDiscount);
  const progressPct = Math.min(100, Math.round((afterDiscount / 95) * 100));

  const crossSells = CROSS_SELL_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = applyPromoCode(promoInput);
    setPromoFeedback({ ok: result.ok, text: result.message });
  };

  return (
    <main className="flex-1">
      {/* Page Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-10">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-label text-label-sm text-on-surface-variant uppercase">
              <button type="button" onClick={() => navigate('home')} className="hover:text-primary transition-colors">
                Home
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-primary">Shopping Bag</span>
            </nav>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
              Your Shopping Bag
            </h1>
          </div>
          <button
            type="button"
            onClick={() => navigate('skincare')}
            className="self-start md:self-auto font-label text-label-lg text-primary hover:underline uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Continue Shopping
          </button>
        </div>
      </section>

      {/* Bag Content */}
      <section className="py-section">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin">
          {bag.length === 0 ? (
            <div className="py-16 text-center max-w-md mx-auto flex flex-col items-center gap-4">
              <ShoppingBag className="w-10 h-10 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="font-headline text-headline-md text-on-surface">
                Your bag is currently empty
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Explore our signature skincare rituals and luminous colour cosmetics to begin your collection.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('skincare')}
                  className="px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-on-primary-container transition-colors"
                >
                  Explore Skincare
                </button>
                <button
                  type="button"
                  onClick={() => navigate('makeup')}
                  className="px-6 py-3 rounded-sm border border-primary text-primary font-label text-label-lg uppercase tracking-wider hover:bg-surface-container-low transition-colors"
                >
                  Explore Makeup
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              {/* Left Column: Items & Samples */}
              <div className="lg:col-span-8 flex flex-col gap-8">
                {/* Complimentary Shipping Meter */}
                <div className="bg-surface-container-low border border-outline-variant rounded-sm p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-body text-body-md text-on-surface">
                      {shippingCost === 0 ? (
                        <>
                          You have unlocked{' '}
                          <strong className="font-semibold text-primary">
                            complimentary luxury shipping
                          </strong>
                          .
                        </>
                      ) : (
                        <>
                          Add{' '}
                          <strong className="font-semibold text-primary tabular-nums">
                            ${remainingForFree.toFixed(2)}
                          </strong>{' '}
                          more for complimentary shipping.
                        </>
                      )}
                    </p>
                    <Truck className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  </div>
                  <div className="w-full h-1.5 bg-outline-variant rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                {/* Bag Items */}
                <div className="divide-y divide-outline-variant border-t border-b border-outline-variant">
                  {bag.map((item) => (
                    <article key={item.key} className="py-6 flex flex-col sm:flex-row gap-6">
                      <button
                        type="button"
                        onClick={() => navigate('product', { productId: item.productId })}
                        className="w-28 sm:w-32 aspect-[3/4] bg-surface-container-low rounded-sm overflow-hidden shrink-0"
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <div className="flex-1 flex flex-col justify-between gap-4">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                          <div className="flex flex-col gap-1">
                            <span className="font-label text-label-sm text-primary uppercase">
                              {item.line} · {item.subcategory}
                            </span>
                            <button
                              type="button"
                              onClick={() => navigate('product', { productId: item.productId })}
                              className="text-left"
                            >
                              <h2 className="font-headline text-headline-sm text-on-surface hover:text-primary transition-colors">
                                {item.name}
                              </h2>
                            </button>
                            <p className="font-body text-body-sm text-on-surface-variant">
                              {item.variantLabel}
                            </p>
                          </div>
                          <p className="font-title text-title-lg text-on-surface tabular-nums">
                            ${(item.price * item.qty).toFixed(2)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="inline-flex items-center border border-outline rounded-sm">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateBagQty(item.key, -1)}
                              className="w-9 h-9 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-10 text-center font-label text-label-lg tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateBagQty(item.key, 1)}
                              className="w-9 h-9 inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center gap-5">
                            <button
                              type="button"
                              onClick={() => saveBagItemForLater(item.key)}
                              className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-variant hover:text-primary uppercase transition-colors"
                            >
                              <Heart className="w-4 h-4" aria-hidden="true" />
                              Save for Later
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFromBag(item.key)}
                              className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant hover:text-error uppercase transition-colors"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Complimentary Ritual Samples */}
                <div className="bg-surface-container-low border border-outline-variant rounded-sm p-6 flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="font-label text-label-md text-primary uppercase">
                        Complimentary Atelier Gift
                      </span>
                      <h2 className="font-headline text-headline-sm text-on-surface">
                        Select Two Deluxe Ritual Samples
                      </h2>
                    </div>
                    <span className="font-label text-label-sm text-on-surface-variant uppercase tabular-nums">
                      {selectedSamples.length} of 2 Selected
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {RITUAL_SAMPLES.map((sample) => {
                      const checked = selectedSamples.includes(sample.id);
                      return (
                        <label
                          key={sample.id}
                          className={`flex items-start gap-3 p-3.5 bg-surface border rounded-sm cursor-pointer transition-colors ${
                            checked ? 'border-primary' : 'border-outline-variant hover:border-outline'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSample(sample.id)}
                            className="mt-0.5 rounded-sm border-outline text-primary accent-primary"
                          />
                          <div className="flex flex-col gap-0.5">
                            <span className="font-title text-title-md text-on-surface">
                              {sample.name}
                            </span>
                            <span className="font-body text-body-sm text-on-surface-variant">
                              {sample.meta}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Order Summary */}
              <aside className="lg:col-span-4 bg-surface-container-low border border-outline-variant rounded-sm p-6 lg:sticky lg:top-28 flex flex-col gap-6">
                <h2 className="font-headline text-headline-md text-on-surface border-b border-outline-variant pb-4">
                  Order Summary
                </h2>

                <form onSubmit={handlePromoSubmit} className="flex flex-col gap-2">
                  <label htmlFor="promo-input" className="font-label text-label-sm text-on-surface uppercase">
                    Promotional Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="promo-input"
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Try AURELIA15"
                      className="flex-1 min-w-0 px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-sm border border-primary text-primary font-label text-label-lg uppercase hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap"
                    >
                      Apply
                    </button>
                  </div>
                  {promoFeedback && (
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={`font-body text-body-sm ${
                          promoFeedback.ok ? 'text-primary' : 'text-error'
                        }`}
                      >
                        {promoFeedback.text}
                      </p>
                      {promoCode && promoFeedback.ok && (
                        <button
                          type="button"
                          onClick={() => {
                            clearPromoCode();
                            setPromoInput('');
                            setPromoFeedback(null);
                          }}
                          className="font-label text-[11px] text-on-surface-variant hover:text-primary uppercase"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  )}
                </form>

                <label className="flex items-start gap-3 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="mt-0.5 rounded-sm border-outline text-primary accent-primary"
                  />
                  <div className="flex flex-col">
                    <span className="font-body text-body-md text-on-surface">
                      Complimentary AURELIA Signature Gift Box
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Cream linen box with lavender silk ribbon
                    </span>
                  </div>
                </label>

                <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant font-body text-body-md">
                  <div className="flex items-center justify-between">
                    <span className="text-on-surface-variant">Subtotal</span>
                    <span className="text-on-surface tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex items-center justify-between text-primary">
                      <span>Privilege Discount ({Math.round(discountRate * 100)}%)</span>
                      <span className="tabular-nums">-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-on-surface-variant">Shipping</span>
                    <span className={shippingCost === 0 ? 'text-primary' : 'text-on-surface tabular-nums'}>
                      {shippingCost === 0 ? 'Complimentary' : `$${shippingCost.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-on-surface-variant">Estimated Tax</span>
                    <span className="text-on-surface tabular-nums">${taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
                    <span className="font-title text-title-lg text-on-surface">Estimated Total</span>
                    <span className="font-headline text-headline-sm text-on-surface tabular-nums">
                      ${estimatedTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('checkout')}
                  className="w-full py-3.5 px-6 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-on-primary-container transition-colors"
                >
                  Proceed to Checkout
                </button>

                <div className="flex items-center justify-center gap-2 text-on-surface-variant">
                  <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-body text-body-sm">
                    Encrypted luxury checkout &amp; 30-day returns
                  </span>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>

      {/* Complete Your Ritual */}
      <section className="py-section bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-primary uppercase">Curated Pairings</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Complete Your Ritual
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {crossSells.map((product) => (
              <article
                key={product.id}
                className="bg-surface border border-outline-variant rounded-sm overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => navigate('product', { productId: product.id })}
                  className="aspect-[3/4] bg-surface-container-low overflow-hidden block w-full"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </button>
                <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                  <div>
                    <span className="font-label text-label-sm text-primary uppercase">
                      {product.category === 'makeup' ? 'Makeup' : 'Skincare'}
                    </span>
                    <h3 className="font-title text-title-md text-on-surface mt-0.5">
                      {product.name}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant tabular-nums mt-1">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToBag(product.id)}
                    className="w-full py-2.5 rounded-sm border border-primary text-primary font-label text-label-lg uppercase hover:bg-primary hover:text-on-primary transition-colors"
                  >
                    Add to Bag
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
