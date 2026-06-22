import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PurchasesService } from './purchases.service';
import { PurchasesRepository } from '../repositories/purchases.repository';

describe('PurchasesService', () => {
  let purchasesRepository: PurchasesRepository;
  let purchasesService: PurchasesService;

  beforeEach(() => {
    purchasesRepository = new PurchasesRepository();
    purchasesService = new PurchasesService(purchasesRepository);
  });

  it('should register a purchase and calculate unit price correctly', async () => {
    vi.spyOn(purchasesRepository, 'findLastByProductId').mockResolvedValue(null);
    vi.spyOn(purchasesRepository, 'create').mockImplementation(async (data: any) => ({
      id: 'mock-id',
      ...data,
      createdAt: new Date(),
    }));

    // 500g for 10.00 => normalized 0.5kg => unit price 20.00/kg
    const result = await purchasesService.registerPurchase({
      productId: 'p-1',
      sessionId: 's-1',
      marketId: 'm-1',
      price: 10.00,
      quantity: 500,
      unit: 'g'
    });

    expect(result.unitPrice).toBe(20.00);
    expect(result.variation).toBeNull(); // No previous purchase
  });

  it('should calculate variation from previous purchase', async () => {
    vi.spyOn(purchasesRepository, 'findLastByProductId').mockResolvedValue({
      id: 'old-mock-id',
      productId: 'p-1',
      sessionId: 's-1',
      marketId: 'm-1',
      price: 15.00,
      quantity: 1,
      unit: 'kg',
      unitPrice: 15.00,
      createdAt: new Date(),
    } as any);

    vi.spyOn(purchasesRepository, 'create').mockImplementation(async (data: any) => ({
      id: 'mock-id',
      ...data,
      createdAt: new Date(),
    }));

    // Previous unitPrice = 15.00
    // Current: 2kg for 40.00 => unit price = 20.00
    // Variation: +5.00 (abs), +33.33% (pct)
    const result = await purchasesService.registerPurchase({
      productId: 'p-1',
      sessionId: 's-2',
      marketId: 'm-1',
      price: 40.00,
      quantity: 2,
      unit: 'kg'
    });

    expect(result.unitPrice).toBe(20.00);
    expect(result.variation?.absolute).toBe(5.00);
    expect(result.variation?.percentage).toBeCloseTo(33.33);
  });
});
