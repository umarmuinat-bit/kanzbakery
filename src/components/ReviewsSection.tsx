import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { Star, MessageSquare, Plus, Check, Heart, Award } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const { t, language, isRtl } = useLanguage();
  const { bakeryReviews, addGeneralBakeryReview } = useCart();

  const [writeModalOpen, setWriteModalOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [userName, setUserName] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;

    addGeneralBakeryReview({
      userName: userName.trim(),
      rating,
      comment: comment.trim() || (language === 'ar' ? 'مخبز ممتاز ومقبلات رائعة!' : 'Wonderful bakery with fresh goods!'),
      itemTitle: language === 'ar' ? 'تجربة مخبز كنز' : 'Kanz Bakery Experience'
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setWriteModalOpen(false);
      setUserName('');
      setComment('');
    }, 1600);
  };

  return (
    <section id="reviews" className="py-16 bg-amber-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-200/70 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-600" />
            <span>{language === 'ar' ? 'آراء ورضا العملاء' : 'Guest Testimonials'}</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold text-amber-950 ${isRtl ? 'font-arabic-title' : 'font-serif-title'}`}>
            {t('reviewsSectionTitle')}
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            {t('reviewsSectionSubtitle')}
          </p>
        </div>

        {/* Rating Summary Header Banner */}
        <div className="mb-12 bg-white rounded-3xl p-6 sm:p-8 border border-amber-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-amber-900 text-amber-300 flex flex-col items-center justify-center font-extrabold shadow-md">
              <span className="text-2xl leading-none">4.9</span>
              <span className="text-[10px] text-amber-200/80 mt-1">/ 5.0</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-5 h-5 fill-amber-400" />
                ))}
              </div>
              <h4 className="font-bold text-amber-950 text-base">{t('overallRating')}</h4>
              <p className="text-xs text-stone-500">
                {t('basedOn')} 1,240+ {t('verifiedBuyers')}
              </p>
            </div>
          </div>

          <button
            onClick={() => setWriteModalOpen(true)}
            className="px-6 py-3.5 rounded-xl bg-amber-800 hover:bg-amber-900 text-amber-50 font-bold text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
          >
            <Plus className="w-4 h-4 text-amber-200" />
            <span>{t('writeReviewForBakery')}</span>
          </button>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bakeryReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 rounded-2xl border border-amber-200/70 shadow-2xs hover:shadow-md transition-shadow space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
                    {rev.userName.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-amber-950">{rev.userName}</h5>
                    <p className="text-[10px] text-stone-400">{rev.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
              </div>

              {rev.itemTitle && (
                <div className="inline-block px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-900 font-semibold text-[11px] border border-amber-200/60">
                  {rev.itemTitle}
                </div>
              )}

              <p className="text-stone-700 text-sm leading-relaxed">
                "{rev.comment}"
              </p>

              {rev.tags && rev.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {rev.tags.map((tg, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-amber-100/60 text-amber-900 text-[10px] font-medium">
                      ✓ {tg}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>

      {/* Write General Review Modal */}
      {writeModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-amber-50 rounded-3xl max-w-lg w-full border border-amber-200 shadow-2xl p-6 relative">
            <h3 className="font-bold text-xl text-amber-950 mb-4">{t('writeReviewForBakery')}</h3>
            
            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <Check className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-amber-950 text-lg">{t('reviewSubmitted')}</h4>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">{t('yourRating')}</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setRating(s)}
                        className="p-1 cursor-pointer"
                      >
                        <Star className={`w-7 h-7 ${s <= rating ? 'text-amber-500 fill-amber-400' : 'text-stone-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">{t('yourName')} *</label>
                  <input
                    type="text"
                    required
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-300 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">{t('yourComment')}</label>
                  <textarea
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-amber-300 text-sm focus:outline-none resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setWriteModalOpen(false)}
                    className="flex-1 py-2.5 rounded-xl bg-amber-100 text-amber-950 font-bold text-xs cursor-pointer hover:bg-amber-200"
                  >
                    {language === 'ar' ? 'إلغاء' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-amber-800 text-amber-50 font-bold text-xs cursor-pointer hover:bg-amber-900 shadow-sm"
                  >
                    {t('submitReview')}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </section>
  );
};
