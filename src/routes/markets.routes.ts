import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { MarketsController } from '../controllers/markets.controller';

export async function marketsRoutes(app: FastifyInstance) {
  const marketsController = new MarketsController();
  const typedApp = app.withTypeProvider<ZodTypeProvider>();

  typedApp.post(
    '/',
    {
      schema: {
        description: 'Cria um novo mercado',
        tags: ['Markets'],
        body: z.object({
          name: z.string().min(1, 'O nome é obrigatório'),
        }),
        response: {
          201: z.object({
            id: z.string().uuid(),
            name: z.string(),
            createdAt: z.date(),
            updatedAt: z.date(),
          }),
        },
      },
    },
    marketsController.create
  );

  typedApp.get(
    '/',
    {
      schema: {
        description: 'Lista todos os mercados',
        tags: ['Markets'],
        response: {
          200: z.array(
            z.object({
              id: z.string().uuid(),
              name: z.string(),
              createdAt: z.date(),
              updatedAt: z.date(),
            })
          ),
        },
      },
    },
    marketsController.list
  );

  typedApp.get(
    '/:id',
    {
      schema: {
        description: 'Busca um mercado pelo ID',
        tags: ['Markets'],
        params: z.object({
          id: z.string().uuid(),
        }),
        response: {
          200: z.object({
            id: z.string().uuid(),
            name: z.string(),
            createdAt: z.date(),
            updatedAt: z.date(),
          }),
          404: z.object({ message: z.string() }),
        },
      },
    },
    marketsController.show
  );

  typedApp.put(
    '/:id',
    {
      schema: {
        description: 'Atualiza os dados de um mercado',
        tags: ['Markets'],
        params: z.object({
          id: z.string().uuid(),
        }),
        body: z.object({
          name: z.string().min(1).optional(),
        }),
        response: {
          200: z.object({
            id: z.string().uuid(),
            name: z.string(),
            createdAt: z.date(),
            updatedAt: z.date(),
          }),
          404: z.object({ message: z.string() }),
        },
      },
    },
    marketsController.update
  );
}
