import { FastifyReply, FastifyRequest } from 'fastify';
import { StatisticsService } from '../services/statistics.service';
import { StatisticsRepository } from '../repositories/statistics.repository';

function getStatisticsService() {
  const repository = new StatisticsRepository();
  return new StatisticsService(repository);
}

export class StatisticsController {
  /**
   * Retorna os totais consolidados gastos (por sessão e mercado).
   */
  async totals(request: FastifyRequest, reply: FastifyReply) {
    const service = getStatisticsService();
    const totals = await service.getConsolidatedTotals();

    return reply.status(200).send(totals);
  }

  /**
   * Retorna o menor preço histórico de um produto.
   */
  async lowestPrice(
    request: FastifyRequest<{ Params: { productId: string } }>,
    reply: FastifyReply
  ) {
    const service = getStatisticsService();
    const lowest = await service.getLowestHistoricalPrice(request.params.productId);

    if (!lowest) {
      return reply.status(404).send({ message: 'No purchases found for this product' });
    }

    return reply.status(200).send(lowest);
  }
}
