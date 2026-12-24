import { FastifyInstance } from 'fastify';
import { HttpError, RateLimiter, sourceId } from '@marketplace/server/http';
import { AreaPluginOptions } from '@marketplace/server/plugins';

interface Letter {
  readonly name: string;
  readonly email: string;
  readonly phone?: string;
  readonly text: string;
  readonly listingId?: string;
}

const HOUR = 60 * 60 * 1000;

/**
 * `/shops/:id/letters`: writing to a seller without an account. It arrives where
 * their other messages are, with how to reach whoever wrote it.
 */
export function letterRoutes(
  app: FastifyInstance,
  { marketOf }: Pick<AreaPluginOptions, 'marketOf'>,
): void {
  const perSender = new RateLimiter(10, HOUR);

  app.post<{ Params: { readonly id: string }; Body: Letter }>(
    '/shops/:id/letters',
    {
      bodyLimit: 32 * 1024,
      schema: {
        params: { type: 'object', properties: { id: sourceId } },
        body: {
          type: 'object',
          required: ['name', 'email', 'text'],
          additionalProperties: false,
          properties: {
            name: { type: 'string', maxLength: 80, pattern: '\\S' },
            email: {
              type: 'string',
              maxLength: 200,
              pattern: '^[^\\s@<>]+@[^\\s@<>]+$',
            },
            phone: { type: 'string', maxLength: 30, pattern: '^[0-9+() .-]*$' },
            text: { type: 'string', maxLength: 5000, pattern: '\\S' },
            listingId: sourceId,
          },
        },
      },
    },
    async (request, reply) => {
      const { visitor, params, body, ip } = request;
      const sender = visitor.user?.id ?? ip;
      if (perSender.isBlocked(sender)) {
        throw new HttpError(429, 'Too many attempts. Try again later');
      }
      perSender.count(sender);
      const { data } = marketOf(request);
      const seller = await data.findOne('seller', params.id);
      if (seller['status'] !== 'active') {
        throw new HttpError(404, 'This shop isn’t open');
      }
      const { text, listingId, name, email, phone } = body;
      const listing = listingId && (await data.findOne('listing', listingId));
      const authorId = visitor.user?.id ?? '';
      await data.create(
        'conversation',
        {
          subject: 'Question about a listing',
          kind: 'private',
          listingId:
            listing && listing['sellerId'] === seller.id
              ? listing.id
              : undefined,
          startedById: authorId,
          withId: seller['userId'],
          guest: { name: name.trim(), email, ...(phone && { phone }) },
          messages: [
            { id: '1', authorId, text, sentAt: new Date().toISOString() },
          ],
        },
        visitor,
      );
      return reply.code(204).send();
    },
  );
}
