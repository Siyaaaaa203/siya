import { useState } from 'react';
import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { RouteId } from '../data/catalog';

const NAV_ITEMS: { id: RouteId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'skincare', label: 'Skincare' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'new-arrivals', label: 'New Arrivals' },
  { id: 'bestsellers', label: 'Bestsellers' },
  { id: 'about', label: 'About Us' },
];

export function Header() {
  const { route, navigate, bagCount, wishlistIds, setSearchOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (id: RouteId) => {
    if (route === 'product' && id === 'skincare') return true;
    return route === id;
  };

  return (
    <>
      <div className="bg-primary text-on-primary px-page-margin-mobile lg:px-page-margin py-2.5 text-center">
        <p className="font-body text-body-sm tracking-wide">
          Complimentary shipping on orders over $95 · Discover the New Silk Radiance Collection
        </p>
      </div>

      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-page-margin-mobile lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('home');
              }}
              className="font-display text-headline-md text-on-surface tracking-widest uppercase whitespace-nowrap shrink-0"
            >
              AURELIA
            </button>
          </div>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-xl">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`font-label text-label-lg uppercase whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b ${
                    active
                      ? 'text-primary border-primary'
                      : 'text-on-surface border-transparent hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
            <button
              type="button"
              aria-label="Search products"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="My Account"
              onClick={() => navigate('account', { accountTab: 'overview' })}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                route === 'account'
                  ? 'bg-surface-container-low text-primary'
                  : 'text-on-surface hover:bg-surface-container-low hover:text-primary'
              }`}
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={`Wishlist (${wishlistIds.length} saved)`}
              onClick={() => navigate('account', { accountTab: 'wishlist' })}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
              {wishlistIds.length > 0 && (
                <span className="sr-only">{wishlistIds.length} items in wishlist</span>
              )}
            </button>
            <button
              type="button"
              aria-label={`Shopping Bag (${bagCount} items)`}
              onClick={() => navigate('bag')}
              className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                route === 'bag'
                  ? 'bg-surface-container-low text-primary'
                  : 'text-on-surface hover:bg-surface-container-low hover:text-primary'
              }`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
              <span
                role="status"
                className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-primary text-on-primary font-label text-[11px] font-semibold leading-none tabular-nums"
              >
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-outline-variant bg-surface px-page-margin-mobile py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate(item.id);
                  }}
                  className={`text-left py-2.5 px-2 font-label text-label-lg uppercase border-b border-outline-variant/60 last:border-b-0 ${
                    active ? 'text-primary' : 'text-on-surface hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('journal');
              }}
              className="text-left py-2.5 px-2 font-label text-label-lg uppercase text-on-surface hover:text-primary border-b border-outline-variant/60"
            >
              Beauty Journal
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate('contact');
              }}
              className="text-left py-2.5 px-2 font-label text-label-lg uppercase text-on-surface hover:text-primary"
            >
              Contact Us
            </button>
          </nav>
        )}
      </header>
    </>
  );
}
