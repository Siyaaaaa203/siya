import { useStore } from '../context/StoreContext';

export function Footer() {
  const { navigate } = useStore();

  return (
    <footer className="bg-charcoal text-pure-white pt-section pb-10">
      <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-12 border-b border-outline">
          <div className="md:col-span-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="self-start font-display text-headline-md tracking-widest uppercase text-pure-white"
            >
              AURELIA
            </button>
            <p className="font-body text-body-sm text-soft-lavender max-w-xs leading-relaxed">
              The Art of Everyday Beauty. Luxury skincare and colour cosmetics crafted for modern rituals.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-label-md text-champagne-gold uppercase">Shop</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-pure-white">
              <li>
                <button type="button" onClick={() => navigate('skincare')} className="hover:text-soft-lavender transition-colors">
                  Skincare
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('makeup')} className="hover:text-soft-lavender transition-colors">
                  Makeup
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('new-arrivals')} className="hover:text-soft-lavender transition-colors">
                  New Arrivals
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('bestsellers')} className="hover:text-soft-lavender transition-colors">
                  Bestsellers
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-md text-champagne-gold uppercase">Brand</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-pure-white">
              <li>
                <button type="button" onClick={() => navigate('about')} className="hover:text-soft-lavender transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('journal')} className="hover:text-soft-lavender transition-colors">
                  Beauty Journal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('account', { accountTab: 'overview' })}
                  className="hover:text-soft-lavender transition-colors"
                >
                  My Account
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-md text-champagne-gold uppercase">Customer Care</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-pure-white">
              <li>
                <button type="button" onClick={() => navigate('contact')} className="hover:text-soft-lavender transition-colors">
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact', { scrollToId: 'faq' })}
                  className="hover:text-soft-lavender transition-colors"
                >
                  Shipping &amp; Returns
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('contact')} className="hover:text-soft-lavender transition-colors">
                  Instagram · @aureliabeauty
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-soft-lavender">
          <p>© 2026 AURELIA Beauty. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => navigate('contact')} className="hover:text-pure-white transition-colors">
              Privacy Policy
            </button>
            <button type="button" onClick={() => navigate('contact')} className="hover:text-pure-white transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
