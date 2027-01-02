// @vitest-environment node
import { Effect, Layer } from 'effect';
import { TestClock } from 'effect/testing';
import { it } from '@effect/vitest';
import { KeptData } from '@marketplace/server/storage';
import { MediaStore, MediaStoreOptions } from './media-store';

const withStore = (options?: MediaStoreOptions) =>
  Effect.provide(
    MediaStore.layer(options).pipe(Layer.provide(KeptData.layerMemory)),
  );

describe(MediaStore, () => {
  it.effect('shows a picture once its upload is finished', () =>
    Effect.gen(function* () {
      const store = yield* MediaStore;
      const { id } = yield* store.prepare('ada', request());
      yield* store.receive(id, png());
      expect(yield* store.find(id)).toBeUndefined();

      const picture = yield* store.finish('ada', id);

      expect(picture).toMatchObject({ width: 2, height: 3 });
      expect((yield* store.find(id))?.type).toBe('image/png');
    }).pipe(withStore()),
  );

  it.effect('finishes only what somebody started themselves', () =>
    Effect.gen(function* () {
      const store = yield* MediaStore;
      const { id } = yield* store.prepare('ada', request());
      yield* store.receive(id, png());

      const { message } = yield* Effect.flip(store.finish('ben', id));

      expect(message).toBe('Start the upload again');
    }).pipe(withStore()),
  );

  it.effect('takes one file for a ticket, no larger than announced', () =>
    Effect.gen(function* () {
      const store = yield* MediaStore;
      const { id } = yield* store.prepare('ada', request());
      const large = yield* Effect.flip(store.receive(id, png(500)));
      expect(large.message).toContain("isn't an image");

      yield* store.receive(id, png());

      const again = yield* Effect.flip(store.receive(id, png()));
      expect(again.message).toBe('Start the upload again');
    }).pipe(withStore()),
  );

  it.effect('gives a large file back as it came', () =>
    Effect.gen(function* () {
      const store = yield* MediaStore;
      const file = png(3_000_001);
      file.fill('abcdefg', 100);

      const { src } = yield* store.add(file);

      const found = yield* store.find(src.split('/').at(-1) ?? '');
      expect(found?.file.equals(file)).toBe(true);
    }).pipe(withStore()),
  );

  it.effect('forgets a ticket after ten minutes', () =>
    Effect.gen(function* () {
      const store = yield* MediaStore;
      const { id } = yield* store.prepare('ada', request());

      yield* TestClock.adjust('10 minutes');

      const { message } = yield* Effect.flip(store.receive(id, png()));
      expect(message).toBe('Start the upload again');
    }).pipe(withStore()),
  );

  it.effect('lets go of the oldest when it is full', () =>
    Effect.gen(function* () {
      const store = yield* MediaStore;

      const [first, second, third] = yield* Effect.forEach(
        [1, 2, 3],
        Effect.fnUntraced(function* () {
          const { id } = yield* store.prepare('ada', request());
          yield* store.receive(id, png());
          yield* store.finish('ada', id);
          return id;
        }),
      );

      expect(yield* store.find(first)).toBeUndefined();
      expect(yield* store.find(second)).toBeDefined();
      expect(yield* store.find(third)).toBeDefined();
    }).pipe(withStore({ maxBytes: 250 })),
  );

  const request = () => ({ name: 'shoe.png', type: 'image/png', size: 100 });

  /** Two by three pixels, or at least it says so. */
  function png(size = 100): Buffer {
    const file = Buffer.alloc(size);
    file.write('\x89PNG\r\n\x1a\n', 0, 'latin1');
    file.writeUInt32BE(2, 16);
    file.writeUInt32BE(3, 20);
    return file;
  }
});
