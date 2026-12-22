import { FastifyPluginAsync } from 'fastify';
import { Device } from '@marketplace/core/authentication/util';
import { HttpError } from '../http/http-error';
import { nothing } from '../http/schemas';
import type { DoorOptions } from './session-routes';
import { requireSignedIn, signedInOnly } from './visitor';

const device = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    browser: { type: 'string' },
    system: { type: 'string' },
    kind: { type: 'string' },
    isThisOne: { type: 'boolean' },
    openedAt: { type: 'string' },
    lastSeenAt: { type: 'string' },
  },
} as const;

/** `/session/devices`: where somebody is signed in, and ending it from here. */
export const deviceRoutes: FastifyPluginAsync<DoorOptions> = async (
  app,
  { door },
) => {
  app.addHook('onRequest', signedInOnly);

  app.get(
    '/',
    { schema: { response: { 200: { type: 'array', items: device } } } },
    async ({ visitor }): Promise<readonly Device[]> => {
      const { session: current } = requireSignedIn(visitor);
      return door.sessions
        .ofTheSamePerson(current)
        .map(({ id, device, lastSeenAt }) => ({
          ...device,
          isThisOne: id === current.id,
          openedAt: new Date(device.openedAt).toISOString(),
          lastSeenAt: new Date(lastSeenAt).toISOString(),
        }));
    },
  );

  app.delete(
    '/',
    { schema: { response: { 204: nothing } } },
    async ({ visitor }, reply) => {
      const { session: current } = requireSignedIn(visitor);
      for (const other of door.sessions.ofTheSamePerson(current)) {
        if (other.id !== current.id) door.end(other);
      }
      reply.code(204);
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/:id',
    { schema: { response: { 204: nothing } } },
    async ({ visitor, params }, reply) => {
      const { session: current } = requireSignedIn(visitor);
      const other = door.sessions
        .ofTheSamePerson(current)
        .find(({ device }) => device.id === params.id);
      if (!other) throw new HttpError(404, 'Nobody is signed in there');
      if (other.id === current.id) door.leave(reply, other);
      else door.end(other);
      reply.code(204);
    },
  );
};
