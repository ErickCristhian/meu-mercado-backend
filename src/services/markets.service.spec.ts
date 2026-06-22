import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MarketsService } from './markets.service';
import { MarketsRepository } from '../repositories/markets.repository';

describe('MarketsService', () => {
  let marketsRepository: MarketsRepository;
  let marketsService: MarketsService;

  beforeEach(() => {
    marketsRepository = new MarketsRepository();
    marketsService = new MarketsService(marketsRepository);
  });

  it('should be able to create a new market', async () => {
    vi.spyOn(marketsRepository, 'create').mockResolvedValue({
      id: 'mock-id',
      name: 'Supermarket A',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const market = await marketsService.createMarket({ name: 'Supermarket A' });

    expect(market).toHaveProperty('id', 'mock-id');
    expect(market.name).toBe('Supermarket A');
  });

  it('should not be able to create a market without a name', async () => {
    await expect(marketsService.createMarket({ name: '' })).rejects.toThrow('Name is required');
  });

  it('should be able to get a market by id', async () => {
    vi.spyOn(marketsRepository, 'findById').mockResolvedValue({
      id: 'mock-id',
      name: 'Supermarket A',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const market = await marketsService.getMarket('mock-id');
    expect(market.id).toBe('mock-id');
  });

  it('should throw if market not found', async () => {
    vi.spyOn(marketsRepository, 'findById').mockResolvedValue(null);

    await expect(marketsService.getMarket('invalid-id')).rejects.toThrow('Market not found');
  });

  it('should list all markets', async () => {
    vi.spyOn(marketsRepository, 'findAll').mockResolvedValue([
      {
        id: 'mock-id',
        name: 'Supermarket A',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ]);

    const markets = await marketsService.listMarkets();
    expect(markets).toHaveLength(1);
  });

  it('should update a market', async () => {
    vi.spyOn(marketsRepository, 'findById').mockResolvedValue({
      id: 'mock-id',
      name: 'Supermarket A',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    vi.spyOn(marketsRepository, 'update').mockResolvedValue({
      id: 'mock-id',
      name: 'Supermarket B',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const market = await marketsService.updateMarket('mock-id', { name: 'Supermarket B' });
    expect(market.name).toBe('Supermarket B');
  });
});
