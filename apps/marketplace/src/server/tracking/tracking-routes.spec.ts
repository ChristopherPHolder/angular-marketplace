// @vitest-environment node
import fastify from 'fastify';
import { TrackedEvent } from '@marketplace/core/tracking/util';
import { TrackedEvents } from './tracked-events';
import { trackingRoutes } from './tracking-routes';

describe('trackingRoutes', () => {
  it('counts what a beacon sends as plain text', async () => {
    const { events, send } = await setup();
    const view: TrackedEvent = { type: 'page-view', path: '/sneakers' };

    const answer = await send(JSON.stringify([view, view]));

    expect(answer.statusCode).toBe(204);
    expect(events.count(view)).toBe(2);
  });

  it.each(['nonsense', '{"type":"click"}', '[{"type":"hack","path":"/"}]'])(
    'refuses %s',
    async (body) => {
      const { send } = await setup();

      expect((await send(body)).statusCode).toBe(400);
    },
  );
});

async function setup() {
  const app = fastify();
  const events = new TrackedEvents();
  app.removeContentTypeParser('text/plain');
  await app.register(trackingRoutes, { events });
  return {
    events,
    send: (payload: string) =>
      app.inject({
        method: 'POST',
        url: '/',
        headers: { 'content-type': 'text/plain;charset=UTF-8' },
        payload,
      }),
  };
}
