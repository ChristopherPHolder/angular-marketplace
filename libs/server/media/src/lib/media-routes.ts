import { Effect, Layer, Schema } from 'effect';
import { HttpServerResponse } from 'effect/http';
import {
  HttpApi,
  HttpApiBuilder,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from 'effect/http-api';
import { IMAGE_RULES } from '@marketplace/core/media/util';
import {
  BodyLimit,
  KB,
  NotFound,
  WithoutToken,
  refusals,
  textUpTo,
  NotForAgents,
  routesOf,
} from '@marketplace/server/http';
import {
  Access,
  FromVisitor,
  signedIn,
  whenSignedIn,
} from '@marketplace/server/session';
import { MediaStore } from './media-store';

const YEAR = 365 * 24 * 60 * 60;
const MEGABYTE = 1024 * KB;

const params = { id: Schema.String.check(Schema.isGUID()) };

const MediaApi = HttpApi.make('media').add(
  HttpApiGroup.make('files')
    .add(
      HttpApiEndpoint.put('receive', '/:id', {
        params,
        payload: IMAGE_RULES.types.map((contentType) =>
          Schema.Uint8Array.pipe(HttpApiSchema.asUint8Array({ contentType })),
        ),
        success: HttpApiSchema.NoContent,
        error: refusals,
      })
        .annotate(
          NotForAgents,
          'Takes the bytes of a picture, which a tool can’t hold',
        )
        .annotate(BodyLimit, IMAGE_RULES.maxMegabytes * MEGABYTE)
        // The address of a ticket is a secret already.
        .annotate(WithoutToken, true),
      HttpApiEndpoint.get('show', '/:id', {
        params,
        success: Schema.Uint8Array.pipe(HttpApiSchema.asUint8Array()),
        error: refusals,
      }).annotate(
        NotForAgents,
        'Gives the bytes of a picture, which a tool can’t hold',
      ),
    )
    .prefix('/api/media/files')
    .middleware(FromVisitor),
  HttpApiGroup.make('uploads')
    .add(
      HttpApiEndpoint.post('announce', '/', {
        payload: Schema.Struct({
          name: textUpTo(300, 1),
          type: textUpTo(100),
          size: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
        }),
        success: Schema.Struct({ id: Schema.String, url: Schema.String }).pipe(
          HttpApiSchema.status(201),
        ),
        error: refusals,
      })
        .annotate(
          NotForAgents,
          'The start of an upload, which a tool can’t finish',
        )
        .annotate(BodyLimit, 4 * KB),
      HttpApiEndpoint.post('finish', '/:id/finish', {
        params,
        success: Schema.Struct({
          src: Schema.String,
          alt: Schema.String,
          width: Schema.Int,
          height: Schema.Int,
        }),
        error: refusals,
      }).annotate(
        NotForAgents,
        'The end of an upload, which a tool can’t start',
      ),
    )
    .annotateEndpoints(Access, whenSignedIn)
    .prefix('/api/media/uploads')
    .middleware(FromVisitor),
);

/** The files themselves: `PUT /media/files/:id` with a ticket, and `GET`. */
const files = HttpApiBuilder.group(
  MediaApi,
  'files',
  Effect.fnUntraced(function* (all) {
    const store = yield* MediaStore;
    return all
      .handle('receive', ({ params, payload }) =>
        store.receive(
          params.id,
          Buffer.from(payload.buffer, payload.byteOffset, payload.byteLength),
        ),
      )
      .handle(
        'show',
        Effect.fnUntraced(function* ({ params }) {
          const image = yield* store.find(params.id);
          if (!image) return yield* new NotFound();
          return HttpServerResponse.uint8Array(image.file, {
            contentType: image.type,
            headers: {
              'Cache-Control': `public, max-age=${YEAR}, immutable`,
              // Whatever somebody hides in an image, it can't run anything.
              'Content-Security-Policy': "default-src 'none'; sandbox",
            },
          });
        }),
      );
  }),
);

/** `POST /media/uploads` announces a file, `POST /:id/finish` makes a picture of it. */
const uploads = HttpApiBuilder.group(
  MediaApi,
  'uploads',
  Effect.fnUntraced(function* (all) {
    const store = yield* MediaStore;
    return all
      .handle(
        'announce',
        Effect.fnUntraced(function* ({ payload }) {
          const { user } = yield* signedIn;
          return yield* store.prepare(user.id, payload);
        }),
      )
      .handle(
        'finish',
        Effect.fnUntraced(function* ({ params }) {
          const { user } = yield* signedIn;
          return yield* store.finish(user.id, params.id);
        }),
      );
  }),
);

/** `/media`: pictures people send, and everybody sees. */
export const mediaRoutes = routesOf(MediaApi).pipe(
  Layer.provide([files, uploads]),
);
