import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { PurchasesController } from '../controllers/purchases.controller';

/**
 * Define as rotas referentes às compras.
 */
export async function purchasesRoutes(app: FastifyInstance) {
  const purchasesController = new PurchasesController();
  const typedApp = app.withTypeProvider<ZodTypeProvider>();

  typedApp.post(
    '/',
    {
      schema: {
        description: 'Registra uma nova compra de produto (calculando variação e preço unitário)',
        tags: ['Purchases'],
        body: z.object({
          productId: z.string().uuid(),
          sessionId: z.string().uuid(),
          marketId: z.string().uuid(),
          price: z.number().positive(),
          quantity: z.number().positive(),
          unit: z.string().min(1),
        }),
        response: {
          201: z.any(), // Pode ser tipado mais estritamente depois
        },
      },
    },
    purchasesController.create
  );

  typedApp.get(
    '/product/:productId/history',
    {
      schema: {
        description: 'Obtém o histórico de preços e compras de um produto específico',
        tags: ['Purchases'],
        params: z.object({
          productId: z.string().uuid(),
        }),
        response: {
          200: z.array(z.any()),
        },
      },
    },
    purchasesController.history
  );
}
