export type Category = 'rings' | 'necklaces' | 'earrings' | 'bracelets';

export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  collection: string;
  category: Category;
  price: number;
  image: string;
  /** Short line shown under the name on detail pages. */
  summary: string;
  description: string;
  details: string[];
  metals: string[];
  sizes?: string[];
  bestseller?: boolean;
  isNew?: boolean;
}
