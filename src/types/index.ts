export type Category = 'appetizers' | 'mains' | 'beverages' | 'sides';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image_path: string;
  squareCatalogId: string | null;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}
