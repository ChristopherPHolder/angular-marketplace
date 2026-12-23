import { FastifyPluginAsync, FastifyRequest } from 'fastify';
import { isOwnSubject } from '@marketplace/core/configuration/util';
import {
  Body,
  HttpError,
  anyObject,
  nothing,
  openObject,
} from '@marketplace/server/http';
import { requireSignedIn, signedInOnly } from '@marketplace/server/session';
import { operatorRoutes } from './operator-routes';
import { PersonalBook } from './personal-book';
import { SETTING_LIMIT, subjectParams } from './setting-schemas';

export interface PersonalOptions {
  readonly book: PersonalBook;
}

/**
 * `/personal` of a market. Everything here belongs to whoever asks, so it
 * carries `no-store`, like every answer that doesn't say otherwise.
 */
export const personalRoutes: FastifyPluginAsync<PersonalOptions> = async (
  app,
  { book },
) => {
  app.get(
    '/',
    { schema: { response: { 200: anyObject } } },
    async ({ market, visitor }) =>
      book.layersFor(market.configuration.market, visitor.user?.id),
  );

  app.put<{ Params: { subject: string }; Body: Body }>(
    '/own/:subject',
    {
      onRequest: signedInOnly,
      bodyLimit: SETTING_LIMIT,
      schema: {
        params: subjectParams,
        body: openObject,
        response: { 204: nothing },
      },
    },
    async (request, reply) => {
      save(book, request, request.body);
      reply.code(204);
    },
  );

  app.delete<{ Params: { subject: string } }>(
    '/own/:subject',
    {
      onRequest: signedInOnly,
      schema: { params: subjectParams, response: { 204: nothing } },
    },
    async (request, reply) => {
      save(book, request);
      reply.code(204);
    },
  );

  await app.register(operatorRoutes, { prefix: '/operator', book });
};

function save(
  book: PersonalBook,
  request: FastifyRequest<{ Params: { subject: string } }>,
  values?: Body,
): void {
  const { market, params, visitor } = request;
  if (!isOwnSubject(params.subject)) {
    throw new HttpError(403, "That isn't yours to set");
  }
  const { user } = requireSignedIn(visitor);
  const isKept = book.set(
    market.configuration.market,
    `person:${user.id}`,
    params.subject,
    values,
  );
  if (!isKept) throw new HttpError(422, 'That is too many settings');
}
