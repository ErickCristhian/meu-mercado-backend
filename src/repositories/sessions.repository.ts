import { prisma } from '../lib/prisma';
import { Prisma } from '@prisma/client';

/**
 * Repositório para gerenciar a persistência de Sessões no banco de dados.
 */
export class SessionsRepository {
  /**
   * Cria um novo registro de sessão.
   */
  async create(data: Prisma.SessionCreateInput) {
    return prisma.session.create({ data });
  }

  /**
   * Busca uma sessão pelo seu identificador único, incluindo compras associadas.
   */
  async findById(id: string) {
    return prisma.session.findUnique({ 
      where: { id },
      include: { purchases: true } 
    });
  }

  /**
   * Retorna a lista de todas as sessões.
   */
  async findAll() {
    return prisma.session.findMany();
  }

  /**
   * Atualiza as informações de uma sessão existente.
   */
  async update(id: string, data: Prisma.SessionUpdateInput) {
    return prisma.session.update({ where: { id }, data });
  }
}
