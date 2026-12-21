import { useState, useEffect, FormEvent } from 'react';
import { Trash2 } from 'lucide-react';
import { PRODUCTS, AccountTab } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

export function MyAccountPage() {
  const {
    navigate,
    activeAccountTab,
    orders,
    addresses,
    addAddress,
    wishlistIds,
    toggleWishlist,
    addToBag,
    returns,
    submitReturn,
  } = useStore();

  const [tab, setTab] = useState<AccountTab>(activeAccountTab);
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState('');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('');

  const [retOrder, setRetOrder] = useState(orders[0]?.id || '#AUR-2026-8419');
  const [retReason, setRetReason] = useState('Shade exchange requested');
  const [lastReturnId, setLastReturnId] = useState<string | null>(null);

  useEffect(() => {
    setTab(activeAccountTab);
  }, [activeAccountTab]);

  const wishlistProducts = wishlistIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const latestOrder = orders[0];
  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  const handleAddAddress = (e: FormEvent) => {
    e.preventDefault();
    if (!addrLabel.trim() || !addrStreet.trim() || !addrCity.trim()) return;
    addAddress({
      label: addrLabel.trim(),
      recipient: 'Camille Laurent',
      street: addrStreet.trim(),
      cityStateZip: addrCity.trim(),
    });
    setAddrLabel('');
    setAddrStreet('');
    setAddrCity('');
    setShowAddrForm(false);
  };

  const handleReturnSubmit = (e: FormEvent) => {
    e.preventDefault();
    const record = submitReturn(retOrder, retReason);
    setLastReturnId(record.id);
  };

  const TABS: { id: AccountTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'orders', label: 'Orders & Tracking' },
    { id: 'addresses', label: 'Saved Addresses' },
    { id: 'wishlist', label: `Wishlist (${wishlistProducts.length})` },
    { id: 'returns', label: 'Returns & Refunds' },
  ];

  return (
    <main className="flex-1">
      {/* Account Hero */}
      <section className="bg-surface-container-low border-b border-outline-variant py-10">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-primary uppercase">
              AURELIA Privé Member
            </span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
              Welcome Back, Camille
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              camille.laurent@example.com · Member since 2024
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="self-start sm:self-auto font-label text-label-lg text-on-surface-variant hover:text-primary uppercase"
          >
            Sign Out
          </button>
        </div>
      </section>

      {/* Dashboard */}
      <section className="py-section">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Sidebar Nav */}
          <aside className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`text-left px-4 py-3 rounded-sm font-label text-label-lg uppercase whitespace-nowrap transition-colors ${
                  tab === item.id
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low text-on-surface hover:text-primary'
                }`}
              >
                {item.label}
              </button>
            ))}
          </aside>

          {/* Main Panels */}
          <div className="lg:col-span-9">
            {tab === 'overview' && (
              <div className="flex flex-col gap-8">
                {latestOrder && (
                  <div className="bg-surface-container-low border border-outline-variant rounded-sm p-6 flex flex-col gap-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="font-label text-label-sm text-primary uppercase">
                          Latest Order · {latestOrder.id}
                        </span>
                        <h2 className="font-headline text-headline-sm text-on-surface mt-0.5">
                          {latestOrder.status} · {latestOrder.estimatedArrival}
                        </h2>
                      </div>
                      <span className="font-title text-title-md text-on-surface tabular-nums">
                        ${latestOrder.total.toFixed(2)}
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-2 pt-2">
                      {['Ordered', 'Packed', 'In Transit', 'Delivered'].map((stage, idx) => {
                        const activeSteps =
                          latestOrder.status === 'Delivered'
                            ? 4
                            : latestOrder.status === 'In Transit'
                            ? 3
                            : 2;
                        const active = idx < activeSteps;
                        return (
                          <div key={stage} className="flex flex-col gap-1.5">
                            <div
                              className={`h-1.5 rounded-full ${
                                active ? 'bg-primary' : 'bg-outline-variant'
                              }`}
                            />
                            <span
                              className={`font-label text-label-sm uppercase ${
                                active ? 'text-primary' : 'text-on-surface-variant'
                              }`}
                            >
                              {stage}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-outline-variant rounded-sm p-6 flex flex-col gap-3">
                    <span className="font-label text-label-sm text-primary uppercase">
                      Profile Details
                    </span>
                    <p className="font-title text-title-lg text-on-surface">Camille Laurent</p>
                    <p className="font-body text-body-md text-on-surface-variant">
                      camille.laurent@example.com
                      <br />
                      +1 (212) 555-0182
                    </p>
                    <p className="font-body text-body-sm text-primary pt-1">
                      Skin Profile: Combination · Radiance Focus
                    </p>
                  </div>

                  {defaultAddr && (
                    <div className="border border-outline-variant rounded-sm p-6 flex flex-col gap-3">
                      <span className="font-label text-label-sm text-primary uppercase">
                        Default Address
                      </span>
                      <p className="font-title text-title-lg text-on-surface">
                        {defaultAddr.label}
                      </p>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {defaultAddr.street}
                        <br />
                        {defaultAddr.cityStateZip}, United States
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'orders' && (
              <div className="flex flex-col gap-6">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Order History &amp; Tracking
                </h2>
                <div className="flex flex-col gap-4">
                  {orders.map((order) => (
                    <article
                      key={order.id}
                      className="border border-outline-variant rounded-sm p-6 flex flex-col gap-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-4">
                        <div>
                          <p className="font-title text-title-md text-on-surface">
                            Order {order.id}
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            Placed {order.placedAt} · Tracking: {order.tracking}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full font-label text-label-sm uppercase ${
                            order.status === 'Delivered'
                              ? 'bg-surface-container text-on-surface'
                              : 'bg-primary-container text-on-primary-container'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4">
                        <SafeImage
                          src={order.image}
                          alt={order.summaryTitle}
                          className="w-14 h-18 object-cover rounded-sm bg-surface-container-low shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-body text-body-md text-on-surface truncate">
                            {order.summaryTitle}
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                            Total: ${order.total.toFixed(2)} · {order.paymentMethod}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigate('skincare')}
                          className="px-4 py-2 rounded-sm border border-primary text-primary font-label text-label-sm uppercase hover:bg-primary hover:text-on-primary transition-colors"
                        >
                          Reorder
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {tab === 'addresses' && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Saved Addresses
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowAddrForm((v) => !v)}
                    className="px-4 py-2 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase hover:bg-on-primary-container transition-colors"
                  >
                    {showAddrForm ? 'Cancel' : 'Add New Address'}
                  </button>
                </div>

                {showAddrForm && (
                  <form
                    onSubmit={handleAddAddress}
                    className="bg-surface-container-low border border-outline-variant rounded-sm p-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <input
                      type="text"
                      required
                      value={addrLabel}
                      onChange={(e) => setAddrLabel(e.target.value)}
                      placeholder="Label (e.g. Studio)"
                      className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={addrStreet}
                      onChange={(e) => setAddrStreet(e.target.value)}
                      placeholder="Street Address"
                      className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={addrCity}
                      onChange={(e) => setAddrCity(e.target.value)}
                      placeholder="City, State ZIP"
                      className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-on-primary-container transition-colors"
                    >
                      Save Address
                    </button>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className={`border rounded-sm p-6 flex flex-col gap-2 ${
                        addr.isDefault ? 'border-primary' : 'border-outline-variant'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-title text-title-md text-on-surface">
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="font-label text-label-sm text-primary uppercase">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {addr.recipient}
                        <br />
                        {addr.street}
                        <br />
                        {addr.cityStateZip}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'wishlist' && (
              <div className="flex flex-col gap-6">
                <h2 className="font-headline text-headline-md text-on-surface">Saved Wishlist</h2>
                {wishlistProducts.length === 0 ? (
                  <div className="border border-outline-variant rounded-sm p-10 text-center flex flex-col items-center gap-3">
                    <p className="font-body text-body-md text-on-surface-variant">
                      No saved favourites yet. Tap the heart on any product to build your edit.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('skincare')}
                      className="px-5 py-2.5 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase"
                    >
                      Browse Skincare
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {wishlistProducts.map((product) => (
                      <article
                        key={product.id}
                        className="border border-outline-variant rounded-sm overflow-hidden flex flex-col"
                      >
                        <button
                          type="button"
                          onClick={() => navigate('product', { productId: product.id })}
                          className="aspect-[3/4] w-full bg-surface-container-low overflow-hidden block"
                        >
                          <SafeImage
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </button>
                        <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
                          <div>
                            <h3 className="font-title text-title-md text-on-surface">
                              {product.name}
                            </h3>
                            <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                              ${product.price.toFixed(2)} · {product.shades?.[0]?.name || product.defaultSize}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                addToBag(product.id);
                                toggleWishlist(product.id);
                              }}
                              className="flex-1 py-2.5 rounded-sm bg-primary text-on-primary font-label text-label-sm uppercase hover:bg-on-primary-container transition-colors"
                            >
                              Move to Bag
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${product.name} from wishlist`}
                              onClick={() => toggleWishlist(product.id)}
                              className="p-2.5 rounded-sm border border-outline-variant text-on-surface-variant hover:text-error hover:border-error transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'returns' && (
              <div className="flex flex-col gap-6">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Returns &amp; Refunds
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  AURELIA offers complimentary 30-day returns on unopened or gently sampled items.
                </p>
                <form
                  onSubmit={handleReturnSubmit}
                  className="bg-surface-container-low border border-outline-variant rounded-sm p-6 flex flex-col gap-4 max-w-xl"
                >
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="ret-order" className="font-label text-label-sm text-on-surface uppercase">
                      Select Order
                    </label>
                    <select
                      id="ret-order"
                      value={retOrder}
                      onChange={(e) => setRetOrder(e.target.value)}
                      className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    >
                      {orders.map((o) => (
                        <option key={o.id} value={o.id}>
                          Order {o.id} — {o.summaryTitle} (${o.total.toFixed(2)})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="ret-reason" className="font-label text-label-sm text-on-surface uppercase">
                      Reason for Return
                    </label>
                    <select
                      id="ret-reason"
                      value={retReason}
                      onChange={(e) => setRetReason(e.target.value)}
                      className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                    >
                      <option>Shade exchange requested</option>
                      <option>Skin sensitivity</option>
                      <option>Ordered by mistake</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="self-start px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-on-primary-container transition-colors"
                  >
                    Submit Return Request
                  </button>
                  {lastReturnId && (
                    <p className="font-body text-body-sm text-primary">
                      Return label {lastReturnId} generated and sent to camille.laurent@example.com.
                    </p>
                  )}
                </form>

                {returns.length > 0 && (
                  <div className="flex flex-col gap-3 max-w-xl pt-2">
                    <h3 className="font-label text-label-sm text-primary uppercase">
                      Recent Return Requests
                    </h3>
                    {returns.map((ret) => (
                      <div
                        key={ret.id}
                        className="border border-outline-variant rounded-sm p-4 flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="font-title text-title-md text-on-surface">
                            {ret.id} · Order {ret.orderId}
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {ret.reason} · {ret.createdAt}
                          </p>
                        </div>
                        <span className="font-label text-label-sm text-primary uppercase">
                          Label Sent
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
