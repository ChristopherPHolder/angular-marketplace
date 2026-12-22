// @vitest-environment node
import { markets } from '../markets';
import { listedTexts, usedTexts } from '../testing/used-texts';
import { de } from './de';
import { es } from './es';
import { allWords } from './words';

const languages = [
  { language: 'German', areas: de, texts: allWords(de) },
  { language: 'Spanish', areas: es, texts: allWords(es) },
];

/** Tools for the people who run a market. In the demo they stay English. */
const IN_ENGLISH = ['analytics', 'operations', 'platform', 'studio'];

const used = new Map([
  // The generator knows its texts better, such as the ones in a constant.
  ...listedTexts('tools/generate/texts', [...IN_ENGLISH, 'sources']),
  ...usedTexts([
    // Not `start/`: choosing a market is English, before any market is open.
    'apps/marketplace/src/app/{market,no-access,not-found,sign-in}/**/*.{ts,html}',
    // Neither `libs/server` nor `libs/<area>/server`: what they refuse is for the page to say.
    `libs/!(${[...IN_ENGLISH, 'sources', 'server'].join('|')})/!(server)/**/src/lib/**/*.{ts,html}`,
  ]),
]);

describe.each(languages)("the app's words in $language", ({ areas, texts }) => {
  it('are there for the same texts as in the other languages', () => {
    expect(Object.keys(texts).sort()).toEqual(
      Object.keys(languages[0].texts).sort(),
    );
  });

  it('are the same in every area that says them', () => {
    // Only one of them would be used. What several areas say is in `shared`.
    const different = Object.values(areas).flatMap((words) =>
      Object.entries(words).filter(
        ([english, translated]) => texts[english] !== translated,
      ),
    );

    expect(different).toEqual([]);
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
