export type Language = 'FR' | 'EN' | 'AR';

export interface MenuItemOption {
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'starters' | 'mains' | 'pizza' | 'drinks' | 'desserts';
  price: number;
  description: string;
  imageUrl?: string;
  isPopular?: boolean;
  options?: MenuItemOption[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  selectedOptions?: MenuItemOption[];
  notes?: string;
}

export interface RestaurantConfig {
  id: string;
  name: string;
  slogan: string;
  city: string;
  address: string;
  phone: string;
  currency: string;
  primaryColor: string;
  logoUrl?: string;
  bannerUrl?: string;
  cuisineTagFr?: string;
  cuisineTagEn?: string;
  cuisineTagAr?: string;
  menu: MenuItem[];
}

export type OrderType = 'dine_in' | 'takeaway' | 'delivery';

export interface KitchenOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  type: OrderType;
  tableOrAddress: string;
  items: {
    name: string;
    quantity: number;
    price: number;
    options?: string[];
  }[];
  totalPrice: number;
  currency: string;
  timestamp: string;
  status: 'new' | 'preparing' | 'ready' | 'delivered';
  whatsappMessage: string;
}

export interface FAQItem {
  question: Record<Language, string>;
  answer: Record<Language, string>;
}
