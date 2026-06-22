import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { StatisticsController } from '../controllers/statistics.controller';

/**
 * Define as rotas referentes às estatísticas e históricos.
 */
export async function statisticsRoutes(app: FastifyInstance) {
  const statisticsController = new StatisticsController();
  const typedApp = app.withTypeProvider<ZodTypeProvider>();

  typedApp.get(
    '/totals',
    {
      schema: {
        description: 'Obtém os totais consolidados de gastos (por sessão e por mercado)',
        tags: ['Statistics'],
        response: {
          200: z.object({
            spentBySession: z.array(z.any()),
            spentByMarket: z.array(z.any()),
          }),
        },
      },
    },
    statisticsController.totals
  );

  typedApp.get(
    '/lowest-price/:productId',
    {
      schema: {
        description: 'Obtém o menor preço histórico já registrado para um produto',
        tags: ['Statistics'],
        params: z.object({
          productId: z.string().uuid(),
        }),
        response: {
          200: z.object({
            price: z.number(),
            marketId: z.string().uuid(),
            marketName: z.string(),
            date: z.date(),
          }),
          404: z.object({ message: z.string() }),
        },
      },
    },
    statisticsController.lowestPrice
  );
}
