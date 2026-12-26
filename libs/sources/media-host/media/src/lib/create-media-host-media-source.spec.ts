import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import {
  UploadState,
  createMediaHostConnection,
} from '@marketplace/sources/media-host/connection';
import { createMediaHostMediaSource } from './create-media-host-media-source';

const harbour = mergeConfiguration({ market: 'harbour' });
const pier = {
  market: 'harbour',
  name: 'pier.jpg',
  type: 'image/jpeg',
  size: 5_000,
};
const stored: UploadState = {
  state: 'stored',
  mime: 'image/jpeg',
  bytes: 5_000,
  image: {
    url: 'https://media.invalid/pier.jpg',
    alt_text: null,
    dimensions: [800, 600],
  },
};

describe(createMediaHostMediaSource, () => {
  it.effect(
    'sends the browser straight to the host, and turns what arrived into a picture',
    () =>
      Effect.gen(function* () {
        const { source } = setup(stored);

        const { id, url } = yield* source.prepareUpload(pier);

        expect(url).toBe('https://media.invalid/in/harbour/up-1');
        expect(yield* source.finishUpload(id)).toEqual({
          src: 'https://media.invalid/pier.jpg',
          alt: '',
          width: 800,
          height: 600,
        });
      }),
  );

  it.effect('asks nobody about a kind of file we can’t use', () =>
    Effect.gen(function* () {
      const { source, asked } = setup(stored);
      const program = {
        ...pier,
        name: 'pier.exe',
        type: 'application/x-msdownload',
      };

      expect(yield* Effect.flip(source.prepareUpload(program))).toMatchObject({
        _tag: 'Invalid',
        message: 'pier.exe is not a kind of file we can use',
      });
      expect(
        yield* Effect.flip(source.prepareUpload({ ...pier, size: 30_000_000 })),
      ).toMatchObject({
        message: 'pier.jpg is larger than 20 MB',
      });
      expect(asked).toEqual([]);
    }),
  );

  it.effect('says so while the file is on its way', () =>
    Effect.gen(function* () {
      const { source } = setup({ state: 'waiting' });
      const { id } = yield* source.prepareUpload(pier);

      expect(yield* Effect.flip(source.finishUpload(id))).toMatchObject({
        _tag: 'Conflict',
      });
    }),
  );

  it.effect(
    'refuses something else than what was announced, and has it deleted',
    () =>
      Effect.gen(function* () {
        const { source, asked } = setup({ ...stored, bytes: 900_000 });
        const { id } = yield* source.prepareUpload(pier);

        expect(yield* Effect.flip(source.finishUpload(id))).toMatchObject({
          _tag: 'Invalid',
        });

        expect(asked).toEqual([
          'POST /api/v1/harbour/uploads',
          'GET /api/v1/harbour/uploads/up-1',
          'DELETE /api/v1/harbour/uploads/up-1',
        ]);
      }),
  );

  it.effect(
    'shows a picture of the demo as long as there is no real host',
    () =>
      Effect.gen(function* () {
        const source = createMediaHostMediaSource(
          harbour,
          createMediaHostConnection(),
        );

        const { id } = yield* source.prepareUpload(pier);

        expect(yield* source.finishUpload(id)).toMatchObject({
          src: expect.stringMatching(/^\/demo\/.+\.avif$/),
          width: 1200,
        });
      }),
  );

  it.effect('doesn’t know an upload nobody announced', () =>
    Effect.gen(function* () {
      expect(
        yield* Effect.flip(setup(stored).source.finishUpload('up-9')),
      ).toMatchObject({ _tag: 'NotFound' });
    }),
  );
});

/** A host where every file looks like this once it arrived. */
function setup(arrival: UploadState) {
  const asked: string[] = [];
  const ticket = {
    ticket: 'up-1',
    upload_url: 'https://media.invalid/in/harbour/up-1',
    expires_ms: 0,
  };
  const answers: Readonly<Record<string, () => Response>> = {
    POST: () => Response.json(ticket, { status: 201 }),
    GET: () => Response.json(arrival),
    DELETE: () => new Response(null, { status: 204 }),
  };
  const connection = createMediaHostConnection({
    fetch: async (input, init) => {
      const { method, url } = new Request(input, init);
      asked.push(`${method} ${new URL(url).pathname}`);
      return answers[method]();
    },
  });
  return { source: createMediaHostMediaSource(harbour, connection), asked };
}
