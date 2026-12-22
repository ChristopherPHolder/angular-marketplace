import fastifyCookie from '@fastify/cookie';
import { FastifyInstance } from 'fastify';
import { refuseForgeries } from '@marketplace/server/http';
import { SessionStore } from './session-store';
import { readVisitor } from './visitor';

/**
 * From here on, every request knows who sent it, and no other site can send one
 * in somebody's name. Call it before the first route: hooks don't reach back.
 */
export async function knowVisitors(
  app: FastifyInstance,
  sessions: SessionStore,
): Promise<void> {
  await app.register(fastifyCookie);
  // It holds something new for every request, which the hook puts there.
  app.decorateRequest('visitor');
  app.addHook('onRequest', async (request, reply) => {
    request.visitor = readVisitor(sessions, request);
    // Somebody's own answers. What is the same for everybody says so itself.
    reply.header('Cache-Control', 'no-store');
  });
  app.addHook('onRequest', refuseForgeries);
}
