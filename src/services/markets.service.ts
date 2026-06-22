import { MarketsRepository } from '../repositories/markets.repository';

interface CreateMarketRequest {
  name: string;
}

export class MarketsService {
  constructor(private marketsRepository: MarketsRepository) {}

  async createMarket({ name }: CreateMarketRequest) {
    if (!name) {
      throw new Error('Name is required');
    }
    
    return this.marketsRepository.create({ name });
  }

  async getMarket(id: string) {
    const market = await this.marketsRepository.findById(id);
    if (!market) {
      throw new Error('Market not found');
    }
    return market;
  }

  async listMarkets() {
    return this.marketsRepository.findAll();
  }

  async updateMarket(id: string, data: { name?: string }) {
    await this.getMarket(id); // throws if not found
    return this.marketsRepository.update(id, data);
  }
}
