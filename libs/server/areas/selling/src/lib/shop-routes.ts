import { FastifyInstance } from 'fastify';
import { NewShop } from '@marketplace/core/session/util';
import { HttpError } from '@marketplace/server/http';
import { AreaPluginOptions } from '@marketplace/server/plugins';
import { requireSignedIn } from '@marketplace/server/session';

const words = { type: 'string', maxLength: 60 } as const;

/**
 * `/shops`: a shop that is open at once, where the market looks at nobody
 * first. Everywhere else somebody asks for one and waits.
 */
export function shopRoutes(
  app: FastifyInstance,
  { marketOf }: Pick<AreaPluginOptions, 'marketOf'>,
): void {
  app.post<{ Body: NewShop }>(
    '/shops',
    {
      onRequest: async ({ visitor }) => void requireSignedIn(visitor),
      schema: {
        body: {
          type: 'object',
          required: ['name', 'kind'],
          additionalProperties: false,
          properties: {
            name: { ...words, minLength: 1, pattern: '\\S' },
            kind: { type: 'string', enum: ['private', 'professional'] },
            city: words,
            contactPhone: { type: 'string', maxLength: 30 },
            contactByChat: { type: 'boolean' },
          },
        },
        response: {
          201: { type: 'object', properties: { id: { type: 'string' } } },
        },
      },
    },
    async (request, reply) => {
      const { configuration, data, people } = marketOf(request);
      if (configuration.selling?.shops?.review !== false) {
        throw new HttpError(403, 'Somebody looks at every new shop here');
      }
      const { companies } = people;
      if (!companies?.open) {
        throw new HttpError(405, 'Somebody else keeps the companies here');
      }
      const { visitor, body } = request;
      const { user } = requireSignedIn(visitor);
      const [own] = await data.all('seller', { filters: { userId: user.id } });
      if (own) throw new HttpError(409, 'You have a shop already');
      const shop = await data.create(
        'seller',
        {
          city: '',
          ...body,
          name: body.name.trim(),
          userId: user.id,
          specialties: [],
          status: 'active',
        },
        visitor,
      );
      await companies.open({
        id: shop.id,
        name: String(shop['name']),
        ownerId: user.id,
      });
      return reply.code(201).send({ id: shop.id });
    },
  );
}
