import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { createDemoLocalizationSource } from './create-demo-localization-source';
import { GERMAN } from './german';
import { SPANISH } from './spanish';

describe(createDemoLocalizationSource, () => {
  it('answers in the closest language it speaks', async () => {
    const { language, texts } = await setup().translation({
      market: 'hafen',
      language: 'de-AT',
    });

    expect(language).toBe('de');
    expect(texts['Waiting for an answer']).toBe('Wartet auf Antwort');
  });

  it('uses the words of the market, in the language of the market only', async () => {
    const source = setup();

    const german = await source.translation({
      market: 'hafen',
      language: 'de',
    });
    const spanish = await source.translation({
      market: 'hafen',
      language: 'es',
    });

    expect(german.texts['Seller']).toBe('Werft');
    expect(spanish.texts['Seller']).toBe('Vendedor');
  });

  it('refuses a language nobody speaks', async () => {
    await expect(
      setup().translation({ market: 'hafen', language: 'eo' }),
    ).rejects.toMatchObject({ status: 404 });
  });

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
