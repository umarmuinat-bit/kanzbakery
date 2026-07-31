import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Globe, Menu as MenuIcon, X, Phone, Clock, MapPin, Sparkles, UtensilsCrossed } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onOpenCart }) => {
  const { language, toggleLanguage, t, isRtl } = useLanguage();
  const { totalCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'menu', label: t('navMenu') },
    { id: 'about', label: t('navAbout') },
    { id: 'catering', label: t('navCatering') },
    { id: 'reviews', label: t('navReviews') },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-amber-50/95 backdrop-blur-md border-b border-amber-200/60 shadow-xs">
      {/* Top Banner */}
      <div className="bg-amber-900 text-amber-100 text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
        <span>
          {language === 'ar'
            ? '✨ خبز طازج يومياً | اطلب أونلاين أو احجز بوفيه الضيافة والمناسبات بالرياض'
            : '✨ Freshly Baked Daily | Order Online for Pickup or Schedule Catering in Riyadh'}
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('menu')}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-600 via-amber-700 to-amber-900 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-6 h-6 text-amber-200" />
            </div>
            <div>
              <span className={`block text-2xl font-bold tracking-tight text-amber-950 ${isRtl ? 'font-arabic-title' : 'font-serif-title'}`}>
                {t('brandName')}
              </span>
              <span className="block text-[10px] tracking-widest text-amber-700 uppercase font-medium">
                {t('brandNameSub')}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-amber-100/50 p-1.5 rounded-full border border-amber-200/50">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-amber-800 text-amber-50 shadow-sm'
                    : 'text-stone-700 hover:text-amber-900 hover:bg-amber-200/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions: Language Switcher & Cart */}
          <div className="flex items-center gap-3">
            
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100/80 hover:bg-amber-200 text-amber-900 text-xs font-semibold border border-amber-300/60 transition-all cursor-pointer"
              title={language === 'ar' ? 'Switch to English' : 'التحويل للعربية'}
            >
              <Globe className="w-4 h-4 text-amber-700" />
              <span>{t('switchLang')}</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-800 hover:to-amber-900 text-white font-medium text-sm shadow-md transition-all cursor-pointer hover:shadow-lg active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-amber-200" />
              <span className="hidden sm:inline">{t('cart')}</span>
              {totalCount > 0 && (
                <span className="bg-amber-300 text-amber-950 font-bold text-xs px-2 py-0.5 rounded-full shadow-inner">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-stone-700 hover:bg-amber-200/60 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-amber-50/98 border-b border-amber-200 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-start px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                activeTab === item.id
                  ? 'bg-amber-800 text-amber-50 font-semibold'
                  : 'text-stone-700 hover:bg-amber-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-amber-200/70 flex items-center justify-between text-xs text-stone-600 px-2">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-700" />
              {t('aboutHours')}
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-amber-700" />
              050-KANZ-BAKERY
            </span>
          </div>
        </div>
      )}
    </header>
  );
};
