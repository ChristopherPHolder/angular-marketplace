// @vitest-environment node
import {
  ConfigurationLayer,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { TextSource } from '@marketplace/core/localization/contract';
import { SpeakingMarket, translate } from './translate';

describe(translate, () => {
  it("lets a market say something its own way, above the source's words and ours", async () => {
    const market = createMarket(
      { language: 'de', texts: { 'Buy again': 'Noch ein Paar' } },
      { 'Buy again': 'Aus dem Redaktionssystem', Season: 'Saison' },
    );

    const { language, texts } = await translate(market, 'de-AT');

    expect(language).toBe('de');
    expect(texts).toMatchObject({
      'Buy again': 'Noch ein Paar',
      Season: 'Saison',
      'Your return': 'Ihre Rückgabe',
    });
  });

  it("doesn't mix a market's own words into another language", async () => {
    const market = createMarket({
      language: 'de',
      texts: { 'Buy again': 'Noch ein Paar' },
      translations: { es: { 'Your return': 'Tu vuelta' } },
    });

    const { texts } = await translate(market, 'es');

    expect(texts['Buy again']).not.toBe('Noch ein Paar');
    expect(texts['Your return']).toBe('Tu vuelta');
  });

  it('still speaks when the source with more words is down', async () => {
    const market = createMarket({ language: 'de' }, 'down');

    const { texts } = await translate(market, 'de');

    expect(texts['Your return']).toBe('Ihre Rückgabe');
  });

  it('refuses a language nobody wrote', async () => {
    await expect(
      translate(createMarket({ language: 'de' }), 'fr'),
    ).rejects.toMatchObject({ statusCode: 404 });
  });

  function createMarket(
    configuration: ConfigurationLayer,
    words: Readonly<Record<string, string>> | 'down' = {},
  ): SpeakingMarket {
    const source: TextSource = {
      translation: async ({ language }) => {
        if (words === 'down') throw new Error('No connection');
        return { language, texts: words };
      },
    };
    return {
      configuration: mergeConfiguration(configuration),
      data: { service: <Contract>() => source as Contract },
    };
  }
});
