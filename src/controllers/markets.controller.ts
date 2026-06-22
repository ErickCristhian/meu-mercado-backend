import { FastifyReply, FastifyRequest } from 'fastify';
import { MarketsService } from '../services/markets.service';
import { MarketsRepository } from '../repositories/markets.repository';

/**
 * Função utilitária para injetar as dependências do MarketsService.
 * Instancia o repositório e o injeta no serviço.
 */
function getMarketsService() {
  const repository = new MarketsRepository();
  return new MarketsService(repository);
}

export class MarketsController {
  /**
   * Cria um novo mercado.
   * O body já é validado pelo schema do Zod configurado na rota.
   */
  async create(
    request: FastifyRequest<{ Body: { name: string } }>,
    reply: FastifyReply
  ) {
    const { name } = request.body;

    const service = getMarketsService();
    const market = await service.createMarket({ name });

    return reply.status(201).send(market);
  }

  /**
   * Retorna a lista de todos os mercados cadastrados.
   */
  async list(request: FastifyRequest, reply: FastifyReply) {
    const service = getMarketsService();
    const markets = await service.listMarkets();

    return reply.status(200).send(markets);
  }

  /**
   * Busca um mercado específico pelo seu ID.
   */
  async show(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const { id } = request.params;
    const service = getMarketsService();
    
    try {
      const market = await service.getMarket(id);
      return reply.status(200).send(market);
    } catch (error: any) {
      return reply.status(404).send({ message: error.message });
    }
  }

  /**
   * Atualiza as informações de um mercado existente.
   */
  async update(
    request: FastifyRequest<{ Params: { id: string }, Body: { name?: string } }>,
    reply: FastifyReply
  ) {
    const { id } = request.params;
    const { name } = request.body;

    const service = getMarketsService();

    try {
      const market = await service.updateMarket(id, { name });
      return reply.status(200).send(market);
    } catch (error: any) {
      return reply.status(404).send({ message: error.message });
    }
  }
}
