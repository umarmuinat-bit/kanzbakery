export type Language = 'en' | 'ar';

export type CategoryId = 'all' | 'bread' | 'pastries' | 'sweets' | 'cakes' | 'drinks' | 'savory';

export interface Category {
  id: CategoryId;
  nameEn: string;
  nameAr: string;
  icon: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  itemTitle?: string;
  tags?: string[];
}

export interface MenuItem {
  id: string;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  price: number; // In SAR (س.ر)
  category: CategoryId;
  image: string;
  rating: number;
  ratingCount: number;
  calories: number;
  prepTimeMinutes: number;
  isPopular?: boolean;
  isNew?: boolean;
  dietaryTags: ('organic' | 'gluten-free' | 'vegan' | 'nut-free' | 'halal')[];
  ingredientsEn: string[];
  ingredientsAr: string[];
  reviews: Review[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

export interface CateringPackage {
  id: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  pricePerPerson: number;
  minGuests: number;
  itemsEn: string[];
  itemsAr: string[];
  image: string;
  popular?: boolean;
}

export interface BulkOrderForm {
  eventType: string;
  eventDate: string;
  eventTime: string;
  guestCount: number;
  packageId?: string;
  deliveryType: 'pickup' | 'delivery';
  deliveryAddress: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  customRequests: string;
  specialDietaryNeeds: string;
}

export interface BakeryStory {
  foundedYear: number;
  taglineEn: string;
  taglineAr: string;
  historyEn: string;
  historyAr: string;
  missionEn: string;
  missionAr: string;
  addressEn: string;
  addressAr: string;
  phone: string;
  email: string;
  openingHoursEn: string;
  openingHoursAr: string;
}
