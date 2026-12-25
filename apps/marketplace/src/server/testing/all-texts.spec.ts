// @vitest-environment node
/// <reference types="vite/client" />
import { Kind, ordersOf } from '@marketplace/core/kinds/util';
import { markets } from '@marketplace/server/markets';
import { usedTexts } from './used-texts';
import { allWords, de, es } from '@marketplace/server/texts';

const languages = [
  { language: 'German', texts: allWords(de) },
  { language: 'Spanish', texts: allWords(es) },
];

/** Tools for the people who run a market. In the demo they stay English. */
const IN_ENGLISH = ['analytics', 'operations', 'platform', 'studio'];

const used = usedTexts([
  // Not `start`: choosing a market is English, before any market is open. Not what staff see.
  'libs/shell/{account-menu,backend,market,no-access,not-found}/src/lib/**/*.{ts,html}',
  // Neither `libs/server` nor `libs/<area>/server`: what they refuse is for the page to say.
  // A registration has words for the studio, apart from what its widgets say.
  `libs/!(${[...IN_ENGLISH, 'sources', 'server', 'shell'].join('|')})/!(server|registration)/**/src/lib/**/*.{ts,html}`,
  `libs/!(${IN_ENGLISH.join('|')})/registration/src/lib/presets.ts`,
]);

/** The code puts these together, so nobody finds them by reading it. */
const kinds = Object.values(
  import.meta.glob<Record<string, Kind>>(
    '../../../../../libs/entities/*/model/src/lib/*-kind.ts',
    { eager: true },
  ),
).flatMap((file) => Object.values(file));
const composed = [
  ...kinds.flatMap((kind) => ordersOf(kind).map(({ label }) => label)),
  ...['hour', 'day', 'night', 'week', 'month', 'year'].map(
    (one) => `per ${one}`,
  ),
];

describe.each(languages)("the app's words in $language", ({ texts }) => {
  it('cover everything buyers and sellers can read', () => {
    const missing = [...used].filter(([english]) => !(english in texts));

    expect(Object.fromEntries(missing)).toEqual({});
  });

  it('cover what the code puts together', () => {
    expect(composed.filter((english) => !(english in texts))).toEqual([]);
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
