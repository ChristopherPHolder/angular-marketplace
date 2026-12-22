import { RequestHandler } from 'express';
import { Visitors } from '../session/visitor';
import { LiveHub } from './live-hub';

/** Proxies end a connection on which nothing happens. */
const HEARTBEAT = 25_000;
const CONNECTIONS_PER_PERSON = 8;

/** `GET /api/events`: one connection per tab, for people who are signed in. */
export function liveEvents(hub: LiveHub, visitors: Visitors): RequestHandler {
  return (request, response) => {
    const { session, user } = visitors.read(request, undefined);
    // 204 tells a browser not to try again, unlike an error.
    if (!session || !user || hub.countFor(user.id) >= CONNECTIONS_PER_PERSON) {
      response.status(204).end();
      return;
    }
    response.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-store',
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
  };
}
