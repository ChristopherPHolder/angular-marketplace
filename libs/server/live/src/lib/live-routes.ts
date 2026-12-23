import { FastifyPluginAsync } from 'fastify';
import { LiveHub } from './live-hub';

/** Proxies end a connection on which nothing happens. */
const HEARTBEAT = 25_000;
const CONNECTIONS_PER_PERSON = 8;

/** `GET /events`: one connection per tab, for people who are signed in. */
export const liveRoutes: FastifyPluginAsync<{ readonly hub: LiveHub }> = async (
  app,
  { hub },
) => {
  // Not `onClose`: that waits for open requests, and these never end by themselves.
  app.addHook('preClose', async () => hub.closeAll());

  app.get('/', async ({ visitor: { session, user }, raw: request }, reply) => {
    // 204 tells a browser not to try again, unlike an error.
    if (!session || !user || hub.countFor(user.id) >= CONNECTIONS_PER_PERSON) {
      return reply.code(204).send();
    }
    const { raw: response } = reply.hijack();
    response.writeHead(200, {
      ...(reply.getHeaders() as Record<string, string>),
      'Content-Type': 'text/event-stream; charset=utf-8',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });
    response.write('retry: 3000\n\n');

    const heartbeat = setInterval(() => response.write(':\n\n'), HEARTBEAT);
    const remove = hub.add({
      personId: user.id,
      sessionId: session.id,
      // JSON has no line breaks of its own, which would end the message.
      send: (topic, message) =>
        response.write(`event: ${topic}\ndata: ${JSON.stringify(message)}\n\n`),
      close: () => response.end(),
    });
    request.on('close', () => {
      clearInterval(heartbeat);
      remove();
    });
    return reply;
  });
};
