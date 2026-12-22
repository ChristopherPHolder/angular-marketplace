import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { linesIn } from '@marketplace/product/basics/util';
import { minutesIn, programmeParts } from './programme-parts';

const FIELD: AttributeDefinition = {
  name: 'programme',
  label: 'Programme',
  type: 'table',
  settings: {
    columns: [
      { label: 'Part' },
      { label: 'Piece' },
      { label: 'Minutes', type: 'number' },
      { label: 'By' },
    ],
  },
};
const read = (lines: readonly string[], start?: number) =>
  programmeParts(
    linesIn(lines, FIELD),
    { part: 'part', what: '', minutes: '' },
    start,
  );

describe(programmeParts, () => {
  it('works out when everything starts', () => {
    const parts = read(
      ['One | Overture | 10 | Anon', 'One | Song | 5', 'Break | Break | 20'],
      19 * 60,
    );

    expect(parts).toMatchObject([
      {
        name: 'One',
        minutes: 15,
        items: [
          { what: 'Overture', startsAt: 1140, notes: [{ cell: 'Anon' }] },
          { what: 'Song', startsAt: 1150, notes: [] },
        ],
      },
      { name: 'Break', minutes: 20, items: [{ startsAt: 1155 }] },
    ]);
  });

  it('stops guessing after something without a length', () => {
    const [part] = read(['A | Talk | ', 'A | Drinks | 30'], 600);

    expect(part.items.map(({ startsAt }) => startsAt)).toEqual([
      600,
      undefined,
    ]);
  });
});

describe(minutesIn, () => {
  it.each([
    ['19:30', 1170],
    ['2026-05-02T08:05:00', 485],
    ['In the evening', undefined],
    [undefined, undefined],
  ])('reads %j', (moment, minutes) => {
    expect(minutesIn(moment)).toBe(minutes);
  });
});
