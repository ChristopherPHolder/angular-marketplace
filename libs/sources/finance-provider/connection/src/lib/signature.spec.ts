import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { signatureOf } from './signature';

describe(signatureOf, () => {
  it.effect('signs like everybody else does', () =>
    Effect.gen(function* () {
      const signature = yield* signatureOf(
        'key',
        'The quick brown fox jumps over the lazy dog',
      );

      expect(signature).toBe(
        'f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8',
      );
    }),
  );

  it.effect('gives another signature for another key', () =>
    Effect.gen(function* () {
      expect(yield* signatureOf('one', 'text')).not.toBe(
        yield* signatureOf('two', 'text'),
      );
    }),
  );
});
