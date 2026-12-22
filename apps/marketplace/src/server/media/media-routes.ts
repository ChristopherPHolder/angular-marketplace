import { FastifyPluginAsync } from 'fastify';
import { IMAGE_RULES, UploadRequest } from '@marketplace/core/media/util';
import { HttpError } from '../http/http-error';
import { nothing } from '../http/schemas';
import { requireSignedIn, signedInOnly } from '../session/visitor';
import { MediaStore } from './media-store';

const YEAR = 365 * 24 * 60 * 60;
const MEGABYTE = 1024 * 1024;

const params = {
  type: 'object',
  properties: { id: { type: 'string', format: 'uuid' } },
} as const;

/** The files themselves: `PUT /media/files/:id` with a ticket, and `GET`. */
export const fileRoutes: FastifyPluginAsync<{
  readonly store: MediaStore;
}> = async (app, { store }) => {
  app.addContentTypeParser(
    [...IMAGE_RULES.types],
    { parseAs: 'buffer' },
    (_request, file, done) => done(null, file),
  );

  app.put<{ Params: { id: string }; Body: Buffer }>(
    '/:id',
    {
      bodyLimit: IMAGE_RULES.maxMegabytes * MEGABYTE,
      // The address of a ticket is a secret already.
      config: { withoutToken: true },
      schema: { params, response: { 204: nothing } },
    },
    async (request, reply) => {
      if (!Buffer.isBuffer(request.body)) {
        throw new HttpError(400, 'There is no file');
      }
      store.receive(request.params.id, request.body);
      reply.code(204);
    },
  );

  app.get<{ Params: { id: string } }>(
    '/:id',
    { schema: { params } },
    async (request, reply) => {
      const image = store.find(request.params.id);
      if (!image) throw new HttpError(404, "This doesn't exist");
      reply.type(image.type).headers({
        'Cache-Control': `public, max-age=${YEAR}, immutable`,
        // Whatever somebody hides in an image, it can't run anything.
        'Content-Security-Policy': "default-src 'none'; sandbox",
      });
      return image.file;
    },
  );
};

/** `POST /media/uploads` announces a file, `POST /:id/finish` makes a picture of it. */
export const uploadRoutes: FastifyPluginAsync<{
  readonly store: MediaStore;
}> = async (app, { store }) => {
  app.addHook('onRequest', signedInOnly);

  app.post<{ Body: UploadRequest }>(
    '/',
    {
      bodyLimit: 4 * 1024,
      schema: {
        body: {
          type: 'object',
          required: ['name', 'type', 'size'],
          properties: {
            name: { type: 'string', minLength: 1, maxLength: 300 },
            type: { type: 'string', maxLength: 100 },
            size: { type: 'integer', minimum: 1 },
          },
        },
        response: {
          201: {
            type: 'object',
            properties: { id: { type: 'string' }, url: { type: 'string' } },
          },
        },
      },
    },
    async ({ visitor, body }, reply) => {
      reply.code(201);
      return store.prepare(requireSignedIn(visitor).user.id, body);
    },
  );

  app.post<{ Params: { id: string } }>(
    '/:id/finish',
    {
      schema: {
        params,
        response: {
          200: {
            type: 'object',
            properties: {
              src: { type: 'string' },
              alt: { type: 'string' },
              width: { type: 'integer' },
              height: { type: 'integer' },
            },
          },
        },
      },
    },
    async (request) => {
      const { user } = requireSignedIn(request.visitor);
      return store.finish(user.id, request.params.id);
    },
  );
};
