import '@marketplace/server/open-market';
import { FastifyPluginAsync } from 'fastify';
import { HttpError, nothing } from '@marketplace/server/http';
import { accountIn } from './front-door';
import type { DoorOptions } from './session-routes';
import { SMALL, admitted, bodyOf, code } from './session-schemas';
import { linkFor } from './time-codes';
import {
  SignedIn,
  requireConfirmed,
  requireSignedIn,
  signedInOnly,
} from '@marketplace/server/session';

const recoveryCodesSchema = {
  type: 'object',
  properties: { recoveryCodes: { type: 'array', items: { type: 'string' } } },
} as const;

/** `/session/second-step`: a code from an app on top of the password. */
export const secondStepRoutes: FastifyPluginAsync<DoorOptions> = async (
  app,
  { door },
) => {
  const mine = ({ session }: SignedIn) => accountIn(session);

  app.get(
    '/',
    {
      onRequest: signedInOnly,
      schema: {
        response: {
          200: {
            type: 'object',
            properties: {
              isOn: { type: 'boolean' },
              codesLeft: { type: 'integer' },
            },
          },
        },
      },
    },
    async ({ visitor }) =>
      door.secondSteps.stateOf(mine(requireSignedIn(visitor))),
  );

  /** The rest of signing in. */
  app.post<{ Body: { code: string } }>(
    '/',
    {
      bodyLimit: SMALL,
      schema: { body: bodyOf({ code }), response: admitted },
    },
    async (request, reply) => door.finish(request, reply, request.body.code),
  );

  app.post(
    '/key',
    {
      onRequest: signedInOnly,
      schema: {
        response: {
          201: {
            type: 'object',
            properties: { key: { type: 'string' }, link: { type: 'string' } },
          },
        },
      },
    },
    async ({ visitor, currentMarket }, reply) => {
      const confirmed = requireConfirmed(visitor);
      const key = door.secondSteps.offer(mine(confirmed));
      const market = currentMarket?.configuration.name ?? 'Marketplace';
      reply.code(201);
      return { key, link: linkFor(key, market, confirmed.user.name) };
    },
  );

  app.put<{ Body: { code: string } }>(
    '/',
    {
      onRequest: signedInOnly,
      bodyLimit: SMALL,
      schema: {
        body: bodyOf({ code }),
        response: { 200: recoveryCodesSchema },
      },
    },
    async ({ visitor, body }) => {
      const account = mine(requireConfirmed(visitor));
      let recoveryCodes: readonly string[] | undefined;
      door.guard(`code:${account}`, () => {
        recoveryCodes = door.secondSteps.turnOn(account, body.code);
        return recoveryCodes !== undefined;
      });
      return { recoveryCodes };
    },
  );

  app.post(
    '/recovery-codes',
    {
      onRequest: signedInOnly,
      schema: { response: { 201: recoveryCodesSchema } },
    },
    async ({ visitor }, reply) => {
      const recoveryCodes = door.secondSteps.renewCodes(
        mine(requireConfirmed(visitor)),
      );
      if (!recoveryCodes) throw new HttpError(409, 'There is no second step');
      reply.code(201);
      return { recoveryCodes };
    },
  );

  app.delete(
    '/',
    { onRequest: signedInOnly, schema: { response: { 204: nothing } } },
    async ({ visitor }, reply) => {
      door.secondSteps.turnOff(mine(requireConfirmed(visitor)));
      reply.code(204);
    },
  );
};
