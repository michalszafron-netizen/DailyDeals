export interface Deal {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  isFlashSale?: boolean;
  isVerified?: boolean;
  isLimitedStock?: boolean;
  isEndingSoon?: boolean;
  isHot?: boolean;
  tag?: string;
}

export type Category = 'All Deals' | 'Tech' | 'Home' | 'Fashion' | 'Gaming' | 'Appliances' | 'Beauty';
