export enum MaterialType {
  GOLD = 'GOLD',
  SILVER = 'SILVER',
}

export type CurrencyCode = 'USD' | 'INR' | 'EUR' | 'GBP' | 'AED';

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  USD: '$',
  INR: '₹',
  EUR: '€',
  GBP: '£',
  AED: 'AED'
};

export type GoldKarat = '24K' | '22K' | '18K' | '14K' | '10K' | '9K';
export type JewelryColor = 'Yellow Gold' | 'White Gold' | 'Rose Gold' | 'Silver' | 'Oxidized Silver' | 'Rhodium Plated';

export type ProductCategory = 'Bangles' | 'Bracelets' | 'Necklace' | 'Pendant' | 'Rings' | 'Studs' | 'Other';
export type Gender = 'Men' | 'Unisex' | 'Women';
export type StoneType = 'None' | 'Natural Diamond' | 'Lab Grown Diamond' | 'Gemstone' | 'CZ';

export interface ProductMedia {
  type: 'image' | 'video';
  url: string;
}

export interface MetalRates {
  goldRate: number; // Price per gram (Base 24K)
  silverRate: number; // Price per gram
}

export interface Product {
  id: string;
  name: string;
  material: MaterialType;
  karat?: GoldKarat; // Default or Base Karat
  color: JewelryColor; // Default Color
  category: ProductCategory;
  gender: Gender;
  weight: number; // Gross weight in grams (Metal + Stone)
  makingCharges: number; 
  makingChargesType: 'FIXED' | 'PERCENTAGE'; 
  
  // Stone Details
  stoneType?: StoneType; 
  stoneCharges: number; // Used for Gemstones/CZ fixed cost
  stoneWeight?: number; // In Carats (for Diamonds)
  stonePricePerCarat?: number; // For Diamonds
  
  discountPercent: number; 
  media: ProductMedia[]; // Multiple images/videos
  description: string;
  stock: number;
}

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  image?: string;
  details: string; // e.g., "22K Yellow Gold"
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  date: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
}