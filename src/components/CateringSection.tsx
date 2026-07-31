import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CATERING_PACKAGES } from '../data/mockData';
import { BulkOrderForm, CateringPackage } from '../types';
import { Calendar, Users, Calculator, Check, Clock, MapPin, Coffee, Utensils, Sparkles, Send, FileText, CheckCircle2 } from 'lucide-react';

export const CateringSection: React.FC = () => {
  const { t, language, isRtl } = useLanguage();

  // Calculator State
  const [guestCount, setGuestCount] = useState<number>(25);

  // Booking Form State
  const [selectedPackage, setSelectedPackage] = useState<CateringPackage | null>(null);
  const [formData, setFormData] = useState<BulkOrderForm>({
    eventType: 'corporate',
    eventDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 3 days in advance
    eventTime: '09:00',
    guestCount: 25,
    deliveryType: 'delivery',
    deliveryAddress: '',
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    customRequests: '',
    specialDietaryNeeds: ''
  });

  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [bookingReference, setBookingReference] = useState<string>('');

  // Calculations for portion estimator
  const calculatedCroissants = Math.ceil(guestCount * 1.2);
  const calculatedSavory = Math.ceil(guestCount * 1.5);
  const calculatedSweets = Math.ceil(guestCount * 2.0);
  const calculatedLoaves = Math.ceil(guestCount / 6);
  const calculatedCoffeeFlasks = Math.ceil(guestCount / 8);

  // Price estimate
  const basePricePerGuest = selectedPackage ? selectedPackage.pricePerPerson : 45;
  const estimatedTotalPrice = formData.guestCount * basePricePerGuest;

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.contactName || !formData.contactPhone) return;

    const refNo = `KANZ-CAT-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingReference(refNo);
    setBookingSuccess(true);
  };

  return (
    <section id="catering" className="py-16 bg-gradient-to-b from-amber-100/30 to-amber-50/60 border-b border-amber-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-200/70 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5 text-amber-700" />
            <span>{language === 'ar' ? 'بوفيهات وضيافة كنز' : 'Kanz Catering & Events'}</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold text-amber-950 ${isRtl ? 'font-arabic-title' : 'font-serif-title'}`}>
            {t('cateringTitle')}
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            {t('cateringSubtitle')}
          </p>
        </div>

        {/* Portion Calculator Tool */}
        <div className="mb-16 bg-white rounded-3xl p-6 sm:p-8 border border-amber-200/80 shadow-md">
          <div className="max-w-4xl mx-auto space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-amber-950">{t('portionCalculatorTitle')}</h3>
                  <p className="text-xs text-stone-500">{t('portionCalculatorDesc')}</p>
                </div>
              </div>

              {/* Guest Count Input Slider */}
              <div className="flex items-center gap-3 bg-amber-50 p-2 rounded-xl border border-amber-200">
                <Users className="w-4 h-4 text-amber-700" />
                <span className="text-xs font-bold text-amber-950">{t('guestCountLabel')}</span>
                <input
                  type="number"
                  min={5}
                  max={500}
                  value={guestCount}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 10;
                    setGuestCount(val);
                    setFormData((prev) => ({ ...prev, guestCount: val }));
                  }}
                  className="w-16 px-2 py-1 bg-white border border-amber-300 rounded-lg text-center font-bold text-amber-900 text-sm focus:outline-none"
                />
              </div>
            </div>

            {/* Calculated Quantities Spread */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/60 text-center space-y-1">
                <span className="text-2xl font-extrabold text-amber-900">{calculatedCroissants}</span>
                <p className="text-xs font-semibold text-stone-700">{t('croissantsCount')}</p>
              </div>

              <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/60 text-center space-y-1">
                <span className="text-2xl font-extrabold text-amber-900">{calculatedSavory}</span>
                <p className="text-xs font-semibold text-stone-700">{t('savoryBitesCount')}</p>
              </div>

              <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/60 text-center space-y-1">
                <span className="text-2xl font-extrabold text-amber-900">{calculatedSweets}</span>
                <p className="text-xs font-semibold text-stone-700">{t('sweetMiniaturesCount')}</p>
              </div>

              <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/60 text-center space-y-1">
                <span className="text-2xl font-extrabold text-amber-900">{calculatedLoaves}</span>
                <p className="text-xs font-semibold text-stone-700">{t('breadLoavesCount')}</p>
              </div>

              <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/60 text-center space-y-1 col-span-2 sm:col-span-1">
                <span className="text-2xl font-extrabold text-amber-900">{calculatedCoffeeFlasks}</span>
                <p className="text-xs font-semibold text-stone-700">{t('coffeeBoxesCount')}</p>
              </div>
            </div>

          </div>
        </div>

        {/* Curated Packages */}
        <div className="mb-16 space-y-6">
          <h3 className={`text-2xl font-bold text-amber-950 text-center ${isRtl ? 'font-arabic-title' : 'font-serif-title'}`}>
            {t('cateringPackagesTitle')}
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CATERING_PACKAGES.map((pkg) => {
              const isSelected = selectedPackage?.id === pkg.id;
              const title = language === 'ar' ? pkg.titleAr : pkg.titleEn;
              const desc = language === 'ar' ? pkg.descAr : pkg.descEn;
              const itemsList = language === 'ar' ? pkg.itemsAr : pkg.itemsEn;

              return (
                <div
                  key={pkg.id}
                  className={`bg-white rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
                    isSelected
                      ? 'border-2 border-amber-700 shadow-xl ring-2 ring-amber-400/30'
                      : 'border-amber-200/80 shadow-xs hover:shadow-md'
                  }`}
                >
                  <div className="relative h-48 bg-amber-100">
                    <img src={pkg.image} alt={title} className="w-full h-full object-cover" />
                    {pkg.popular && (
                      <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-amber-800 text-amber-50 text-[10px] font-bold uppercase tracking-wider">
                        {language === 'ar' ? 'الباقة الأكثر طلباً' : 'Most Popular'}
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-lg text-amber-950">{title}</h4>
                        <span className="font-extrabold text-amber-900 text-sm">
                          {pkg.pricePerPerson} {t('currencySymbol')} <span className="text-xs font-normal text-stone-500">{t('pricePerPerson')}</span>
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">{desc}</p>

                      {/* Package Items List */}
                      <ul className="pt-2 space-y-1.5 border-t border-amber-100 text-xs text-stone-700">
                        {itemsList.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPackage(pkg);
                        setFormData((prev) => ({ ...prev, packageId: pkg.id }));
                      }}
                      className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-900 text-amber-50 shadow-sm'
                          : 'bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300'
                      }`}
                    >
                      {isSelected ? t('selectedPackage') : t('selectPackage')}
                    </button>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Schedule Form */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-amber-200/90 shadow-xl max-w-4xl mx-auto">
          
          <div className="text-center mb-8 space-y-1">
            <h3 className={`text-2xl font-bold text-amber-950 ${isRtl ? 'font-arabic-title' : 'font-serif-title'}`}>
              {t('bookingFormTitle')}
            </h3>
            <p className="text-xs text-stone-500">
              {language === 'ar'
                ? 'يرجى إدخال تفاصيل المناسبة لحجز البوفيه أو الطلب الكبير'
                : 'Enter your event parameters to schedule your catering team.'}
            </p>
          </div>

          {bookingSuccess ? (
            <div className="p-8 text-center space-y-5 bg-amber-50/70 rounded-2xl border border-amber-200">
              <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
              <h4 className="text-2xl font-bold text-amber-950">{t('bookingSuccessTitle')}</h4>
              <p className="text-sm text-stone-700 max-w-lg mx-auto">
                {t('bookingSuccessMsg')}
              </p>
              <div className="inline-block px-4 py-2 rounded-xl bg-amber-200/80 text-amber-950 font-mono font-bold text-sm">
                {t('bookingReference')} {bookingReference}
              </div>
              <div>
                <button
                  onClick={() => setBookingSuccess(false)}
                  className="px-6 py-2.5 rounded-xl bg-amber-800 text-amber-50 font-bold text-xs cursor-pointer hover:bg-amber-900"
                >
                  {language === 'ar' ? 'حجز طلب آخر' : 'Schedule Another Request'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitBooking} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Event Type */}
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1.5">
                    {t('eventTypeLabel')}
                  </label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-amber-50/50 border border-amber-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  >
                    <option value="corporate">{t('eventTypes.corporate')}</option>
                    <option value="wedding">{t('eventTypes.wedding')}</option>
                    <option value="gathering">{t('eventTypes.gathering')}</option>
                    <option value="bulkOrder">{t('eventTypes.bulkOrder')}</option>
                    <option value="customCake">{t('eventTypes.customCake')}</option>
                  </select>
                </div>

                {/* Guest Count */}
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1.5">
                    {t('guestCountLabel')}
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={1000}
                    value={formData.guestCount}
                    onChange={(e) => setFormData({ ...formData, guestCount: parseInt(e.target.value) || 10 })}
                    className="w-full px-4 py-3 rounded-xl bg-amber-50/50 border border-amber-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600 font-bold"
                  />
                </div>

                {/* Event Date */}
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1.5">
                    {t('eventDateLabel')}
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-amber-50/50 border border-amber-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>

                {/* Event Time */}
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1.5">
                    {t('eventTimeLabel')}
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.eventTime}
                    onChange={(e) => setFormData({ ...formData, eventTime: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-amber-50/50 border border-amber-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>

              </div>

              {/* Fulfillment Method */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-amber-950">
                  {t('fulfillmentLabel')}
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, deliveryType: 'delivery' })}
                    className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      formData.deliveryType === 'delivery'
                        ? 'bg-amber-800 text-amber-50 border-amber-800 shadow-xs'
                        : 'bg-amber-50/50 text-stone-700 border-amber-200'
                    }`}
                  >
                    <MapPin className="w-4 h-4" />
                    <span>{t('delivery')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, deliveryType: 'pickup' })}
                    className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      formData.deliveryType === 'pickup'
                        ? 'bg-amber-800 text-amber-50 border-amber-800 shadow-xs'
                        : 'bg-amber-50/50 text-stone-700 border-amber-200'
                    }`}
                  >
                    <Utensils className="w-4 h-4" />
                    <span>{t('pickup')}</span>
                  </button>
                </div>
              </div>

              {/* Delivery Address */}
              {formData.deliveryType === 'delivery' && (
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1.5">
                    {t('deliveryAddressLabel')} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={t('addressPlaceholder')}
                    value={formData.deliveryAddress}
                    onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-amber-50/50 border border-amber-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>
              )}

              {/* Contact Info Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1.5">
                    {t('contactNameLabel')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-amber-50/50 border border-amber-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1.5">
                    {t('contactPhoneLabel')} *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="050XXXXXXX"
                    value={formData.contactPhone}
                    onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-amber-50/50 border border-amber-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1.5">
                    {t('contactEmailLabel')}
                  </label>
                  <input
                    type="email"
                    value={formData.contactEmail}
                    onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-amber-50/50 border border-amber-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>
              </div>

              {/* Custom Requests */}
              <div>
                <label className="block text-xs font-bold text-amber-950 mb-1.5">
                  {t('customRequestsLabel')}
                </label>
                <textarea
                  rows={3}
                  placeholder={t('customRequestsPlaceholder')}
                  value={formData.customRequests}
                  onChange={(e) => setFormData({ ...formData, customRequests: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-amber-50/50 border border-amber-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600 resize-none"
                />
              </div>

              {/* Estimate & Submit */}
              <div className="p-4 rounded-2xl bg-amber-100/80 border border-amber-300 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-amber-800 font-semibold">{t('estimatedTotal')}</span>
                  <div className="text-2xl font-extrabold text-amber-950">
                    ~ {estimatedTotalPrice} {t('currencySymbol')}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-amber-800 hover:bg-amber-900 text-amber-50 font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-amber-200" />
                  <span>{t('submitBooking')}</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
