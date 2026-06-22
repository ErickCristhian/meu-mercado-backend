import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ProductsService } from './products.service';
import { ProductsRepository } from '../repositories/products.repository';

describe('ProductsService', () => {
  let productsRepository: ProductsRepository;
  let productsService: ProductsService;

  beforeEach(() => {
    productsRepository = new ProductsRepository();
    productsService = new ProductsService(productsRepository);
  });

  it('should be able to create a new product', async () => {
    vi.spyOn(productsRepository, 'create').mockResolvedValue({
      id: 'mock-id',
      name: 'Arroz',
      baseUnit: 'kg',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const product = await productsService.createProduct({ name: 'Arroz', baseUnit: 'kg' });

    expect(product).toHaveProperty('id', 'mock-id');
    expect(product.name).toBe('Arroz');
    expect(product.baseUnit).toBe('kg');
  });

  it('should not be able to create a product without a name', async () => {
    await expect(productsService.createProduct({ name: '', baseUnit: 'kg' })).rejects.toThrow('Name is required');
  });

  it('should be able to get a product by id', async () => {
    vi.spyOn(productsRepository, 'findById').mockResolvedValue({
      id: 'mock-id',
      name: 'Arroz',
      baseUnit: 'kg',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const product = await productsService.getProduct('mock-id');
    expect(product.id).toBe('mock-id');
  });

  it('should throw if product not found', async () => {
    vi.spyOn(productsRepository, 'findById').mockResolvedValue(null);

    await expect(productsService.getProduct('invalid-id')).rejects.toThrow('Product not found');
  });

  it('should list all products', async () => {
    vi.spyOn(productsRepository, 'findAll').mockResolvedValue([
      {
        id: 'mock-id',
        name: 'Arroz',
        baseUnit: 'kg',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ]);

    const products = await productsService.listProducts();
    expect(products).toHaveLength(1);
  });

  it('should update a product', async () => {
    vi.spyOn(productsRepository, 'findById').mockResolvedValue({
      id: 'mock-id',
      name: 'Arroz',
      baseUnit: 'kg',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    vi.spyOn(productsRepository, 'update').mockResolvedValue({
      id: 'mock-id',
      name: 'Feijão',
      baseUnit: 'kg',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const product = await productsService.updateProduct('mock-id', { name: 'Feijão' });
    expect(product.name).toBe('Feijão');
  });
});
