import { prisma } from '../lib/prisma';

export class StatisticsRepository {
  /**
   * Obtém o total gasto agrupado por sessão.
   */
  async getTotalSpentBySession() {
    return prisma.purchase.groupBy({
      by: ['sessionId'],
      _sum: {
        price: true,
      },
    });
  }

  /**
   * Obtém o total gasto agrupado por mercado.
   */
  async getTotalSpentByMarket() {
    return prisma.purchase.groupBy({
      by: ['marketId'],
      _sum: {
        price: true,
      },
    });
  }

  /**
   * Obtém a compra com o menor preço unitário já registrado de um produto (RF-API-013).
   */
  async getLowestPrice(productId: string) {
    return prisma.purchase.findFirst({
      where: { productId },
      orderBy: { unitPrice: 'asc' },
      include: {
        market: true,
        session: true,
      }
    });
  }

  /**
   * Obtém as compras de um período para cálculo de maiores variações (RF-API-014).
   */
  async getPurchasesInPeriod(startDate: Date, endDate: Date) {
    return prisma.purchase.findMany({
      where: {
        createdAt: {
          gte: startDate,
          lte: endDate,
        }
      },
      orderBy: { createdAt: 'asc' }
    });
  }
}
