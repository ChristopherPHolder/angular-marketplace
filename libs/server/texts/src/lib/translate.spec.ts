// @vitest-environment node
import { Effect } from 'effect';
import { it } from '@effect/vitest';
import {
  ConfigurationLayer,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { TextSource } from '@marketplace/core/localization/contract';
import { OnServer, SourceUnavailable } from '@marketplace/core/sources/util';
import { NotFound } from '@marketplace/server/http';
import { SpeakingMarket, translate } from './translate';

describe(translate, () => {
  it.effect(
    "lets a market say something its own way, above the source's words and ours",
    () =>
      Effect.gen(function* () {
        const market = createMarket(
          { language: 'de', texts: { 'Buy again': 'Noch ein Paar' } },
          { 'Buy again': 'Aus dem Redaktionssystem', Season: 'Saison' },
        );

        const { language, texts } = yield* translate(market, 'de-AT');

        expect(language).toBe('de');
        expect(texts).toMatchObject({
          'Buy again': 'Noch ein Paar',
          Season: 'Saison',
          'Your return': 'Ihre Rückgabe',
        });
      }),
  );

  it.effect("doesn't mix a market's own words into another language", () =>
    Effect.gen(function* () {
      const market = createMarket({
        language: 'de',
        texts: { 'Buy again': 'Noch ein Paar' },
        translations: { es: { 'Your return': 'Tu vuelta' } },
      });

      const { texts } = yield* translate(market, 'es');

      expect(texts['Buy again']).not.toBe('Noch ein Paar');
      expect(texts['Your return']).toBe('Tu vuelta');
    }),
  );

  it.effect('still speaks when the source with more words is down', () =>
    Effect.gen(function* () {
      const market = createMarket({ language: 'de' }, 'down');

      const { texts } = yield* translate(market, 'de');

      expect(texts['Your return']).toBe('Ihre Rückgabe');
    }),
  );

  it.effect('refuses a language nobody wrote', () =>
    Effect.gen(function* () {
      const refused = yield* Effect.flip(
        translate(createMarket({ language: 'de' }), 'fr'),
      );
      expect(refused).toBeInstanceOf(NotFound);
    }),
  );

  function createMarket(
    configuration: ConfigurationLayer,
    words: Readonly<Record<string, string>> | 'down' = {},
  ): SpeakingMarket {
    const source: OnServer<TextSource> = {
      translation: ({ language }) =>
        words === 'down'
          ? new SourceUnavailable({ message: 'No connection' })
          : Effect.succeed({ language, texts: words }),
    };
    return {
      configuration: Effect.succeed(mergeConfiguration(configuration)),
      data: { service: <Contract>() => source as Contract },
    };
  }
});
