import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SessionsService } from './sessions.service';
import { SessionsRepository } from '../repositories/sessions.repository';

describe('SessionsService', () => {
  let sessionsRepository: SessionsRepository;
  let sessionsService: SessionsService;

  beforeEach(() => {
    sessionsRepository = new SessionsRepository();
    sessionsService = new SessionsService(sessionsRepository);
  });

  it('should be able to create a new session', async () => {
    vi.spyOn(sessionsRepository, 'create').mockResolvedValue({
      id: 'mock-id',
      name: 'Compras do mês',
      date: new Date(),
      totalSpent: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const session = await sessionsService.createSession({ name: 'Compras do mês' });

    expect(session).toHaveProperty('id', 'mock-id');
    expect(session.name).toBe('Compras do mês');
  });

  it('should be able to get a session by id', async () => {
    vi.spyOn(sessionsRepository, 'findById').mockResolvedValue({
      id: 'mock-id',
      name: 'Compras',
      date: new Date(),
      totalSpent: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as any);

    const session = await sessionsService.getSession('mock-id');
    expect(session.id).toBe('mock-id');
  });

  it('should throw if session not found', async () => {
    vi.spyOn(sessionsRepository, 'findById').mockResolvedValue(null);

    await expect(sessionsService.getSession('invalid-id')).rejects.toThrow('Session not found');
  });

  it('should be able to copy a session', async () => {
    vi.spyOn(sessionsRepository, 'findById').mockResolvedValue({
      id: 'mock-id',
      name: 'Compras de Janeiro',
      date: new Date(),
      totalSpent: 100,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as any);

    vi.spyOn(sessionsRepository, 'create').mockResolvedValue({
      id: 'new-mock-id',
      name: 'Cópia de Compras de Janeiro',
      date: new Date(),
      totalSpent: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const newSession = await sessionsService.copySession('mock-id');
    expect(newSession.name).toBe('Cópia de Compras de Janeiro');
  });
});
