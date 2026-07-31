import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { MenuSection } from './components/MenuSection';
import { ItemRatingModal } from './components/ItemRatingModal';
import { CateringSection } from './components/CateringSection';
import { ReviewsSection } from './components/ReviewsSection';
import { CartDrawer } from './components/CartDrawer';
import { FloatingChatbot } from './components/FloatingChatbot';
import { Footer } from './components/Footer';
import { MenuItem } from './types';

function MainApp() {
  const [activeTab, setActiveTab] = useState('menu');
  const [ratingModalItem, setRatingModalItem] = useState<MenuItem | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-amber-50/40 text-stone-800 flex flex-col font-sans">
      
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCart={() => setCartDrawerOpen(true)}
      />

      <main className="flex-1">
        {/* Hero */}
        <Hero
          onBrowseMenu={() => scrollToSection('menu')}
          onScheduleCatering={() => scrollToSection('catering')}
        />

        {/* Menu Section */}
        <MenuSection
          onOpenRatingModal={(item) => setRatingModalItem(item)}
        />

        {/* About Us Section */}
        <AboutUs />

        {/* Catering Section */}
        <CateringSection />

        {/* Reviews Section */}
        <ReviewsSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Item Rating Modal */}
      <ItemRatingModal
        item={ratingModalItem}
        onClose={() => setRatingModalItem(null)}
      />

      {/* Cart Slide-over Drawer */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
      />

      {/* Floating Kanz AI Chatbot */}
      <FloatingChatbot />

    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <MainApp />
      </CartProvider>
    </LanguageProvider>
  );
}
