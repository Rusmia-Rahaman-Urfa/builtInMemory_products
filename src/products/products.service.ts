import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateProductDto } from './dto/create-product.dto.js';
import type { UpdateProductDto } from './dto/update-product.dto.js';
import type { Product } from './interfaces/product.interface.js';

/** Optional filters supported by GET /products. All filters are combinable. */
export interface ProductFilters {
  category?: string;
  inStock?: boolean;
  minPrice?: number;
  maxPrice?: number;
}

/**
 * ProductsService owns the in-memory product catalog and all business logic.
 *
 * It intentionally has no HTTP/request/response dependencies; the controller
 * handles transport concerns and delegates data operations here.
 */
@Injectable()
export class ProductsService {
  /** In-memory product store (seeded with 9 apparel items). */
  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Classic Crew Neck T-Shirt',
      description: 'Soft cotton crew neck tee for everyday wear.',
      price: 799,
      category: 't-shirts',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['White', 'Black', 'Navy'],
      inStock: true,
    },
    {
      id: 2,
      name: 'Graphic Print T-Shirt',
      description: 'Relaxed-fit tee with a bold front graphic print.',
      price: 999,
      category: 't-shirts',
      sizes: ['S', 'M', 'L'],
      colors: ['Black', 'Olive'],
      inStock: true,
    },
    {
      id: 3,
      name: 'Oversized V-Neck T-Shirt',
      description: 'Lightweight oversized V-neck t-shirt with a draped fit.',
      price: 1199,
      category: 't-shirts',
      sizes: ['M', 'L', 'XL'],
      colors: ['Beige', 'Charcoal'],
      inStock: false,
    },
    {
      id: 4,
      name: 'Slim Fit Denim Jeans',
      description: 'Stretch denim jeans with a modern slim silhouette.',
      price: 2499,
      category: 'jeans',
      sizes: ['30', '32', '34', '36'],
      colors: ['Indigo', 'Black'],
      inStock: true,
    },
    {
      id: 5,
      name: 'Relaxed Straight Jeans',
      description: 'Classic straight-leg jeans with a comfortable relaxed fit.',
      price: 2799,
      category: 'jeans',
      sizes: ['30', '32', '34', '36', '38'],
      colors: ['Light Blue', 'Dark Wash'],
      inStock: false,
    },
    {
      id: 6,
      name: 'Distressed Skinny Jeans',
      description: 'Skinny jeans with subtle distressing and tapered ankles.',
      price: 3199,
      category: 'jeans',
      sizes: ['28', '30', '32', '34'],
      colors: ['Grey', 'Black'],
      inStock: true,
    },
    {
      id: 7,
      name: 'Classic Bomber Jacket',
      description: 'Lightly padded bomber jacket with ribbed cuffs and hem.',
      price: 4499,
      category: 'jackets',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Olive'],
      inStock: true,
    },
    {
      id: 8,
      name: 'Lightweight Windbreaker Jacket',
      description: 'Water-resistant windbreaker for layering in transitional weather.',
      price: 3599,
      category: 'jackets',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Navy', 'Red'],
      inStock: true,
    },
    {
      id: 9,
      name: 'Denim Trucker Jacket',
      description: 'Sturdy denim trucker jacket with button-front closure.',
      price: 5299,
      category: 'jackets',
      sizes: ['M', 'L', 'XL'],
      colors: ['Blue', 'Washed Black'],
      inStock: false,
    },
  ];

  /** Internal counter used to generate unique product IDs. */
  private nextId = this.calculateNextId();

  /**
   * Returns all products, optionally filtered by category/inStock/price range.
   * Filters are optional and combinable; no-match returns an empty array.
   */
  findAll(filters: ProductFilters = {}): Product[] {
    const { category, inStock, minPrice, maxPrice } = filters;

    return this.products.filter((product) => {
      // Category filter is case-insensitive for a friendlier API.
      if (
        category !== undefined &&
        product.category.toLowerCase() !== category.toLowerCase()
      ) {
        return false;
      }

      if (inStock !== undefined && product.inStock !== inStock) {
        return false;
      }

      if (minPrice !== undefined && product.price < minPrice) {
        return false;
      }

      if (maxPrice !== undefined && product.price > maxPrice) {
        return false;
      }

      return true;
    });
  }

  /**
   * Returns a single product by ID.
   * Throws NotFoundException when the product does not exist.
   */
  findOne(id: number): Product {
    const product = this.products.find((item) => item.id === id);
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  /**
   * Returns products in the given category.
   * Unknown categories return an empty array (not a 404).
   */
  findByCategory(category: string): Product[] {
    return this.products.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase(),
    );
  }

  /**
   * Creates a new product, assigns a unique ID, and stores it in memory.
   */
  create(dto: CreateProductDto): Product {
    const product: Product = {
      id: this.nextId++,
      ...dto,
    };

    this.products.push(product);
    return product;
  }

  /**
   * Partially updates an existing product.
   * Only provided fields are changed; untouched fields are preserved.
   */
  update(id: number, dto: UpdateProductDto): Product {
    const existing = this.findOne(id);
    const updated: Product = { ...existing, ...dto };

    const index = this.products.findIndex((item) => item.id === id);
    this.products[index] = updated;

    return updated;
  }

  /**
   * Removes a product by ID.
   * Throws NotFoundException when the product does not exist.
   */
  remove(id: number): void {
    const index = this.products.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    this.products.splice(index, 1);
  }

  /** Computes the next ID from the current seed data. */
  private calculateNextId(): number {
    const maxId = this.products.reduce((max, product) => Math.max(max, product.id), 0);
    return maxId + 1;
  }
}
