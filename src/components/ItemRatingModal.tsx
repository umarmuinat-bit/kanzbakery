import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { MenuItem } from '../types';
import { Star, X, Check, MessageSquare, Tag, Heart } from 'lucide-react';

interface ItemRatingModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export const ItemRatingModal: React.FC<ItemRatingModalProps> = ({ item, onClose }) => {
  const { t, language, isRtl } = useLanguage();
  const { addReviewToItem } = useCart();

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [userName, setUserName] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState<boolean>(false);

  if (!item) return null;

  const itemTitle = language === 'ar' ? item.nameAr : item.nameEn;

  const availableTags = [
    { key: 'tagFresh', label: t('tagFresh') },
    { key: 'tagCrispy', label: t('tagCrispy') },
    { key: 'tagAromatic', label: t('tagAromatic') },
    { key: 'tagSweetness', label: t('tagSweetness') },
  ];

  const toggleTag = (tagLabel: string) => {
    if (selectedTags.includes(tagLabel)) {
      setSelectedTags(selectedTags.filter((t) => t !== tagLabel));
    } else {
      setSelectedTags([...selectedTags, tagLabel]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;

    addReviewToItem(item.id, {
      userName: userName.trim(),
      rating,
      comment: comment.trim() || (language === 'ar' ? 'منتج رائع وطازج جداً!' : 'Delicious and freshly baked!'),
      itemTitle,
      tags: selectedTags
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-amber-50 rounded-3xl max-w-lg w-full border border-amber-200 shadow-2xl overflow-hidden relative">
        
        {/* Header Bar */}
        <div className="bg-amber-900 text-amber-50 p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-800 flex items-center justify-center text-amber-300">
              <Star className="w-5 h-5 fill-amber-300" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">{t('rateTitle')}</h3>
              <p className="text-xs text-amber-200/80">{itemTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-amber-200 hover:bg-amber-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-inner animate-bounce">
              <Check className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-amber-950">{t('reviewSubmitted')}</h4>
            <p className="text-xs text-stone-600">
              {language === 'ar'
                ? 'تقييمك يساعد باقي الزوار على اختيار أفضل المخبوزات!'
                : 'Your review helps other guests choose the best bakery items!'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            
            {/* Star Selector */}
            <div className="text-center space-y-2 bg-white/80 p-4 rounded-2xl border border-amber-200/60">
              <label className="block text-xs font-bold text-amber-900 uppercase tracking-wider">
                {t('yourRating')}
              </label>
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1.5 focus:outline-none cursor-pointer transform hover:scale-125 transition-transform"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        (hoverRating || rating) >= star
                          ? 'text-amber-500 fill-amber-400'
                          : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="text-xs font-bold text-amber-800">
                {rating === 5 && (language === 'ar' ? 'ممتاز جداً 🌟' : 'Exceptional 🌟')}
                {rating === 4 && (language === 'ar' ? 'جيد جداً 👍' : 'Very Good 👍')}
                {rating === 3 && (language === 'ar' ? 'جيد 👌' : 'Good 👌')}
                {rating < 3 && (language === 'ar' ? 'مقوبل ' : 'Average')}
              </span>
            </div>

            {/* Name Input */}
            <div>
              <label className="block text-xs font-bold text-amber-950 mb-1.5">
                {t('yourName')} *
              </label>
              <input
                type="text"
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder={language === 'ar' ? 'مثال: نورة الخالد' : 'E.g., Sarah Johnson'}
                className="w-full px-4 py-3 rounded-xl bg-white border border-amber-300/80 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
              />
            </div>

            {/* Comment Area */}
            <div>
              <label className="block text-xs font-bold text-amber-950 mb-1.5 flex items-center justify-between">
                <span>{t('yourComment')}</span>
                <MessageSquare className="w-3.5 h-3.5 text-amber-700" />
              </label>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t('commentPlaceholder')}
                className="w-full px-4 py-3 rounded-xl bg-white border border-amber-300/80 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600 resize-none"
              />
            </div>

            {/* Tag Selection */}
            <div>
              <label className="block text-xs font-bold text-amber-950 mb-2 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-amber-700" />
                <span>{t('selectTags')}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {availableTags.map((tag) => {
                  const isSelected = selectedTags.includes(tag.label);
                  return (
                    <button
                      key={tag.key}
                      type="button"
                      onClick={() => toggleTag(tag.label)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-800 text-amber-50 border-amber-800'
                          : 'bg-white text-stone-700 border-amber-200 hover:bg-amber-100'
                      }`}
                    >
                      {tag.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-amber-800 hover:bg-amber-900 text-amber-50 font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              {t('submitReview')}
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
