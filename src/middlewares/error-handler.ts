import { FastifyInstance } from 'fastify';
import { ZodError } from 'zod';

export function errorHandler(app: FastifyInstance) {
  app.setErrorHandler((error, request, reply) => {
    if (error instanceof ZodError) {
      return reply
        .status(400)
        .send({ message: 'Validation error.', issues: error.format() });
    }

    // You could also catch Prisma specific errors here, e.g., PrismaClientKnownRequestError

    if (process.env.NODE_ENV !== 'production') {
      console.error(error);
    } else {
      // Data dog, sentry, etc
    }

    return reply.status(500).send({ message: 'Internal server error.' });
  });
}
