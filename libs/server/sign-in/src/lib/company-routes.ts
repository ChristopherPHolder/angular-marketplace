import { FastifyPluginAsync } from 'fastify';
import { Company } from '@marketplace/core/session/util';
import { HttpError } from '@marketplace/server/http';
import type { DoorOptions } from './session-routes';
import { SMALL, bodyOf, user } from './session-schemas';
import { requireSignedIn, signedInOnly } from '@marketplace/server/session';

const company = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    role: { type: 'string' },
    isCurrent: { type: 'boolean' },
  },
} as const;

/** `/session/companies`: for whom somebody is here. */
export const companyRoutes: FastifyPluginAsync<DoorOptions> = async (
  app,
  { door, authentication },
) => {
  app.addHook('onRequest', signedInOnly);

  app.get(
    '/',
    { schema: { response: { 200: { type: 'array', items: company } } } },
    async ({ visitor }): Promise<readonly Company[]> => {
      const { session, user } = requireSignedIn(visitor);
      const { companies } = authentication(session.signedInAt);
      const all = (await companies?.list(session.person.id)) ?? [];
      return all.map((one) => ({
        ...one,
        isCurrent: one.name === user.organization,
      }));
    },
  );

  /**
   * Acts for another company, or for nobody but themselves. It is a new
   * session, so nothing they may no longer do stays open.
   */
  app.put<{ Body: { id: string | null } }>(
    '/current',
    {
      bodyLimit: SMALL,
      schema: {
        body: bodyOf({ id: { type: ['string', 'null'], maxLength: 200 } }),
        response: { 201: user },
      },
    },
    async (request, reply) => {
      const { session } = requireSignedIn(request.visitor);
      const { person, signedInAt, confirmedUntil, stay } = session;
      const { companies } = authentication(signedInAt);
      const next = await companies?.actFor(
        person.id,
        request.body.id ?? undefined,
      );
      if (!next) throw new HttpError(404, 'You are not with that company');
      return door.open(
        request,
        reply,
        { ...next, secret: next.secret ?? person.secret },
        signedInAt,
        { confirmedUntil, stay },
      );
    },
  );
};
