import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createContentSystemConnection } from '@marketplace/sources/content-system/connection';
import { createContentSystemLocalizationSource } from './create-content-system-localization-source';

describe(createContentSystemLocalizationSource, () => {
  it('answers in the closest language there is', async () => {
    const { language, texts } = await setup().translation({
      market: 'harbour',
      language: 'de-AT',
    });

    expect(language).toBe('de');
    expect(texts['Search']).toBe('Suchen');
  });

  it('lets the market’s own words win, in its own language only', async () => {
    const source = setup();

    const german = await source.translation({
      market: 'harbour',
      language: 'de',
    });
    const french = await source.translation({
      market: 'harbour',
      language: 'fr',
    });

    expect(german.texts['Add to bag']).toBe('Ab ins Boot');
    expect(french.texts['Add to bag']).toBe('Ajouter au panier');
  });

  it('says so when nobody translated it', async () => {
    const unknown = setup().translation({ market: 'harbour', language: 'tlh' });

    await expect(unknown).rejects.toMatchObject({ status: 404 });
  });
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
