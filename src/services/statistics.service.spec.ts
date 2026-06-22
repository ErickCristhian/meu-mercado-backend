import { describe, it, expect, vi, beforeEach } from 'vitest';
import { StatisticsService } from './statistics.service';
import { StatisticsRepository } from '../repositories/statistics.repository';

describe('StatisticsService', () => {
  let statisticsRepository: StatisticsRepository;
  let statisticsService: StatisticsService;

  beforeEach(() => {
    statisticsRepository = new StatisticsRepository();
    statisticsService = new StatisticsService(statisticsRepository);
  });

  it('should return consolidated totals', async () => {
    vi.spyOn(statisticsRepository, 'getTotalSpentBySession').mockResolvedValue([
      { sessionId: 's-1', _sum: { price: 100 } } as any
    ]);
    vi.spyOn(statisticsRepository, 'getTotalSpentByMarket').mockResolvedValue([
      { marketId: 'm-1', _sum: { price: 100 } } as any
    ]);

    const result = await statisticsService.getConsolidatedTotals();

    expect(result.spentBySession).toHaveLength(1);
    expect(result.spentBySession[0].total).toBe(100);
    expect(result.spentByMarket[0].total).toBe(100);
  });

  it('should return the lowest historical price', async () => {
    vi.spyOn(statisticsRepository, 'getLowestPrice').mockResolvedValue({
      id: 'mock-id',
      productId: 'p-1',
      sessionId: 's-1',
      marketId: 'm-1',
      price: 10,
      quantity: 1,
      unit: 'kg',
      unitPrice: 10,
      createdAt: new Date(),
      market: { id: 'm-1', name: 'Supermarket', createdAt: new Date(), updatedAt: new Date() },
      session: { id: 's-1', name: 'S1', date: new Date(), totalSpent: 10, createdAt: new Date(), updatedAt: new Date() },
    });

    const result = await statisticsService.getLowestHistoricalPrice('p-1');
    
    expect(result?.price).toBe(10);
    expect(result?.marketName).toBe('Supermarket');
  });
});
