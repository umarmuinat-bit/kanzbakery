import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { MenuItem, CategoryId } from '../types';
import { CATEGORIES } from '../data/mockData';
import { Search, Star, Plus, Check, Eye, Flame, Clock, Leaf, Shield, Sparkles, Filter, X } from 'lucide-react';

interface MenuSectionProps {
  onOpenRatingModal: (item: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onOpenRatingModal }) => {
  const { t, language, isRtl } = useLanguage();
  const { menuItems, addToCart, cart } = useCart();

  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');
  const [selectedDetailItem, setSelectedDetailItem] = useState<MenuItem | null>(null);

  // Filter logic
  const filteredItems = menuItems.filter((item) => {
    // Category match
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchEn = item.nameEn.toLowerCase().includes(q) || item.descEn.toLowerCase().includes(q);
      const matchAr = item.nameAr.includes(q) || item.descAr.includes(q);
      if (!matchEn && !matchAr) return false;
    }
    // Dietary filter
    if (dietaryFilter !== 'all') {
      if (!item.dietaryTags.includes(dietaryFilter as any)) return false;
    }
    return true;
  });

  const getItemCartQuantity = (id: string) => {
    const found = cart.find((i) => i.item.id === id);
    return found ? found.quantity : 0;
  };

  return (
    <section id="menu" className="py-16 bg-amber-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-200/60 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>{language === 'ar' ? 'المخبوزات والحلويات' : 'Artisanal Selection'}</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold text-amber-950 ${isRtl ? 'font-arabic-title' : 'font-serif-title'}`}>
            {t('menuTitle')}
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            {t('menuSubtitle')}
          </p>
        </div>

        {/* Search & Dietary Filter Row */}
        <div className="mb-8 flex flex-col md:flex-row items-center gap-4 justify-between bg-white/80 p-4 rounded-2xl border border-amber-200/80 shadow-xs">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 ${isRtl ? 'right-3.5' : 'left-3.5'}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className={`w-full py-2.5 rounded-xl bg-amber-50/60 border border-amber-200 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600 ${
                isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className={`absolute top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 ${isRtl ? 'left-3' : 'right-3'}`}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Dietary Tags Quick Filter */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <span className="text-xs font-bold text-amber-900 flex items-center gap-1 shrink-0">
              <Filter className="w-3.5 h-3.5" />
              {language === 'ar' ? 'الاشتراطات:' : 'Diet:'}
            </span>
            {[
              { id: 'all', label: t('dietaryAll') },
              { id: 'organic', label: t('dietaryOrganic') },
              { id: 'gluten-free', label: t('dietaryGlutenFree') },
              { id: 'vegan', label: t('dietaryVegan') },
              { id: 'nut-free', label: t('dietaryNutFree') },
            ].map((d) => (
              <button
                key={d.id}
                onClick={() => setDietaryFilter(d.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  dietaryFilter === d.id
                    ? 'bg-amber-800 text-amber-50 shadow-2xs'
                    : 'bg-amber-100/60 text-stone-700 hover:bg-amber-200/60'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const catName = language === 'ar' ? cat.nameAr : cat.nameEn;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-amber-800 text-amber-50 shadow-md scale-102'
                    : 'bg-white text-stone-800 hover:bg-amber-100/80 border border-amber-200/70'
                }`}
              >
                <span>{catName}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white/60 rounded-3xl border border-dashed border-amber-300 p-8 space-y-3">
            <Leaf className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="text-lg font-bold text-amber-950">{t('noItemsFound')}</h3>
            <p className="text-xs text-stone-500">
              {language === 'ar' ? 'جرب تغيير كلمة البحث أو فلاتر الأنظمة الغذائية' : 'Try adjusting your search terms or dietary filters.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => {
              const title = language === 'ar' ? item.nameAr : item.nameEn;
              const desc = language === 'ar' ? item.descAr : item.descEn;
              const cartQty = getItemCartQuantity(item.id);

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl overflow-hidden border border-amber-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group relative"
                >
                  
                  {/* Item Image Header */}
                  <div className="relative h-56 overflow-hidden bg-amber-100">
                    <img
                      src={item.image}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />

                    {/* Popular / New Badges */}
                    <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
                      {item.isPopular && (
                        <span className="px-3 py-1 rounded-full bg-amber-500 text-amber-950 font-extrabold text-[10px] uppercase shadow-md tracking-wider">
                          {language === 'ar' ? 'الأكثر طلباً' : 'Popular'}
                        </span>
                      )}
                      {item.isNew && (
                        <span className="px-3 py-1 rounded-full bg-emerald-600 text-white font-extrabold text-[10px] uppercase shadow-md tracking-wider">
                          {language === 'ar' ? 'جديد' : 'New'}
                        </span>
                      )}
                    </div>

                    {/* Price Tag Overlay */}
                    <div className="absolute bottom-3 left-3 bg-amber-950/80 backdrop-blur-md text-amber-200 px-3 py-1 rounded-xl text-xs font-bold border border-amber-500/30">
                      <span>{item.price} {t('currencySymbol')}</span>
                    </div>

                    {/* Quick View Button */}
                    <button
                      onClick={() => setSelectedDetailItem(item)}
                      className="absolute bottom-3 right-3 p-2 rounded-xl bg-white/90 hover:bg-white text-stone-800 shadow-md transition-all cursor-pointer hover:scale-110"
                      title={t('viewDetails')}
                    >
                      <Eye className="w-4 h-4 text-amber-900" />
                    </button>
                  </div>

                  {/* Item Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    
                    <div className="space-y-2">
                      {/* Rating & Details Row */}
                      <div className="flex items-center justify-between text-xs">
                        <button
                          onClick={() => onOpenRatingModal(item)}
                          className="flex items-center gap-1 text-amber-800 font-bold hover:underline cursor-pointer"
                        >
                          <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                          <span>{item.rating}</span>
                          <span className="text-stone-400 font-normal">({item.ratingCount})</span>
                        </button>
                        <div className="flex items-center gap-2 text-stone-500">
                          <span className="flex items-center gap-0.5">
                            <Flame className="w-3.5 h-3.5 text-amber-600" />
                            {item.calories} {t('calories')}
                          </span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3
                        onClick={() => setSelectedDetailItem(item)}
                        className={`text-lg font-bold text-amber-950 hover:text-amber-700 cursor-pointer line-clamp-1 transition-colors ${
                          isRtl ? 'font-arabic-title' : 'font-serif-title'
                        }`}
                      >
                        {title}
                      </h3>

                      {/* Description */}
                      <p className="text-stone-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                        {desc}
                      </p>
                    </div>

                    {/* Bottom Action Row */}
                    <div className="pt-2 border-t border-amber-100 flex items-center justify-between gap-2">
                      
                      {/* Rate button */}
                      <button
                        onClick={() => onOpenRatingModal(item)}
                        className="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold border border-amber-200 transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <Star className="w-3.5 h-3.5 text-amber-600" />
                        <span className="hidden sm:inline">{t('rateItem')}</span>
                      </button>

                      {/* Add To Cart Button */}
                      <button
                        onClick={() => addToCart(item, 1)}
                        className={`flex-1 py-2.5 px-4 rounded-xl font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 ${
                          cartQty > 0
                            ? 'bg-amber-900 text-amber-100 hover:bg-amber-950'
                            : 'bg-amber-800 hover:bg-amber-900 text-amber-50'
                        }`}
                      >
                        {cartQty > 0 ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-400" />
                            <span>{t('inCart')} ({cartQty})</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4 text-amber-200" />
                            <span>{t('addToCart')}</span>
                          </>
                        )}
                      </button>

                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Item Details Modal */}
      {selectedDetailItem && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-amber-50 rounded-3xl max-w-2xl w-full border border-amber-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col relative">
            
            <div className="relative h-64 bg-amber-100 shrink-0">
              <img
                src={selectedDetailItem.image}
                alt={language === 'ar' ? selectedDetailItem.nameAr : selectedDetailItem.nameEn}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedDetailItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-stone-900/70 hover:bg-stone-900 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 bg-amber-950/80 backdrop-blur-md text-amber-200 px-4 py-1.5 rounded-2xl text-sm font-bold border border-amber-400/30">
                {selectedDetailItem.price} {t('currencySymbol')}
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-amber-800 font-bold mb-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span>{selectedDetailItem.rating} / 5.0</span>
                  <span className="text-stone-400 font-normal">({selectedDetailItem.ratingCount} {t('customerReviewsCount')})</span>
                </div>
                <h3 className={`text-2xl font-bold text-amber-950 ${isRtl ? 'font-arabic-title' : 'font-serif-title'}`}>
                  {language === 'ar' ? selectedDetailItem.nameAr : selectedDetailItem.nameEn}
                </h3>
              </div>

              <p className="text-stone-700 text-sm leading-relaxed">
                {language === 'ar' ? selectedDetailItem.descAr : selectedDetailItem.descEn}
              </p>

              {/* Ingredients */}
              <div className="bg-white p-4 rounded-2xl border border-amber-200 space-y-2">
                <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider">{t('ingredients')}</h4>
                <div className="flex flex-wrap gap-2">
                  {(language === 'ar' ? selectedDetailItem.ingredientsAr : selectedDetailItem.ingredientsEn).map((ing, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-amber-100/70 text-amber-950 text-xs font-medium">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-2 flex items-center justify-between gap-4">
                <button
                  onClick={() => {
                    onOpenRatingModal(selectedDetailItem);
                    setSelectedDetailItem(null);
                  }}
                  className="px-5 py-3 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-xs border border-amber-300 transition-colors cursor-pointer"
                >
                  {t('rateItem')}
                </button>

                <button
                  onClick={() => {
                    addToCart(selectedDetailItem, 1);
                    setSelectedDetailItem(null);
                  }}
                  className="flex-1 py-3 px-6 rounded-xl bg-amber-800 hover:bg-amber-900 text-amber-50 font-bold text-sm shadow-md transition-all cursor-pointer text-center"
                >
                  {t('addToCart')} - {selectedDetailItem.price} {t('currencySymbol')}
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
