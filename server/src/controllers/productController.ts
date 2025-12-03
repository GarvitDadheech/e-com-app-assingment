import { Request, Response } from 'express';
import Product from '../models/Product';

export const getAllProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { q, category, page, limit } = req.query;
    const filter: any = {};

    if (q) {
      filter.name = { $regex: q as string, $options: 'i' };
    }

    if (category) {
      filter.category = category;
    }

    const pageNum = parseInt(page as string) || 1;
    const limitNum = parseInt(limit as string) || 100;
    const skip = (pageNum - 1) * limitNum;

    const products = await Product.find(filter)
      .limit(limitNum)
      .skip(skip)
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err instanceof Error ? err.message : 'Unknown error' });
  }
};

export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err instanceof Error ? err.message : 'Unknown error' });
  }
};

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, price, imageUrl, category, description, stock } = req.body;

    if (!name || !price) {
      res.status(400).json({ error: 'Name and price are required' });
      return;
    }

    const product = new Product({
      name,
      price,
      imageUrl,
      category,
      description,
      stock: stock || 0,
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ 
      error: 'Bad request', 
      details: err instanceof Error ? err.message : 'Unknown error' 
    });
  }
};

export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, price, imageUrl, category, description, stock } = req.body;
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, price, imageUrl, category, description, stock },
      { new: true, runValidators: true }
    );

    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    res.json(product);
  } catch (err) {
    res.status(400).json({ 
      error: 'Bad request', 
      details: err instanceof Error ? err.message : 'Unknown error' 
    });
  }
};

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    res.json({ message: 'Product deleted successfully', product });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err instanceof Error ? err.message : 'Unknown error' });
  }
};

