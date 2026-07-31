import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { UtensilsCrossed, Phone, Mail, MapPin, Clock, Instagram, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t, isRtl, language } = useLanguage();

  return (
    <footer className="bg-amber-950 text-amber-100 pt-12 pb-8 border-t border-amber-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-amber-900/80">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-800 flex items-center justify-center text-amber-300">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className={`text-2xl font-bold text-white ${isRtl ? 'font-arabic-title' : 'font-serif-title'}`}>
                {t('brandName')}
              </span>
            </div>
            <p className="text-amber-200/80 text-xs sm:text-sm max-w-sm leading-relaxed">
              {t('footerDesc')}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-full bg-amber-900 hover:bg-amber-800 flex items-center justify-center text-amber-300 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-amber-900 hover:bg-amber-800 flex items-center justify-center text-amber-300 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Contact */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">{t('navContact')}</h4>
            <ul className="space-y-2 text-xs text-amber-200/80">
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>Al-Olaya District, Riyadh</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>+966 50 123 4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>orders@kanzbakery.sa</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">{t('aboutHoursTitle')}</h4>
            <div className="space-y-1 text-xs text-amber-200/80">
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{t('aboutHours')}</span>
              </p>
              <p className="text-[11px] text-amber-300/70 pt-1">
                {language === 'ar' ? 'خبز طازج من الساعة 5 صباحاً' : 'Fresh batches baked every morning from 5:00 AM'}
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-amber-300/60">
          <p>© {new Date().getFullYear()} {t('brandName')}. {t('rights')}</p>
          <div className="flex gap-4">
            <span>Riyadh, Saudi Arabia</span>
            <span>•</span>
            <span>RTL & Bilingual Compatible</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
