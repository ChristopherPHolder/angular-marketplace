// @vitest-environment node
import { markets } from '@marketplace/server/markets';
import { listedTexts, usedTexts } from './used-texts';
import { allWords, de, es } from '@marketplace/server/texts';

const languages = [
  { language: 'German', texts: allWords(de) },
  { language: 'Spanish', texts: allWords(es) },
];

/** Tools for the people who run a market. In the demo they stay English. */
const IN_ENGLISH = ['analytics', 'operations', 'platform', 'studio'];

const used = new Map([
  // The generator knows its texts better, such as the ones in a constant.
  ...listedTexts('tools/generate/texts', [...IN_ENGLISH, 'sources']),
  ...usedTexts([
    // Not `start`: choosing a market is English, before any market is open. Not what staff see.
    'libs/shell/{account-menu,backend,market,no-access,not-found}/src/lib/**/*.{ts,html}',
    // Neither `libs/server` nor `libs/<area>/server`: what they refuse is for the page to say.
    // A registration has words for the studio.
    `libs/!(${[...IN_ENGLISH, 'sources', 'server', 'shell'].join('|')})/!(server|registration)/**/src/lib/**/*.{ts,html}`,
  ]),
]);

describe.each(languages)("the app's words in $language", ({ texts }) => {
  it('cover everything buyers and sellers can read', () => {
    const missing = [...used].filter(([english]) => !(english in texts));

    expect(Object.fromEntries(missing)).toEqual({});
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
