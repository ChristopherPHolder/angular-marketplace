import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { TestClock } from 'effect/testing';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoMediaSource } from './create-demo-media-source';

const pier = {
  market: 'harbour',
  name: 'pier.jpg',
  type: 'image/jpeg',
  size: 5_000,
};
const file = {
  type: 'image/jpeg',
  size: 5_000,
  src: '/media/pier.jpg',
  width: 800,
  height: 600,
};

describe(createDemoMediaSource, () => {
  it.effect('turns what arrived into a picture', () =>
    Effect.gen(function* () {
      const source = setup();

      const { id, url } = yield* source.prepareUpload(pier);
      yield* source.arrived(id, file);

      expect(url).toBe(`/api/media/uploads/${id}`);
      expect(yield* source.finishUpload(id)).toEqual({
        src: '/media/pier.jpg',
        width: 800,
        height: 600,
        alt: '',
      });
    }),
  );

  it.effect('refuses a kind of file nobody can look at', () =>
    Effect.gen(function* () {
      const program = {
        ...pier,
        name: 'pier.exe',
        type: 'application/x-msdownload',
      };

      expect(yield* Effect.flip(setup().prepareUpload(program))).toMatchObject({
        _tag: 'Invalid',
        message: 'pier.exe is not a kind of file we can use',
      });
    }),
  );

  it.effect('refuses something else than what was announced', () =>
    Effect.gen(function* () {
      const source = setup();
      const { id } = yield* source.prepareUpload(pier);

      yield* source.arrived(id, { ...file, size: 900_000 });

      expect(yield* Effect.flip(source.finishUpload(id))).toMatchObject({
        _tag: 'Invalid',
      });
    }),
  );

  it.effect('only waits for a short time', () =>
    Effect.gen(function* () {
      const source = setup();
      const { id } = yield* source.prepareUpload(pier);
      expect(yield* Effect.flip(source.finishUpload(id))).toMatchObject({
        _tag: 'Conflict',
      });

      yield* TestClock.adjust('16 minutes');

      expect(yield* Effect.flip(source.arrived(id, file))).toMatchObject({
        message: expect.stringContaining('only open for a short time'),
      });
    }),
  );

  it.effect('forgets what was removed', () =>
    Effect.gen(function* () {
      const source = setup();
      const { id } = yield* source.prepareUpload(pier);

      yield* source.remove(id);

      expect(yield* Effect.flip(source.finishUpload(id))).toMatchObject({
        _tag: 'NotFound',
      });
    }),
  );
});

function setup() {
  return createDemoMediaSource(mergeConfiguration({ market: 'harbour' }));
}
