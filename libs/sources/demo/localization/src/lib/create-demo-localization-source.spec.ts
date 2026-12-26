import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { createDemoLocalizationSource } from './create-demo-localization-source';
import { GERMAN } from './german';
import { SPANISH } from './spanish';

describe(createDemoLocalizationSource, () => {
  it.effect('answers in the closest language it speaks', () =>
    Effect.gen(function* () {
      const { language, texts } = yield* setup().translation({
        market: 'hafen',
        language: 'de-AT',
      });

      expect(language).toBe('de');
      expect(texts['Waiting for an answer']).toBe('Wartet auf Antwort');
    }),
  );

  it.effect(
    'uses the words of the market, in the language of the market only',
    () =>
      Effect.gen(function* () {
        const source = setup();

        const german = yield* source.translation({
          market: 'hafen',
          language: 'de',
        });
        const spanish = yield* source.translation({
          market: 'hafen',
          language: 'es',
        });

        expect(german.texts['Seller']).toBe('Werft');
        expect(spanish.texts['Seller']).toBe('Vendedor');
      }),
  );

  it.effect('refuses a language nobody speaks', () =>
    Effect.gen(function* () {
      expect(
        yield* Effect.flip(
          setup().translation({ market: 'hafen', language: 'eo' }),
        ),
      ).toMatchObject({ _tag: 'NotFound' });
    }),
  );

  it('has the same texts in every language', () => {
    expect(Object.keys(SPANISH).sort()).toEqual(Object.keys(GERMAN).sort());
  });
});

function setup() {
  const hafen = mergeConfiguration({
    market: 'hafen',
    language: 'de',
    texts: { Seller: 'Werft' },
  });
  return createDemoLocalizationSource(hafen, createDemoConnection());
}
