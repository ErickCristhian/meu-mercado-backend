import { prisma } from '../lib/prisma';
import { Prisma } from '@prisma/client';

/**
 * Repositório para gerenciar as operações de banco de dados para Compras (Purchases).
 */
export class PurchasesRepository {
  /**
   * Registra uma nova compra no banco.
   */
  async create(data: Prisma.PurchaseCreateInput) {
    return prisma.purchase.create({ data });
  }

  /**
   * Busca a última compra registrada para um produto específico (para calcular variação).
   * Como "última", pegamos a com maior data de criação.
   */
  async findLastByProductId(productId: string) {
    return prisma.purchase.findFirst({
      where: { productId },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Retorna o histórico de compras de um produto específico.
   */
  async findByProductId(productId: string) {
    return prisma.purchase.findMany({
      where: { productId },
      orderBy: { createdAt: 'desc' },
      include: {
        market: true,
        session: true,
      }
    });
  }

  /**
   * Busca todas as compras (opcionalmente filtrado por sessão).
   */
  async findAll(sessionId?: string) {
    return prisma.purchase.findMany({
      where: sessionId ? { sessionId } : undefined,
      include: {
        product: true,
        market: true,
      }
    });
  }
}
