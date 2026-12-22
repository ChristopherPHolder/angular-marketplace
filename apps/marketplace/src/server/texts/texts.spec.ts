// @vitest-environment node
import { markets } from '../markets';
import { listedTexts, usedTexts } from '../testing/used-texts';
import { de } from './de';
import { es } from './es';

const languages = [
  { language: 'German', texts: de },
  { language: 'Spanish', texts: es },
];

/** Tools for the people who run a market. In the demo they stay English. */
const IN_ENGLISH = ['analytics', 'operations', 'platform', 'studio'];

const used = new Map([
  // The generator knows its texts better, such as the ones in a constant.
  ...listedTexts('tools/generate/texts', [...IN_ENGLISH, 'sources']),
  ...usedTexts([
    // Not `start/`: choosing a market is English, before any market is open.
    'apps/marketplace/src/app/{market,no-access,not-found,sign-in}/**/*.{ts,html}',
    `libs/!(${[...IN_ENGLISH, 'sources'].join('|')})/**/src/lib/**/*.{ts,html}`,
  ]),
]);

describe.each(languages)("the app's words in $language", ({ texts }) => {
  it('are there for the same texts as in the other languages', () => {
    expect(Object.keys(texts).sort()).toEqual(Object.keys(de).sort());
  });

  it('cover everything buyers and sellers can read', () => {
    const missing = [...used].filter(([english]) => !(english in texts));

    expect(Object.fromEntries(missing)).toEqual({});
  });

  it('keep the places where values go', () => {
    const placesIn = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

    const broken = Object.entries(texts).filter(
      ([english, text]) => String(placesIn(english)) !== String(placesIn(text)),
    );

    expect(broken).toEqual([]);
  });
});

describe('texts a market says its own way', () => {
  it.each(markets.map(({ configuration }) => configuration))(
    '$name changes only texts the app has',
    ({ texts = {} }) => {
      const unknown = Object.keys(texts).filter((text) => !used.has(text));

      expect(unknown).toEqual([]);
    },
  );
});
