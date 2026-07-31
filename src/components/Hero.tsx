import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, ArrowLeft, Star, Award, HeartHandshake, Flame, Calendar, Sparkles } from 'lucide-react';

interface HeroProps {
  onBrowseMenu: () => void;
  onScheduleCatering: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBrowseMenu, onScheduleCatering }) => {
  const { t, isRtl, language } = useLanguage();

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-amber-100/70 via-amber-50 to-amber-50/20 py-12 lg:py-20 border-b border-amber-200/50">
      
      {/* Decorative Warm Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-amber-300/20 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Hero Content Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-200/70 text-amber-900 border border-amber-300/80 text-xs font-semibold shadow-2xs">
              <Sparkles className="w-4 h-4 text-amber-700" />
              <span>{t('brandTagline')}</span>
            </div>

            {/* Title */}
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold text-amber-950 tracking-tight leading-tight ${isRtl ? 'font-arabic-title' : 'font-serif-title'}`}>
              {t('heroTitle')}
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-stone-700 max-w-2xl leading-relaxed font-normal">
              {t('heroSubtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onBrowseMenu}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-amber-800 hover:bg-amber-900 text-amber-50 font-bold text-base shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 group active:scale-95"
              >
                <span>{t('heroCtaMenu')}</span>
                {isRtl ? (
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform text-amber-300" />
                ) : (
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-amber-300" />
                )}
              </button>

              <button
                onClick={onScheduleCatering}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-amber-100 hover:bg-amber-200/80 text-amber-950 font-bold text-base border-2 border-amber-300 shadow-xs transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95"
              >
                <Calendar className="w-5 h-5 text-amber-800" />
                <span>{t('heroCtaCatering')}</span>
              </button>
            </div>

            {/* Highlights Grid */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-amber-200/60 text-stone-800 text-xs sm:text-sm font-medium">
              <div className="flex items-center gap-2.5 bg-white/60 p-3 rounded-xl border border-amber-200/40 shadow-2xs">
                <Flame className="w-5 h-5 text-amber-600 shrink-0" />
                <span>{t('heroBadges.freshDaily')}</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/60 p-3 rounded-xl border border-amber-200/40 shadow-2xs">
                <Award className="w-5 h-5 text-amber-600 shrink-0" />
                <span>{t('heroBadges.organicFlour')}</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/60 p-3 rounded-xl border border-amber-200/40 shadow-2xs">
                <Star className="w-5 h-5 text-amber-500 fill-amber-400 shrink-0" />
                <span>{t('heroBadges.rating')}</span>
              </div>
            </div>

          </div>

          {/* Hero Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-100/80 group">
                <img
                  src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=80"
                  alt="Kanz Bakery Artisanal Pastries"
                  className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Floating Rating Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-amber-950/80 backdrop-blur-md text-amber-100 p-4 rounded-2xl border border-amber-400/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-300">
                      <HeartHandshake className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        {language === 'ar' ? 'مخبز كنز الحرفي' : 'Kanz Bakery Riyadh'}
                      </h4>
                      <p className="text-xs text-amber-200/80">
                        {language === 'ar' ? 'حي العليا، الرياض' : 'Al-Olaya District, Riyadh'}
                      </p>
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="flex items-center gap-1 text-amber-400 font-bold text-sm">
                      <Star className="w-4 h-4 fill-amber-400" />
                      <span>4.9</span>
                    </div>
                    <p className="text-[10px] text-amber-200/70">1,200+ Reviews</p>
                  </div>
                </div>
              </div>

              {/* Decorative Accent Card */}
              <div className="hidden sm:block absolute -top-4 -right-4 bg-amber-900 text-amber-100 p-3 rounded-2xl shadow-xl text-xs font-semibold border border-amber-700/50 transform rotate-3">
                {language === 'ar' ? '🥐 كرواسون الهيل والفستق الطازج' : '🥐 Fresh Pistachio Croissants'}
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
