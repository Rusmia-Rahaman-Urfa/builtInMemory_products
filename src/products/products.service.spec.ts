import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import { NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service.js';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(() => {
    // Fresh instance per test so the in-memory store is isolated.
    service = new ProductsService();
  });

  it('UT-01: findAll() returns all 9 seeded products when no filters are provided', () => {
    const result = service.findAll();

    assert.equal(result.length, 9);
  });

  it("UT-02: findAll() filters by category 'jeans' (case-insensitive)", () => {
    const result = service.findAll({ category: 'JEANS' });

    assert.ok(result.length > 0);
    assert.ok(result.every((product) => product.category.toLowerCase() === 'jeans'));
  });

  it('UT-03: findAll() filters by inStock=true', () => {
    const result = service.findAll({ inStock: true });

    assert.ok(result.length > 0);
    assert.ok(result.every((product) => product.inStock === true));
  });

  it('UT-04: findAll() filters by minPrice and maxPrice range', () => {
    const result = service.findAll({ minPrice: 1000, maxPrice: 5000 });

    assert.ok(result.length > 0);
    assert.ok(result.every((product) => product.price >= 1000 && product.price <= 5000));
  });

  it('UT-05: findAll() applies combined filters (category + inStock + minPrice)', () => {
    const result = service.findAll({ category: 'jackets', inStock: true, minPrice: 2000 });

    assert.ok(result.length > 0);
    assert.ok(
      result.every(
        (product) =>
          product.category.toLowerCase() === 'jackets' &&
          product.inStock === true &&
          product.price >= 2000,
      ),
    );
  });

  it('UT-06: findAll() returns empty array when no products match', () => {
    const result = service.findAll({ minPrice: 999999 });

    assert.deepEqual(result, []);
  });

  it('UT-07: findOne() returns the matching product for a valid ID', () => {
    const result = service.findOne(1);

    assert.equal(result.id, 1);
    assert.ok(result.name.length > 0);
  });

  it('UT-08: findOne() throws NotFoundException for an unknown ID', () => {
    assert.throws(() => service.findOne(999), NotFoundException);
    assert.throws(() => service.findOne(999), { message: 'Product with ID 999 not found' });
  });

  it("UT-09: findByCategory('t-shirts') returns only t-shirts", () => {
    const result = service.findByCategory('t-shirts');

    assert.ok(result.length > 0);
    assert.ok(result.every((product) => product.category === 't-shirts'));
  });

  it("UT-10: findByCategory('shoes') returns empty array (does not throw)", () => {
    const result = service.findByCategory('shoes');

    assert.deepEqual(result, []);
  });

  it('UT-11: create() assigns a unique numeric ID, appends, and returns the product', () => {
    const dto = {
      name: 'Heavyweight Boxy Hoodie',
      description: '450gsm organic cotton fleece hoodie',
      price: 3200,
      category: 'jackets',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Charcoal', 'Olive'],
      inStock: true,
    };

    const created = service.create(dto);
    const all = service.findAll();

    assert.equal(created.id, 10); // 9 seeded items => next ID is 10
    assert.deepEqual({ ...created }, { id: 10, ...dto });
    assert.equal(all.length, 10);
    assert.deepEqual(all.find((product) => product.id === created.id), created);
  });

  it('UT-12: update() partially updates only provided fields and preserves others', () => {
    const before = service.findOne(1);

    const updated = service.update(1, { price: 1450 });

    assert.equal(updated.id, 1);
    assert.equal(updated.price, 1450);
    // Untouched fields remain intact.
    assert.equal(updated.name, before.name);
    assert.equal(updated.description, before.description);
    assert.equal(updated.category, before.category);
    assert.deepEqual(updated.sizes, before.sizes);
    assert.deepEqual(updated.colors, before.colors);
    assert.equal(updated.inStock, before.inStock);
  });

  it('UT-13: update() throws NotFoundException for an unknown ID', () => {
    assert.throws(() => service.update(999, { price: 1450 }), NotFoundException);
    assert.throws(() => service.update(999, { price: 1450 }), {
      message: 'Product with ID 999 not found',
    });
  });

  it('UT-14: remove() deletes the product so subsequent findOne() throws', () => {
    service.remove(2);

    assert.throws(() => service.findOne(2), NotFoundException);
    assert.equal(service.findAll().length, 8);
  });

  it('UT-15: remove() throws NotFoundException for an unknown ID', () => {
    assert.throws(() => service.remove(999), NotFoundException);
    assert.throws(() => service.remove(999), { message: 'Product with ID 999 not found' });
  });
});
