export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'phone' | 'audio' | 'wearable';
  isNew?: boolean;
  specs?: string[];
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}
