import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuItem, CartItem, Review } from '../types';
import { MENU_ITEMS as initialMenuItems, INITIAL_REVIEWS } from '../data/mockData';

interface CartContextType {
  cart: CartItem[];
  menuItems: MenuItem[];
  addToCart: (item: MenuItem, quantity?: number, instructions?: string) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
  vatAmount: number;
  totalPrice: number;
  addReviewToItem: (itemId: string, review: Omit<Review, 'id' | 'date'>) => void;
  bakeryReviews: Review[];
  addGeneralBakeryReview: (review: Omit<Review, 'id' | 'date'>) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('kanz_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    try {
      const saved = localStorage.getItem('kanz_items');
      return saved ? JSON.parse(saved) : initialMenuItems;
    } catch {
      return initialMenuItems;
    }
  });

  const [bakeryReviews, setBakeryReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('kanz_bakery_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  useEffect(() => {
    localStorage.setItem('kanz_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('kanz_items', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('kanz_bakery_reviews', JSON.stringify(bakeryReviews));
  }, [bakeryReviews]);

  const addToCart = (item: MenuItem, quantity = 1, instructions = '') => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.item.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        if (instructions) {
          updated[existingIndex].specialInstructions = instructions;
        }
        return updated;
      }
      return [...prev, { item, quantity, specialInstructions: instructions }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.item.id === itemId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => setCart([]);

  const totalCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const subtotal = cart.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  const vatAmount = subtotal * 0.15; // 15% VAT included/calculated
  const totalPrice = subtotal; // Assuming menu prices include 15% VAT in Middle East standard

  const addReviewToItem = (itemId: string, reviewData: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };

    setMenuItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === itemId) {
          const updatedReviews = [newReview, ...(item.reviews || [])];
          const newRatingCount = (item.ratingCount || 0) + 1;
          const totalRatingSum = (item.rating * item.ratingCount) + reviewData.rating;
          const newAverageRating = parseFloat((totalRatingSum / newRatingCount).toFixed(2));

          return {
            ...item,
            rating: newAverageRating,
            ratingCount: newRatingCount,
            reviews: updatedReviews
          };
        }
        return item;
      })
    );

    // Also add to general reviews list
    setBakeryReviews((prev) => [newReview, ...prev]);
  };

  const addGeneralBakeryReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setBakeryReviews((prev) => [newReview, ...prev]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        menuItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalCount,
        subtotal,
        vatAmount,
        totalPrice,
        addReviewToItem,
        bakeryReviews,
        addGeneralBakeryReview
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
