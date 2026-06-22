import { FastifyReply, FastifyRequest } from 'fastify';
import { ProductsService } from '../services/products.service';
import { ProductsRepository } from '../repositories/products.repository';

/**
 * Função utilitária para injetar dependências do ProductsService.
 */
function getProductsService() {
  const repository = new ProductsRepository();
  return new ProductsService(repository);
}

export class ProductsController {
  /**
   * Cria um novo produto.
   * Recebe um payload contendo name e baseUnit validado pelo Zod.
   */
  async create(
    request: FastifyRequest<{ Body: { name: string; baseUnit: string } }>,
    reply: FastifyReply
  ) {
    const { name, baseUnit } = request.body;

    const service = getProductsService();
    const product = await service.createProduct({ name, baseUnit });

    return reply.status(201).send(product);
  }

  /**
   * Lista todos os produtos cadastrados no sistema.
   */
  async list(request: FastifyRequest, reply: FastifyReply) {
    const service = getProductsService();
    const products = await service.listProducts();

    return reply.status(200).send(products);
  }

  /**
   * Busca os detalhes de um produto através do seu ID.
   */
  async show(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const { id } = request.params;
    const service = getProductsService();
    
    try {
      const product = await service.getProduct(id);
      return reply.status(200).send(product);
    } catch (error: any) {
      return reply.status(404).send({ message: error.message });
    }
  }

  /**
   * Atualiza informações do produto como nome e unidade base.
   */
  async update(
    request: FastifyRequest<{ Params: { id: string }, Body: { name?: string; baseUnit?: string } }>,
    reply: FastifyReply
  ) {
    const { id } = request.params;
    const { name, baseUnit } = request.body;

    const service = getProductsService();

    try {
      const product = await service.updateProduct(id, { name, baseUnit });
      return reply.status(200).send(product);
    } catch (error: any) {
      return reply.status(404).send({ message: error.message });
    }
  }
}
