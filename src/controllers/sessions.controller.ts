import { FastifyReply, FastifyRequest } from 'fastify';
import { SessionsService } from '../services/sessions.service';
import { SessionsRepository } from '../repositories/sessions.repository';

/**
 * Função utilitária para injetar dependências do SessionsService.
 */
function getSessionsService() {
  const repository = new SessionsRepository();
  return new SessionsService(repository);
}

export class SessionsController {
  /**
   * Cria uma nova sessão.
   */
  async create(
    request: FastifyRequest<{ Body: { name?: string; date?: string } }>,
    reply: FastifyReply
  ) {
    const { name, date } = request.body;
    
    const parsedDate = date ? new Date(date) : undefined;

    const service = getSessionsService();
    const session = await service.createSession({ name, date: parsedDate });

    return reply.status(201).send(session);
  }

  /**
   * Lista todas as sessões.
   */
  async list(request: FastifyRequest, reply: FastifyReply) {
    const service = getSessionsService();
    const sessions = await service.listSessions();

    return reply.status(200).send(sessions);
  }

  /**
   * Busca uma sessão específica pelo ID.
   */
  async show(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const { id } = request.params;
    const service = getSessionsService();
    
    try {
      const session = await service.getSession(id);
      return reply.status(200).send(session);
    } catch (error: any) {
      return reply.status(404).send({ message: error.message });
    }
  }

  /**
   * Cria uma cópia de uma sessão anterior (RF-API-012).
   */
  async copy(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ) {
    const { id } = request.params;
    const service = getSessionsService();
    
    try {
      const newSession = await service.copySession(id);
      return reply.status(201).send(newSession);
    } catch (error: any) {
      return reply.status(404).send({ message: error.message });
    }
  }

  /**
   * Atualiza os dados de uma sessão.
   */
  async update(
    request: FastifyRequest<{ Params: { id: string }, Body: { name?: string } }>,
    reply: FastifyReply
  ) {
    const { id } = request.params;
    const { name } = request.body;

    const service = getSessionsService();

    try {
      const session = await service.updateSession(id, { name });
      return reply.status(200).send(session);
    } catch (error: any) {
      return reply.status(404).send({ message: error.message });
    }
  }
}
