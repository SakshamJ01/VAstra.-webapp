import type { Request, Response } from 'express';
import { Product } from '../models/product.js';

export async function getProducts(req: Request, res: Response): Promise<void> {
  try {
    const { category, query, maxPrice, sizes, colors, sort } = req.query;
    const filter: any = {};

    if (category && category !== 'all') {
      filter.category = String(category).toLowerCase();
    }

    if (query) {
      const searchRegex = new RegExp(String(query).trim(), 'i');
      filter.$or = [
        { name: searchRegex },
        { subcategory: searchRegex },
        { tags: { $in: [searchRegex] } },
      ];
    }

    if (maxPrice) {
      const priceLimit = Number(maxPrice);
      if (!isNaN(priceLimit)) {
        filter.$or = [
          { salePrice: { $lte: priceLimit, $gt: 0 } },
          { $and: [{ $or: [{ salePrice: { $exists: false } }, { salePrice: null }] }, { price: { $lte: priceLimit } }] }
        ];
      }
    }

    if (sizes) {
      const sizesArray = String(sizes).split(',').filter(Boolean);
      if (sizesArray.length > 0) {
        filter.sizes = { $in: sizesArray };
      }
    }

    if (colors) {
      const colorsArray = String(colors).split(',').filter(Boolean);
      if (colorsArray.length > 0) {
        filter.colors = { $in: colorsArray };
      }
    }

    let sortOption: any = { featured: -1, createdAt: -1 };
    if (sort === 'newest') {
      sortOption = { newArrival: -1, createdAt: -1 };
    } else if (sort === 'price-low') {
      sortOption = { price: 1 };
    } else if (sort === 'price-high') {
      sortOption = { price: -1 };
    } else if (sort === 'discount') {
      sortOption = { bestseller: -1 };
    }

    const items = await Product.find(filter).sort(sortOption);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Server error while fetching products.' });
  }
}

export async function getProductBySlug(req: Request, res: Response): Promise<void> {
  try {
    const { slug } = req.params;
    const item = await Product.findOne({ slug });
    if (!item) {
      res.status(404).json({ message: 'Product not found.' });
      return;
    }
    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Server error while fetching product.' });
  }
}

export async function getProductById(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const item = await Product.findById(id);
    if (!item) {
      res.status(404).json({ message: 'Product not found.' });
      return;
    }
    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Server error while fetching product.' });
  }
}

export async function createProduct(req: Request, res: Response): Promise<void> {
  try {
    const item = new Product(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: error instanceof Error ? error.message : 'Invalid product parameters.' });
  }
}

export async function updateProduct(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const item = await Product.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!item) {
      res.status(404).json({ message: 'Product not found.' });
      return;
    }
    res.status(200).json(item);
  } catch (error) {
    res.status(400).json({ message: error instanceof Error ? error.message : 'Failed to update product.' });
  }
}

export async function deleteProduct(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const item = await Product.findByIdAndDelete(id);
    if (!item) {
      res.status(404).json({ message: 'Product not found.' });
      return;
    }
    res.status(200).json({ message: 'Product deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Failed to delete product.' });
  }
}
