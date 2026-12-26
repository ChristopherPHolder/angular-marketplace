import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createContentSystemConnection } from '@marketplace/sources/content-system/connection';
import { createContentSystemLocalizationSource } from './create-content-system-localization-source';

describe(createContentSystemLocalizationSource, () => {
  it.effect('answers in the closest language there is', () =>
    Effect.gen(function* () {
      const { language, texts } = yield* setup().translation({
        market: 'harbour',
        language: 'de-AT',
      });

      expect(language).toBe('de');
      expect(texts['Search']).toBe('Suchen');
    }),
  );

  it.effect('lets the market’s own words win, in its own language only', () =>
    Effect.gen(function* () {
      const source = setup();

      const german = yield* source.translation({
        market: 'harbour',
        language: 'de',
      });
      const french = yield* source.translation({
        market: 'harbour',
        language: 'fr',
      });

      expect(german.texts['Add to bag']).toBe('Ab ins Boot');
      expect(french.texts['Add to bag']).toBe('Ajouter au panier');
    }),
  );

  it.effect('says so when nobody translated it', () =>
    Effect.gen(function* () {
      const unknown = setup().translation({
        market: 'harbour',
        language: 'tlh',
      });

      expect(yield* Effect.flip(unknown)).toMatchObject({ _tag: 'NotFound' });
    }),
  );
});

function setup() {
  const harbour = mergeConfiguration({
    market: 'harbour',
    language: 'de',
    texts: { 'Add to bag': 'Ab ins Boot' },
  });
  return createContentSystemLocalizationSource(
    harbour,
    createContentSystemConnection(),
  );
}
