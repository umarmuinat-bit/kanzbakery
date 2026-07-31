import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Compass, Flame, ShieldCheck, Heart, MapPin, Clock, Phone, Mail, Award } from 'lucide-react';

export const AboutUs: React.FC = () => {
  const { t, isRtl, language } = useLanguage();

  return (
    <section id="about" className="py-16 bg-gradient-to-b from-amber-50/20 to-amber-100/30 border-b border-amber-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-200/60 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-amber-700" />
            <span>{t('aboutTitle')}</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold text-amber-950 ${isRtl ? 'font-arabic-title' : 'font-serif-title'}`}>
            {t('aboutSubtitle')}
          </h2>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          
          {/* Story Text */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className={`text-2xl sm:text-3xl font-bold text-amber-950 ${isRtl ? 'font-arabic-title' : 'font-serif-title'}`}>
              {t('aboutStoryTitle')}
            </h3>
            <p className="text-stone-700 text-base sm:text-lg leading-relaxed">
              {t('aboutStoryText')}
            </p>
            <div className="p-5 rounded-2xl bg-amber-100/60 border border-amber-200/80 space-y-2">
              <h4 className="font-bold text-amber-900 text-sm flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-700" />
                {language === 'ar' ? 'التزام كنز بالحرفية والأصالة' : 'Kanz Commitment to Craftsmanship'}
              </h4>
              <p className="text-xs sm:text-sm text-stone-600">
                {language === 'ar'
                  ? 'نعيد اكتشاف الأفران الحجرية القديمة ونمزجها بأرقى المعايير العالمية لتقديم تجربة تذوق استثنائية لكل زائر.'
                  : 'We rediscover ancient stone ovens combined with world-class standards to deliver an extraordinary tasting experience for every guest.'}
              </p>
            </div>
          </div>

          {/* Story Photo Mosaic */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=600&q=80"
              alt="Sourdough stone baking"
              className="rounded-2xl shadow-md h-52 w-full object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80"
              alt="Artisanal sweets"
              className="rounded-2xl shadow-md h-52 w-full object-cover mt-6"
            />
          </div>

        </div>

        {/* 3 Pillars of Kanz */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          <div className="bg-white p-6 rounded-2xl border border-amber-200/80 shadow-xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Flame className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-amber-950">{t('aboutPillar1Title')}</h4>
            <p className="text-sm text-stone-600 leading-relaxed">{t('aboutPillar1Desc')}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-amber-200/80 shadow-xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-amber-950">{t('aboutPillar2Title')}</h4>
            <p className="text-sm text-stone-600 leading-relaxed">{t('aboutPillar2Desc')}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-amber-200/80 shadow-xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-amber-950">{t('aboutPillar3Title')}</h4>
            <p className="text-sm text-stone-600 leading-relaxed">{t('aboutPillar3Desc')}</p>
          </div>

        </div>

        {/* Storefront Location & Hours Card */}
        <div className="bg-gradient-to-r from-amber-900 to-amber-950 text-amber-50 rounded-3xl p-8 sm:p-10 shadow-xl border border-amber-800/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-800/80 text-amber-200 text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{t('aboutLocationTitle')}</span>
              </div>
              <h3 className={`text-2xl sm:text-3xl font-bold text-white ${isRtl ? 'font-arabic-title' : 'font-serif-title'}`}>
                {language === 'ar' ? 'زوروا مخبز كنز بالرياض' : 'Visit Our Flagship Bakery Store in Riyadh'}
              </h3>
              <p className="text-amber-200/90 text-sm sm:text-base leading-relaxed">
                {t('aboutAddress')}
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm text-amber-100">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>{t('aboutHours')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>+966 50 123 4567</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row gap-3 justify-end">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-sm shadow-md transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                <span>{language === 'ar' ? 'عرض خريطة الموقع' : 'Open Store Location'}</span>
              </a>
              <a
                href="https://wa.me/966501234567"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-xl bg-amber-800/80 hover:bg-amber-800 text-amber-100 font-bold text-sm border border-amber-700/80 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <Phone className="w-4 h-4 text-amber-300" />
                <span>{language === 'ar' ? 'تواصل واتساب' : 'WhatsApp Us'}</span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
