import { FastifyReply, FastifyRequest } from 'fastify';
import { PurchasesService } from '../services/purchases.service';
import { PurchasesRepository } from '../repositories/purchases.repository';

function getPurchasesService() {
  const repository = new PurchasesRepository();
  return new PurchasesService(repository);
}

export class PurchasesController {
  /**
   * Registra uma nova compra de um produto em um mercado durante uma sessão.
   */
  async create(
    request: FastifyRequest<{
      Body: {
        productId: string;
        sessionId: string;
        marketId: string;
        price: number;
        quantity: number;
        unit: string;
      }
    }>,
    reply: FastifyReply
  ) {
    const service = getPurchasesService();
    const purchase = await service.registerPurchase(request.body);

    return reply.status(201).send(purchase);
  }

  /**
   * Obtém o histórico de compras de um produto específico.
   */
  async history(
    request: FastifyRequest<{ Params: { productId: string } }>,
    reply: FastifyReply
  ) {
    const service = getPurchasesService();
    const history = await service.getProductHistory(request.params.productId);

    return reply.status(200).send(history);
  }
}
