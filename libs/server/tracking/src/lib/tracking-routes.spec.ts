// @vitest-environment node
import { Layer } from 'effect';
import { TrackedEvent } from '@marketplace/core/tracking/util';
import { createMarketServer } from '@marketplace/server/testing';
import { ask } from '@marketplace/server/http/testing';
import { TrackedEvents } from './tracked-events';
import { trackingRoutes } from './tracking-routes';

describe('trackingRoutes', () => {
  it('counts what a beacon sends as plain text', async () => {
    const { count, send } = await setup();
    const view: TrackedEvent = { type: 'page-view', path: '/sneakers' };

    const answer = await send(JSON.stringify([view, view]));

    expect(answer.statusCode).toBe(204);
    expect(await count(view)).toBe(2);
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
  const server = await createMarketServer(
    trackingRoutes.pipe(Layer.provideMerge(TrackedEvents.layer)),
  );
  return {
    count: (event: TrackedEvent) =>
      server.run(TrackedEvents.use((events) => events.count(event))),
    send: (payload: string) =>
      ask(server, {
        method: 'POST',
        url: '/api/tracking',
        headers: { 'content-type': 'text/plain;charset=UTF-8' },
        payload,
      }),
  };
}
