import { useState, FormEvent } from 'react';
import { Mail, Phone, Clock, MapPin, ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'When does complimentary shipping apply?',
    a: 'All orders over $95 automatically qualify for complimentary standard shipping in our signature linen gift box.',
  },
  {
    q: "What is AURELIA's return and exchange policy?",
    a: 'We offer complimentary 30-day returns and shade exchanges from the date of delivery. Initiate any return directly from your My Account portal.',
  },
  {
    q: 'Are AURELIA formulas cruelty-free and dermatologist tested?',
    a: 'Yes. Every skincare and colour cosmetic formula is 100% cruelty-free, vegan-friendly, and dermatologist-tested for sensitive skin.',
  },
];

export function ContactUsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order & Shipping Status');
  const [orderNum, setOrderNum] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setOrderNum('');
    setMessage('');
  };

  return (
    <main className="flex-1">
      {/* Hero Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-12">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-md text-primary uppercase">
              AURELIA Concierge
            </span>
            <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface">
              At Your Service
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant">
              Whether you need tailored shade guidance, ritual consultations, or assistance with an existing order, our beauty concierge is here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Support Details */}
      <section className="py-section">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-sm p-6 sm:p-8 flex flex-col gap-6">
            <h2 className="font-headline text-headline-md text-on-surface">Send a Message</h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ct-name" className="font-label text-label-sm text-on-surface uppercase">
                    Full Name
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Camille Laurent"
                    className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ct-email" className="font-label text-label-sm text-on-surface uppercase">
                    Email Address
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="camille@example.com"
                    className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ct-topic" className="font-label text-label-sm text-on-surface uppercase">
                    Inquiry Topic
                  </label>
                  <select
                    id="ct-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                  >
                    <option>Order &amp; Shipping Status</option>
                    <option>Skincare &amp; Shade Consultation</option>
                    <option>Returns &amp; Exchanges</option>
                    <option>Press &amp; Partnerships</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ct-order" className="font-label text-label-sm text-on-surface uppercase">
                    Order Number (Optional)
                  </label>
                  <input
                    id="ct-order"
                    type="text"
                    value={orderNum}
                    onChange={(e) => setOrderNum(e.target.value)}
                    placeholder="#AUR-2026-8419"
                    className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="ct-msg" className="font-label text-label-sm text-on-surface uppercase">
                  Message
                </label>
                <textarea
                  id="ct-msg"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How may we assist you today?"
                  className="px-3.5 py-2.5 bg-surface border border-outline rounded-sm font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="self-start px-8 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-on-primary-container transition-colors"
              >
                Submit Inquiry
              </button>

              {submitted && (
                <p className="font-body text-body-md text-primary pt-1">
                  Thank you. Your inquiry has been received by our concierge team; expect a response within 4 business hours.
                </p>
              )}
            </form>
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface-container-low border border-outline-variant rounded-sm p-6 flex flex-col gap-5">
              <h2 className="font-headline text-headline-sm text-on-surface border-b border-outline-variant pb-3">
                Direct Concierge
              </h2>

              <div className="flex items-start gap-3">
                <Mail className="w-[18px] h-[18px] text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="font-label text-label-sm text-on-surface uppercase block">
                    Email Support
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant">
                    concierge@aureliabeauty.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-[18px] h-[18px] text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="font-label text-label-sm text-on-surface uppercase block">
                    Telephone
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant">
                    +1 (800) 555-0194
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-[18px] h-[18px] text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="font-label text-label-sm text-on-surface uppercase block">
                    Atelier Hours
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Monday – Saturday · 9:00 AM – 7:00 PM EST
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-[18px] h-[18px] text-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="font-label text-label-sm text-on-surface uppercase block">
                    SoHo Flagship Atelier
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant">
                    112 Greene Street, New York, NY 10012
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-section bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-3xl mx-auto px-page-margin-mobile flex flex-col gap-6">
          <div className="text-center flex flex-col gap-2">
            <span className="font-label text-label-md text-primary uppercase">Common Questions</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-outline-variant border-t border-b border-outline-variant bg-surface px-6 rounded-sm">
            {FAQS.map((faq, idx) => (
              <details key={faq.q} className="py-4 group" open={idx === 0}>
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-title text-title-md text-on-surface">
                  <span>{faq.q}</span>
                  <ChevronDown
                    className="w-5 h-5 text-primary shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="font-body text-body-md text-on-surface-variant pt-3">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
