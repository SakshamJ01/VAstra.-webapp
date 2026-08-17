import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  price: number;
  salePrice?: number;
  category: 'men' | 'women' | 'kids' | 'home';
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
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    salePrice: { type: Number, min: 0 },
    category: { type: String, required: true, enum: ['men', 'women', 'kids', 'home'] },
    subcategory: { type: String, required: true, trim: true },
    brand: { type: String, required: true, default: 'VAStra' },
    gender: { type: String, required: true, enum: ['men', 'women', 'kids', 'unisex', 'home'] },
    sizes: { type: [String], required: true },
    colors: { type: [String], required: true },
    images: { type: [String], required: true },
    thumbnail: { type: String, required: true },
    stock: { type: Number, required: true, default: 0, min: 0 },
    featured: { type: Boolean, default: false },
    newArrival: { type: Boolean, default: false },
    bestseller: { type: Boolean, default: false },
    tags: { type: [String], default: [], index: true },
  },
  { timestamps: true }
);

export const Product = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
