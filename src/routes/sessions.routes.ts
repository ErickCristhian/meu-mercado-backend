import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { SessionsController } from '../controllers/sessions.controller';

/**
 * Define as rotas referentes às sessões.
 * Utiliza o Zod para validar a entrada e definir o schema da documentação Swagger.
 */
export async function sessionsRoutes(app: FastifyInstance) {
  const sessionsController = new SessionsController();
  const typedApp = app.withTypeProvider<ZodTypeProvider>();

  typedApp.post(
    '/',
    {
      schema: {
        description: 'Cria uma nova sessão',
        tags: ['Sessions'],
        body: z.object({
          name: z.string().optional(),
          date: z.string().datetime().optional(), // ISO string date
        }),
        response: {
          201: z.object({
            id: z.string().uuid(),
            name: z.string().nullable(),
            date: z.date(),
            totalSpent: z.number(),
            createdAt: z.date(),
            updatedAt: z.date(),
          }),
        },
      },
    },
    sessionsController.create
  );

  typedApp.get(
    '/',
    {
      schema: {
        description: 'Lista todas as sessões',
        tags: ['Sessions'],
        response: {
          200: z.array(
            z.object({
              id: z.string().uuid(),
              name: z.string().nullable(),
              date: z.date(),
              totalSpent: z.number(),
              createdAt: z.date(),
              updatedAt: z.date(),
            })
          ),
        },
      },
    },
    sessionsController.list
  );

  typedApp.get(
    '/:id',
    {
      schema: {
        description: 'Busca uma sessão pelo ID',
        tags: ['Sessions'],
        params: z.object({
          id: z.string().uuid(),
        }),
        response: {
          200: z.object({
            id: z.string().uuid(),
            name: z.string().nullable(),
            date: z.date(),
            totalSpent: z.number(),
            createdAt: z.date(),
            updatedAt: z.date(),
            // omitindo purchases na tipagem pra simplificar o schema no Swagger, 
            // ou pode ser adicionado.
          }),
          404: z.object({ message: z.string() }),
        },
      },
    },
    sessionsController.show
  );

  typedApp.post(
    '/:id/copy',
    {
      schema: {
        description: 'Cria uma nova sessão copiando os dados de uma sessão anterior (RF-API-012)',
        tags: ['Sessions'],
        params: z.object({
          id: z.string().uuid(),
        }),
        response: {
          201: z.object({
            id: z.string().uuid(),
            name: z.string().nullable(),
            date: z.date(),
            totalSpent: z.number(),
            createdAt: z.date(),
            updatedAt: z.date(),
          }),
          404: z.object({ message: z.string() }),
        },
      },
    },
    sessionsController.copy
  );

  typedApp.put(
    '/:id',
    {
      schema: {
        description: 'Atualiza os dados de uma sessão',
        tags: ['Sessions'],
        params: z.object({
          id: z.string().uuid(),
        }),
        body: z.object({
          name: z.string().optional(),
        }),
        response: {
          200: z.object({
            id: z.string().uuid(),
            name: z.string().nullable(),
            date: z.date(),
            totalSpent: z.number(),
            createdAt: z.date(),
            updatedAt: z.date(),
          }),
          404: z.object({ message: z.string() }),
        },
      },
    },
    sessionsController.update
  );
}
