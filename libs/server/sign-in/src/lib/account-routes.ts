import '@marketplace/server/open-market';
import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import { NewAccount } from '@marketplace/core/authentication/util';
import { HttpError, nothing } from '@marketplace/server/http';
import { confirmedFromNow, tooMany } from './front-door';
import type { DoorOptions } from './session-routes';
import {
  SMALL,
  admitted,
  bodyOf,
  code,
  email,
  newPassword,
  sentCode,
} from './session-schemas';
import { requireConfirmed, signedInOnly } from '@marketplace/server/session';

/**
 * Opening an account and getting back into one. None of the answers says
 * whether an address has an account here.
 */
export const accountRoutes: FastifyPluginAsync<DoorOptions> = async (
  app,
  { door, authentication },
) => {
  const marketOf = ({ currentMarket }: FastifyRequest) =>
    currentMarket?.configuration.market;

  const accountsOf = (market: string | undefined) => {
    const { accounts } = authentication(market);
    if (!accounts) throw new HttpError(405, 'Accounts are opened elsewhere');
    return accounts;
  };

  /** Every code is an e-mail to somebody who may not have asked for it. */
  const countCode = (request: FastifyRequest, address: string) => {
    const mailbox = `mail:${address}`;
    if (door.guesses.isBlocked(mailbox)) throw tooMany();
    if (door.perAddress.isBlocked(request.ip)) throw tooMany();
    door.guesses.count(mailbox);
    door.perAddress.count(request.ip);
  };

  app.post<{ Body: NewAccount }>(
    '/accounts',
    {
      bodyLimit: SMALL,
      schema: {
        body: bodyOf({
          name: {
            type: 'string',
            minLength: 1,
            maxLength: 100,
            pattern: '\\S',
          },
          email,
          password: newPassword,
        }),
        response: { 202: sentCode },
      },
    },
    async (request, reply) => {
      const address = normal(request.body.email);
      countCode(request, address);
      const accounts = accountsOf(marketOf(request));
      await accounts.register({
        name: request.body.name.trim(),
        email: address,
        password: request.body.password,
      });
      reply.code(202);
      return { code: await accounts.sendCode(address) };
    },
  );

  app.post<{ Body: { email: string } }>(
    '/codes',
    {
      bodyLimit: SMALL,
      schema: { body: bodyOf({ email }), response: { 202: sentCode } },
    },
    async (request, reply) => {
      const address = normal(request.body.email);
      countCode(request, address);
      reply.code(202);
      return {
        code: await accountsOf(marketOf(request)).sendCode(address),
      };
    },
  );

  app.post<{ Body: { email: string; code: string } }>(
    '/codes/redemption',
    {
      bodyLimit: SMALL,
      schema: { body: bodyOf({ email, code }), response: admitted },
    },
    async (request, reply) => {
      const address = normal(request.body.email);
      const guess = `mail-code:${address}`;
      if (door.guesses.isBlocked(guess)) throw tooMany();
      const market = marketOf(request);
      const person = await accountsOf(market).redeemCode(
        address,
        request.body.code.replaceAll(/\s/g, ''),
      );
      door.guard(guess, () => person !== undefined);
      if (!person) throw new HttpError(422, "That doesn't match");
      // Who reads their mail may also choose a new password.
      return door.admit(request, reply, person, market, {
        confirmedUntil: confirmedFromNow(),
      });
    },
  );

  app.put<{ Body: { password: string } }>(
    '/password',
    {
      onRequest: signedInOnly,
      bodyLimit: SMALL,
      schema: {
        body: bodyOf({ password: newPassword }),
        response: { 204: nothing },
      },
    },
    async (request, reply) => {
      const { session } = requireConfirmed(request.visitor);
      const { person, signedInAt } = session;
      await accountsOf(signedInAt).changePassword(
        person.id,
        request.body.password,
      );
      // Whoever knew the old one is out.
      door.sessions
        .ofTheSamePerson(session)
        .filter(({ id }) => id !== session.id)
        .forEach((other) => door.end(other));
      reply.code(204);
    },
  );
};

const normal = (address: string) => address.trim().toLowerCase();
