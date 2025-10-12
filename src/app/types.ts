// types.ts
export interface BannerData {
  id: number;
  badgeIcon: string;
  badgeText: string;
  title: string;
  description: string;
  buttonText: string;
  image: string;
}

export interface ProductBadge {
  type: 'sale' | 'hot' | 'new';
  text: string;
}

export interface Product {
  id: number;
  badge?: ProductBadge;
  image: string;
  category: string;
  title: string;
  description: string;
  rating: number;
  reviewCount: number;
  currentPrice: string;
  originalPrice?: string;
  discount?: string;
}

export interface ProductCategory {
  featured: Product[];
  earbuds: Product[];
  watches: Product[];
  all: Product[];
}

export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface NavigationLink {
  href: string;
  text: string;
}

export interface AppData {
  bannerData: BannerData[];
  products: ProductCategory;
  services: Service[];
  navigation: {
    mainLinks: NavigationLink[];
    footerLinks: NavigationLink[];
  };
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderData {
  orderId: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  orderDate: string;
  estimatedDelivery: string;
}

// types.ts
export interface Product {
  id: number;
  badge?: ProductBadge;
  image: string;
  images?: string[]; // Add this for image gallery
  category: string;
  title: string;
  description: string;
  fullDescription?: string; // Add this
  brand?: string; // Add this
  rating: number;
  reviewCount: number;
  currentPrice: string;
  originalPrice?: string;
  discount?: string;
  inStock?: boolean; // Add this
  stockCount?: number; // Add this
  sku?: string; // Add this
  tags?: string[]; // Add this
  features?: string[]; // Add this
  specifications?: { // Add this
    [key: string]: string;
  };
  colors?: { name: string; value: string }[]; // Add this
  sizes?: string[]; // Add this
}