export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  primaryImage: string;
  secondaryImage: string;
  category: string;
  isNew?: boolean;
  isPureHandloom?: boolean;
  rating: number;
  reviewsCount: number;
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  spanClass: string;
}
