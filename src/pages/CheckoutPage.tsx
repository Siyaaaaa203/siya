import { useState, FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useStore, OrderRecord } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

type PayTab = 'card' | 'upi' | 'netbanking' | 'wallet' | 'cod';

const PAY_TABS: { id: PayTab; label: string }[] = [
  { id: 'card', label: 'Card' },
  { id: 'upi', label: 'UPI' },
  { id: 'netbanking', label: 'Net Banking' },
  { id: 'wallet', label: 'Wallets' },
  { id: 'cod', label: 'Cash on Delivery' },
];

export function CheckoutPage() {
  const {
    navigate,
    bag,
    bagCount,
    subtotal,
    discountRate,
    discountAmount,
    promoCode,
    applyPromoCode,
    placeOrder,
  } = useStore();

  const [email, setEmail] = useState('camille.laurent@example.com');
  const [phone, setPhone] = useState('+1 (212) 555-0182');
  const [fname, setFname] = useState('Camille');
  const [lname, setLname] = useState('Laurent');
  const [address, setAddress] = useState('418 Mercer Street, Apt 6B');
  const [city, setCity] = useState('New York');
  const [stateCode, setStateCode] = useState('NY');
  const [zip, setZip] = useState('10013');
  const [shippingCost, setShippingCost] = useState(0);
  const [payTab, setPayTab] = useState<PayTab>('card');
  const [walletOpt, setWalletOpt] = useState('Apple Pay');
  const [bankSelect, setBankSelect] = useState('Chase Private Client');
  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const taxable = Math.max(0, subtotal - discountAmount);
  const tax = taxable * 0.08;
  const total = taxable + shippingCost + tax;

  const handleApplyPromo = () => {
    const res = applyPromoCode(promoInput);
    setPromoMsg({ ok: res.ok, text: res.message });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const payLabel =
      payTab === 'card'
        ? 'Card ending in 8841'
        : payTab === 'upi'
        ? 'UPI Instant Verification'
        : payTab === 'netbanking'
        ? `Net Banking (${bankSelect})`
        : payTab === 'wallet'
        ? walletOpt
        : 'Cash on Delivery';

    const order = placeOrder({
      shippingAddress: `${address}, ${city}, ${stateCode} ${zip}`,
      shippingCost,
      paymentMethod: payLabel,
      email,
    });
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="flex-1">
      {/* Step Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-8">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="font-label text-label-md text-primary uppercase">
              Secure Atelier Checkout
            </span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-1">
              Complete Your Order
            </h1>
          </div>
          <ol className="flex flex-wrap items-center gap-3 font-label text-label-sm uppercase">
            <li className="text-on-surface-variant">
              <button type="button" onClick={() => navigate('bag')} className="hover:text-primary">
                1. Bag
              </button>
            </li>
            <li aria-hidden="true" className="text-outline">/</li>
            <li className={confirmedOrder ? 'text-on-surface-variant' : 'text-primary border-b border-primary pb-0.5'}>
              2. Delivery &amp; Payment
            </li>
            <li aria-hidden="true" className="text-outline">/</li>
            <li className={confirmedOrder ? 'text-primary border-b border-primary pb-0.5' : 'text-on-surface-variant'}>
              3. Confirmation
            </li>
          </ol>
        </div>
      </section>

      {confirmedOrder ? (
        <section className="py-section">
          <div className="max-w-2xl mx-auto px-page-margin-mobile text-center flex flex-col items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-primary-container text-primary flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <span className="font-label text-label-md text-primary uppercase">
              Order Confirmed · {confirmedOrder.id}
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
              Thank You, {fname}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant">
              Your AURELIA ritual is being prepared at our atelier. A confirmation email has been sent to{' '}
              <strong className="text-on-surface">{email}</strong>.
            </p>

            <div className="w-full bg-surface-container-low border border-outline-variant rounded-sm p-6 text-left grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="font-label text-label-sm text-primary uppercase">Shipping To</span>
                <p className="font-body text-body-md text-on-surface mt-1">
                  {fname} {lname}
                  <br />
                  {address}
                  <br />
                  {city}, {stateCode} {zip}
                </p>
              </div>
              <div>
                <span className="font-label text-label-sm text-primary uppercase">
                  Estimated Arrival
                </span>
                <p className="font-body text-body-md text-on-surface mt-1">
                  {confirmedOrder.estimatedArrival}
                  <br />
                  Signature Linen Gift Box Included
                  <br />
                  <span className="text-on-surface-variant tabular-nums">
                    Total Paid: ${confirmedOrder.total.toFixed(2)}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('account', { accountTab: 'orders' })}
                className="px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-on-primary-container transition-colors"
              >
                Track in My Account
              </button>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="px-6 py-3 rounded-sm border border-primary text-primary font-label text-label-lg uppercase tracking-wider hover:bg-surface-container-low transition-colors"
              >
                Return to Homepage
              </button>
            </div>
          </div>
        </section>
      ) : (
        <section className="py-section">
          <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin">
            {bag.length === 0 ? (
              <div className="text-center py-12 flex flex-col items-center gap-4">
                <p className="font-headline text-headline-md text-on-surface">
                  Your Shopping Bag is empty.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('skincare')}
                  className="px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider"
                >
                  Explore Skincare
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
              >
                {/* Left Column */}
                <div className="lg:col-span-7 flex flex-col gap-10">
                  {/* 1. Contact Info */}
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-3">
                      <h2 className="font-headline text-headline-md text-on-surface">
                        1. Contact Information
                      </h2>
                      <button
                        type="button"
                        onClick={() => navigate('account', { accountTab: 'overview' })}
                        className="font-label text-label-sm text-primary uppercase hover:underline"
                      >
                        Signed in as Camille Laurent
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="co-email" className="font-label text-label-sm text-on-surface uppercase">
                          Email Address
                        </label>
                        <input
                          id="co-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="co-phone" className="font-label text-label-sm text-on-surface uppercase">
                          Phone Number
                        </label>
                        <input
                          id="co-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* 2. Delivery Address */}
                  <div className="flex flex-col gap-4">
                    <h2 className="font-headline text-headline-md text-on-surface border-b border-outline-variant pb-3">
                      2. Delivery Address
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="co-fname" className="font-label text-label-sm text-on-surface uppercase">
                          First Name
                        </label>
                        <input
                          id="co-fname"
                          type="text"
                          required
                          value={fname}
                          onChange={(e) => setFname(e.target.value)}
                          className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="co-lname" className="font-label text-label-sm text-on-surface uppercase">
                          Last Name
                        </label>
                        <input
                          id="co-lname"
                          type="text"
                          required
                          value={lname}
                          onChange={(e) => setLname(e.target.value)}
                          className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2 flex flex-col gap-1.5">
                        <label htmlFor="co-address" className="font-label text-label-sm text-on-surface uppercase">
                          Street Address
                        </label>
                        <input
                          id="co-address"
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="co-city" className="font-label text-label-sm text-on-surface uppercase">
                          City
                        </label>
                        <input
                          id="co-city"
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="co-state" className="font-label text-label-sm text-on-surface uppercase">
                            State
                          </label>
                          <input
                            id="co-state"
                            type="text"
                            required
                            value={stateCode}
                            onChange={(e) => setStateCode(e.target.value)}
                            className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="co-zip" className="font-label text-label-sm text-on-surface uppercase">
                            Postal Code
                          </label>
                          <input
                            id="co-zip"
                            type="text"
                            required
                            value={zip}
                            onChange={(e) => setZip(e.target.value)}
                            className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 3. Delivery Method */}
                  <div className="flex flex-col gap-4">
                    <h2 className="font-headline text-headline-md text-on-surface border-b border-outline-variant pb-3">
                      3. Delivery Method
                    </h2>
                    <div className="flex flex-col gap-3">
                      <label
                        className={`flex items-center justify-between p-4 border rounded-sm cursor-pointer transition-colors ${
                          shippingCost === 0
                            ? 'bg-surface-container-low border-primary'
                            : 'bg-surface border-outline-variant hover:border-outline'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping-method"
                            checked={shippingCost === 0}
                            onChange={() => setShippingCost(0)}
                            className="accent-primary"
                          />
                          <div>
                            <span className="font-title text-title-md text-on-surface block">
                              Complimentary Atelier Standard
                            </span>
                            <span className="font-body text-body-sm text-on-surface-variant">
                              3–5 business days · Signature linen packaging
                            </span>
                          </div>
                        </div>
                        <span className="font-label text-label-lg text-primary uppercase">Free</span>
                      </label>

                      <label
                        className={`flex items-center justify-between p-4 border rounded-sm cursor-pointer transition-colors ${
                          shippingCost === 18
                            ? 'bg-surface-container-low border-primary'
                            : 'bg-surface border-outline-variant hover:border-outline'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping-method"
                            checked={shippingCost === 18}
                            onChange={() => setShippingCost(18)}
                            className="accent-primary"
                          />
                          <div>
                            <span className="font-title text-title-md text-on-surface block">
                              Priority Express Courier
                            </span>
                            <span className="font-body text-body-sm text-on-surface-variant">
                              1–2 business days · Insured air transit
                            </span>
                          </div>
                        </div>
                        <span className="font-label text-label-lg text-on-surface tabular-nums">
                          $18.00
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* 4. Payment Method */}
                  <div className="flex flex-col gap-4">
                    <h2 className="font-headline text-headline-md text-on-surface border-b border-outline-variant pb-3">
                      4. Payment Method
                    </h2>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {PAY_TABS.map((tab) => {
                        const active = payTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setPayTab(tab.id)}
                            className={`py-2.5 px-3 rounded-sm border font-label text-label-sm uppercase transition-colors ${
                              active
                                ? 'border-primary bg-primary text-on-primary'
                                : 'border-outline-variant bg-surface text-on-surface hover:border-primary'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    {payTab === 'card' && (
                      <div className="bg-surface-container-low border border-outline-variant rounded-sm p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2 flex flex-col gap-1.5">
                          <label htmlFor="card-num" className="font-label text-label-sm text-on-surface uppercase">
                            Card Number
                          </label>
                          <input
                            id="card-num"
                            type="text"
                            defaultValue="4532 •••• •••• 8841"
                            className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="card-exp" className="font-label text-label-sm text-on-surface uppercase">
                            Expiry Date
                          </label>
                          <input
                            id="card-exp"
                            type="text"
                            defaultValue="09 / 29"
                            className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label htmlFor="card-cvc" className="font-label text-label-sm text-on-surface uppercase">
                            Security Code
                          </label>
                          <input
                            id="card-cvc"
                            type="text"
                            defaultValue="412"
                            className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

                    {payTab === 'upi' && (
                      <div className="bg-surface-container-low border border-outline-variant rounded-sm p-5 flex flex-col gap-3">
                        <label htmlFor="upi-id" className="font-label text-label-sm text-on-surface uppercase">
                          UPI ID / VPA
                        </label>
                        <input
                          id="upi-id"
                          type="text"
                          placeholder="camille@okicici"
                          className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                        />
                        <p className="font-body text-body-sm text-on-surface-variant">
                          You will receive a verification prompt on your preferred UPI app.
                        </p>
                      </div>
                    )}

                    {payTab === 'netbanking' && (
                      <div className="bg-surface-container-low border border-outline-variant rounded-sm p-5 flex flex-col gap-3">
                        <label htmlFor="bank-select" className="font-label text-label-sm text-on-surface uppercase">
                          Select Bank
                        </label>
                        <select
                          id="bank-select"
                          value={bankSelect}
                          onChange={(e) => setBankSelect(e.target.value)}
                          className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                        >
                          <option>Chase Private Client</option>
                          <option>Citibank</option>
                          <option>HSBC Premier</option>
                          <option>HDFC Bank</option>
                          <option>ICICI Bank</option>
                        </select>
                      </div>
                    )}

                    {payTab === 'wallet' && (
                      <div className="bg-surface-container-low border border-outline-variant rounded-sm p-5 flex flex-col gap-3">
                        <p className="font-body text-body-md text-on-surface">Express Digital Wallets</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {['Apple Pay', 'Google Pay'].map((opt) => (
                            <label
                              key={opt}
                              className={`flex items-center gap-3 p-3 bg-surface border rounded-sm cursor-pointer ${
                                walletOpt === opt ? 'border-primary' : 'border-outline-variant'
                              }`}
                            >
                              <input
                                type="radio"
                                name="wallet-opt"
                                checked={walletOpt === opt}
                                onChange={() => setWalletOpt(opt)}
                                className="accent-primary"
                              />
                              <span className="font-body text-body-md">{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}

                    {payTab === 'cod' && (
                      <div className="bg-surface-container-low border border-outline-variant rounded-sm p-5">
                        <p className="font-body text-body-md text-on-surface">
                          Pay upon delivery by cash or contactless terminal with our courier.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Order Summary */}
                <aside className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded-sm p-6 lg:sticky lg:top-28 flex flex-col gap-6">
                  <h2 className="font-headline text-headline-md text-on-surface border-b border-outline-variant pb-4">
                    Order Summary ({bagCount})
                  </h2>

                  <div className="flex flex-col gap-4 divide-y divide-outline-variant">
                    {bag.map((item) => (
                      <div key={item.key} className="first:pt-0 pt-4 flex items-center gap-4">
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-20 object-cover rounded-sm bg-surface shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-title text-title-md text-on-surface truncate">
                            {item.name}
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            Qty {item.qty} · {item.variantLabel}
                          </p>
                        </div>
                        <span className="font-body text-body-md text-on-surface tabular-nums">
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-outline-variant">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Discount code (AURELIA15)"
                      className="flex-1 min-w-0 px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-4 py-2.5 rounded-sm border border-primary text-primary font-label text-label-lg uppercase hover:bg-primary hover:text-on-primary transition-colors whitespace-nowrap"
                    >
                      Apply
                    </button>
                  </div>
                  {promoMsg && (
                    <p
                      className={`font-body text-body-sm -mt-3 ${
                        promoMsg.ok ? 'text-primary' : 'text-error'
                      }`}
                    >
                      {promoMsg.text}
                    </p>
                  )}

                  <div className="flex flex-col gap-2.5 pt-3 border-t border-outline-variant font-body text-body-md">
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Subtotal</span>
                      <span className="text-on-surface tabular-nums">${subtotal.toFixed(2)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-primary">
                        <span>Discount ({Math.round(discountRate * 100)}%)</span>
                        <span className="tabular-nums">-${discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Delivery</span>
                      <span className={shippingCost === 0 ? 'text-primary' : 'text-on-surface tabular-nums'}>
                        {shippingCost === 0 ? 'Complimentary' : `$${shippingCost.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-on-surface-variant">Estimated Tax</span>
                      <span className="text-on-surface tabular-nums">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-outline-variant">
                      <span className="font-title text-title-lg text-on-surface">Total</span>
                      <span className="font-headline text-headline-sm text-on-surface tabular-nums">
                        ${total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-on-primary-container transition-colors"
                  >
                    Place Order
                  </button>
                </aside>
              </form>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
