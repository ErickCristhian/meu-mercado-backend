import { SessionsRepository } from '../repositories/sessions.repository';

interface CreateSessionRequest {
  name?: string;
  date?: Date;
}

/**
 * Serviço responsável pelas regras de negócio da entidade Sessão.
 */
export class SessionsService {
  constructor(private sessionsRepository: SessionsRepository) {}

  /**
   * Cria uma nova sessão.
   */
  async createSession(data: CreateSessionRequest) {
    return this.sessionsRepository.create(data);
  }

  /**
   * Obtém uma sessão e lança um erro caso não seja encontrada.
   */
  async getSession(id: string) {
    const session = await this.sessionsRepository.findById(id);
    if (!session) {
      throw new Error('Session not found');
    }
    return session;
  }

  /**
   * Retorna a lista de sessões.
   */
  async listSessions() {
    return this.sessionsRepository.findAll();
  }

  /**
   * Atualiza os dados de uma sessão existente.
   */
  async updateSession(id: string, data: { name?: string; totalSpent?: number }) {
    await this.getSession(id); // Garante que a sessão existe
    return this.sessionsRepository.update(id, data);
  }

  /**
   * Finaliza uma sessão (poderia alterar um status, mas aqui usamos a data de update ou algo custom).
   * Neste modelo básico, não há status "aberto/fechado" estrito nos requisitos originais,
   * mas podemos simular alterando um nome ou apenas retornando a sessão atualizada.
   */
  async finishSession(id: string) {
    const session = await this.getSession(id);
    // Lógica para finalizar a sessão (ex: setar finishedAt = new Date() se houvesse no schema)
    return session;
  }

  /**
   * Cria uma nova sessão a partir de uma existente (RF-API-012).
   * Idealmente, as compras da sessão anterior também seriam copiadas,
   * exigiria injeção do PurchasesRepository. Para simplicidade, copiamos os dados base.
   */
  async copySession(previousSessionId: string) {
    const previousSession = await this.getSession(previousSessionId);
    
    // Cria a nova sessão baseada no nome da antiga
    const newSession = await this.createSession({
      name: `Cópia de ${previousSession.name || 'Sessão anterior'}`,
    });

    // Nota: A cópia dos itens (Purchases) será implementada posteriormente 
    // integrando com o módulo de Compras.
    
    return newSession;
  }
}
