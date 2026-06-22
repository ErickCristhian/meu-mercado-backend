import fastify from 'fastify';
import { marketsRoutes } from './routes/markets.routes';
import { productsRoutes } from './routes/products.routes';
import { sessionsRoutes } from './routes/sessions.routes';
import { purchasesRoutes } from './routes/purchases.routes';
import { statisticsRoutes } from './routes/statistics.routes';
import { errorHandler } from './middlewares/error-handler';
import { serializerCompiler, validatorCompiler, ZodTypeProvider, jsonSchemaTransform } from 'fastify-type-provider-zod';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';

export const app = fastify({
  logger: true,
}).withTypeProvider<ZodTypeProvider>();

// Setup Type Provider
app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

errorHandler(app);

// Setup Swagger
app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Meu Mercado API',
      description: 'API para gerenciamento de mercados, compras e histórico de preços',
      version: '1.0.0',
    },
  },
  transform: jsonSchemaTransform,
});

app.register(fastifySwaggerUi, {
  routePrefix: '/docs',
});

app.register(marketsRoutes, { prefix: '/markets' });
app.register(productsRoutes, { prefix: '/products' });
app.register(sessionsRoutes, { prefix: '/sessions' });
app.register(purchasesRoutes, { prefix: '/purchases' });
app.register(statisticsRoutes, { prefix: '/statistics' });

app.get('/health', {
  schema: {
    description: 'Health check endpoint',
    tags: ['system'],
    response: {
      200: {
        type: 'object',
        properties: {
          status: { type: 'string' }
        }
      }
    }
  }
}, async () => {
  return { status: 'ok' };
});
