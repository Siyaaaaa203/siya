/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchOverlay } from './components/SearchOverlay';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { SkincarePage } from './pages/SkincarePage';
import { MakeupPage } from './pages/MakeupPage';
import { NewArrivalsPage } from './pages/NewArrivalsPage';
import { BestsellersPage } from './pages/BestsellersPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShoppingBagPage } from './pages/ShoppingBagPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { MyAccountPage } from './pages/MyAccountPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { BeautyJournalPage } from './pages/BeautyJournalPage';
import { ContactUsPage } from './pages/ContactUsPage';

function AureliaShell() {
  const { route } = useStore();

  const renderPage = () => {
    switch (route) {
      case 'home':
        return <HomePage />;
      case 'skincare':
        return <SkincarePage />;
      case 'makeup':
        return <MakeupPage />;
      case 'new-arrivals':
        return <NewArrivalsPage />;
      case 'bestsellers':
        return <BestsellersPage />;
      case 'product':
        return <ProductDetailPage />;
      case 'bag':
        return <ShoppingBagPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'account':
        return <MyAccountPage />;
      case 'about':
        return <AboutUsPage />;
      case 'journal':
        return <BeautyJournalPage />;
      case 'contact':
        return <ContactUsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
      <Header />
      {renderPage()}
      <Footer />
      <SearchOverlay />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AureliaShell />
    </StoreProvider>
  );
}
