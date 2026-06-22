import { prisma } from '../lib/prisma';
import { Prisma } from '@prisma/client';

export class MarketsRepository {
  async create(data: Prisma.MarketCreateInput) {
    return prisma.market.create({ data });
  }

  async findById(id: string) {
    return prisma.market.findUnique({ where: { id } });
  }

  async findAll() {
    return prisma.market.findMany();
  }

  async update(id: string, data: Prisma.MarketUpdateInput) {
    return prisma.market.update({ where: { id }, data });
  }
}
