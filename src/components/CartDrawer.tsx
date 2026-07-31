import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle2, Clock, MapPin, Store } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { t, language, isRtl } = useLanguage();
  const { cart, updateQuantity, removeFromCart, clearCart, subtotal, vatAmount, totalPrice, totalCount } = useCart();

  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery'>('pickup');
  const [specialNotes, setSpecialNotes] = useState<string>('');
  const [orderConfirmed, setOrderConfirmed] = useState<boolean>(false);
  const [orderNumber, setOrderNumber] = useState<string>('');

  if (!isOpen) return null;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const refNum = `KANZ-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(refNum);
    setOrderConfirmed(true);
  };

  const handleFinishOrder = () => {
    clearCart();
    setOrderConfirmed(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="bg-amber-50 w-full max-w-md h-full flex flex-col shadow-2xl border-s border-amber-200 relative">
        
        {/* Drawer Header */}
        <div className="bg-amber-900 text-amber-50 p-5 flex items-center justify-between border-b border-amber-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-800 flex items-center justify-center text-amber-300">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">{t('cartTitle')}</h3>
              <p className="text-xs text-amber-200/80">{totalCount} {t('items')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-amber-200 hover:bg-amber-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderConfirmed ? (
          <div className="p-8 flex-1 flex flex-col items-center justify-center text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-bold text-amber-950">{t('orderSuccessTitle')}</h4>
            <p className="text-sm text-stone-600">
              {t('orderSuccessMsg')}
            </p>
            <div className="p-3 bg-amber-200/70 rounded-xl font-mono font-bold text-amber-950 text-sm">
              {t('bookingReference')} #{orderNumber}
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 bg-white p-3 rounded-xl border border-amber-200">
              <Clock className="w-4 h-4 text-amber-700" />
              <span>{t('estimatedReady')}</span>
            </div>
            <button
              onClick={handleFinishOrder}
              className="w-full py-3.5 rounded-xl bg-amber-800 text-amber-50 font-bold text-sm shadow-md cursor-pointer hover:bg-amber-900"
            >
              {language === 'ar' ? 'العودة للمخبز' : 'Back to Bakery'}
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-amber-300 mx-auto" />
                  <p className="text-sm font-semibold text-stone-500">{t('cartEmpty')}</p>
                </div>
              ) : (
                cart.map((cartItem) => {
                  const title = language === 'ar' ? cartItem.item.nameAr : cartItem.item.nameEn;
                  return (
                    <div
                      key={cartItem.item.id}
                      className="bg-white p-4 rounded-2xl border border-amber-200/80 shadow-2xs flex gap-3 items-center"
                    >
                      <img
                        src={cartItem.item.image}
                        alt={title}
                        className="w-16 h-16 rounded-xl object-cover bg-amber-100 shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className={`font-bold text-sm text-amber-950 truncate ${isRtl ? 'font-arabic-title' : ''}`}>
                          {title}
                        </h4>
                        <p className="text-xs font-semibold text-amber-900">
                          {cartItem.item.price} {t('currencySymbol')}
                        </p>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 pt-2">
                          <button
                            onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity - 1)}
                            className="w-6 h-6 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 flex items-center justify-center font-bold cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-amber-950 px-1">{cartItem.quantity}</span>
                          <button
                            onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                            className="w-6 h-6 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 flex items-center justify-center font-bold cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="text-end shrink-0 space-y-2">
                        <span className="font-extrabold text-sm text-amber-950 block">
                          {cartItem.item.price * cartItem.quantity} {t('currencySymbol')}
                        </span>
                        <button
                          onClick={() => removeFromCart(cartItem.item.id)}
                          className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  );
                })
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-5 bg-white border-t border-amber-200 space-y-4 shadow-lg">
                
                {/* Fulfillment Selection */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('pickup')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      fulfillmentType === 'pickup'
                        ? 'bg-amber-800 text-amber-50 border-amber-800'
                        : 'bg-amber-50 text-stone-700 border-amber-200'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>{t('pickup')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillmentType('delivery')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      fulfillmentType === 'delivery'
                        ? 'bg-amber-800 text-amber-50 border-amber-800'
                        : 'bg-amber-50 text-stone-700 border-amber-200'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{t('delivery')}</span>
                  </button>
                </div>

                {/* Notes Input */}
                <div>
                  <input
                    type="text"
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    placeholder={t('specialNotes')}
                    className="w-full px-3 py-2 rounded-xl bg-amber-50/50 border border-amber-200 text-xs focus:outline-none"
                  />
                </div>

                {/* Pricing Summary */}
                <div className="space-y-1.5 text-xs text-stone-600 pt-1">
                  <div className="flex justify-between">
                    <span>{t('subtotal')}</span>
                    <span>{subtotal.toFixed(2)} {t('currencySymbol')}</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-stone-400">
                    <span>{t('vat')}</span>
                    <span>({vatAmount.toFixed(2)} {t('currencySymbol')})</span>
                  </div>
                  <div className="flex justify-between font-extrabold text-sm text-amber-950 pt-2 border-t border-amber-100">
                    <span>{t('total')}</span>
                    <span>{totalPrice.toFixed(2)} {t('currencySymbol')}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 rounded-xl bg-amber-800 hover:bg-amber-900 text-amber-50 font-bold text-sm shadow-md transition-all cursor-pointer active:scale-95"
                >
                  {t('proceedCheckout')} ({totalPrice.toFixed(2)} {t('currencySymbol')})
                </button>

              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};
