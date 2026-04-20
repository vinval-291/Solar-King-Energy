export type Category = 'Solar Panels' | 'Inverters' | 'Batteries' | 'Complete Solar Kits' | 'Installation Packages';

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  image: string;
  specs?: Record<string, string>;
  isBestSeller?: boolean;
  isRecommended?: boolean;
  // Filterable Technical Specs
  wattage?: number; // In Watts
  efficiency?: number; // Percentage
  warranty?: number; // In Years
  material?: 'Monocrystalline' | 'Polycrystalline' | 'Thin Film' | 'Others';
}

export interface CartItem extends Product {
  quantity: number;
}
