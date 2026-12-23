import { FastifyPluginAsync } from 'fastify';
import { TrackedEvent } from '@marketplace/core/tracking/util';
import { nothing } from '@marketplace/server/http';
import { TrackedEvents } from './tracked-events';

const name = { type: 'string', maxLength: 200 } as const;

const eventOf = (type: TrackedEvent['type'], about: string) => ({
  type: 'object',
  required: ['type', about],
  properties: { type: { const: type }, [about]: name },
});

/**
 * `POST /tracking`. A beacon can't add a header, so this is a write without
 * protection against forgery. All it can do is count.
 */
export const trackingRoutes: FastifyPluginAsync<{
  readonly events: TrackedEvents;
}> = async (app, { events }) => {
  // Browsers send a beacon as plain text, unless they ask us for permission first.
  app.addContentTypeParser(
    'text/plain',
    { parseAs: 'string' },
    app.getDefaultJsonParser('error', 'error'),
  );

  app.post<{ Body: TrackedEvent[] }>(
    '/',
    {
      bodyLimit: 64 * 1024,
      config: { withoutToken: true },
      schema: {
        body: {
          type: 'array',
          maxItems: 100,
          items: {
            anyOf: [
              eventOf('page-view', 'path'),
              eventOf('widget-view', 'widget'),
              eventOf('click', 'target'),
            ],
          },
        },
        response: { 204: nothing },
      },
    },
    async (request, reply) => {
      for (const event of request.body) events.add(event);
      reply.code(204);
    },
  );
};
