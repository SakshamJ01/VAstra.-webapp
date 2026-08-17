export type ProductCategory = 'men' | 'women' | 'kids' | 'home';

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  salePrice?: number;
  category: ProductCategory;
  subcategory: string;
  brand: string;
  gender: 'men' | 'women' | 'kids' | 'unisex' | 'home';
  sizes: string[];
  colors: string[];
  images: string[];
  thumbnail: string;
  stock: number;
  featured: boolean;
  newArrival: boolean;
  bestseller: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};

export type ProductFiltersState = {
  query: string;
  category: string;
  maxPrice: number;
  sizes: string[];
  colors: string[];
};

export type ProductSortOption = 'featured' | 'newest' | 'price-low' | 'price-high' | 'discount';
