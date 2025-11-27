export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  uses: string[];
  ingredients: string;
  sku: string;
}

export type Category = 
  | 'Pain Relief' 
  | 'Cough & Cold' 
  | 'Digestive Health' 
  | 'Skin Care' 
  | 'Vitamins' 
  | 'First Aid' 
  | 'Women\'s Health' 
  | 'Men\'s Health';

export interface CartItem extends Product {
  quantity: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}
