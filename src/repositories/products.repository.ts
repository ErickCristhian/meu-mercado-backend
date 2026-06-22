import { prisma } from '../lib/prisma';
import { Prisma } from '@prisma/client';

/**
 * Repositório para gerenciar a persistência de Produtos no banco de dados.
 */
export class ProductsRepository {
  /**
   * Cria um novo registro de produto.
   */
  async create(data: Prisma.ProductCreateInput) {
    return prisma.product.create({ data });
  }

  /**
   * Busca um produto pelo seu identificador único.
   */
  async findById(id: string) {
    return prisma.product.findUnique({ where: { id } });
  }

  /**
   * Retorna a lista de todos os produtos cadastrados.
   */
  async findAll() {
    return prisma.product.findMany();
  }

  /**
   * Atualiza as informações de um produto existente.
   */
  async update(id: string, data: Prisma.ProductUpdateInput) {
    return prisma.product.update({ where: { id }, data });
  }
}
