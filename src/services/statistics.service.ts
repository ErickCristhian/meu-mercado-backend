import { StatisticsRepository } from '../repositories/statistics.repository';

export class StatisticsService {
  constructor(private statisticsRepository: StatisticsRepository) {}

  /**
   * Consolida o total gasto (RF-API-010).
   */
  async getConsolidatedTotals() {
    const bySession = await this.statisticsRepository.getTotalSpentBySession();
    const byMarket = await this.statisticsRepository.getTotalSpentByMarket();

    return {
      spentBySession: bySession.map(s => ({ sessionId: s.sessionId, total: s._sum.price })),
      spentByMarket: byMarket.map(m => ({ marketId: m.marketId, total: m._sum.price })),
    };
  }

  /**
   * Obtém o menor preço histórico de um produto (RF-API-013).
   */
  async getLowestHistoricalPrice(productId: string) {
    const lowest = await this.statisticsRepository.getLowestPrice(productId);
    if (!lowest) return null;

    return {
      price: lowest.unitPrice,
      marketId: lowest.marketId,
      marketName: lowest.market.name,
      date: lowest.createdAt,
    };
  }
}
