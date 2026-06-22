import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { ProductsController } from '../controllers/products.controller';

/**
 * Define as rotas referentes aos produtos.
 * Utiliza o Zod para validar a entrada e definir o schema da documentação Swagger.
 */
export async function productsRoutes(app: FastifyInstance) {
  const productsController = new ProductsController();
  const typedApp = app.withTypeProvider<ZodTypeProvider>();

  typedApp.post(
    '/',
    {
      schema: {
        description: 'Cria um novo produto',
        tags: ['Products'],
        body: z.object({
          name: z.string().min(1, 'O nome é obrigatório'),
          baseUnit: z.string().min(1, 'A unidade base é obrigatória (ex: kg, un)'),
        }),
        response: {
          201: z.object({
            id: z.string().uuid(),
            name: z.string(),
            baseUnit: z.string(),
            createdAt: z.date(),
            updatedAt: z.date(),
          }),
        },
      },
    },
    productsController.create
  );

  typedApp.get(
    '/',
    {
      schema: {
        description: 'Lista todos os produtos',
        tags: ['Products'],
        response: {
          200: z.array(
            z.object({
              id: z.string().uuid(),
              name: z.string(),
              baseUnit: z.string(),
              createdAt: z.date(),
              updatedAt: z.date(),
            })
          ),
        },
      },
    },
    productsController.list
  );

  typedApp.get(
    '/:id',
    {
      schema: {
        description: 'Busca um produto pelo ID',
        tags: ['Products'],
        params: z.object({
          id: z.string().uuid(),
        }),
        response: {
          200: z.object({
            id: z.string().uuid(),
            name: z.string(),
            baseUnit: z.string(),
            createdAt: z.date(),
            updatedAt: z.date(),
          }),
          404: z.object({ message: z.string() }),
        },
      },
    },
    productsController.show
  );

  typedApp.put(
    '/:id',
    {
      schema: {
        description: 'Atualiza os dados de um produto',
        tags: ['Products'],
        params: z.object({
          id: z.string().uuid(),
        }),
        body: z.object({
          name: z.string().min(1).optional(),
          baseUnit: z.string().min(1).optional(),
        }),
        response: {
          200: z.object({
            id: z.string().uuid(),
            name: z.string(),
            baseUnit: z.string(),
            createdAt: z.date(),
            updatedAt: z.date(),
          }),
          404: z.object({ message: z.string() }),
        },
      },
    },
    productsController.update
  );
}
