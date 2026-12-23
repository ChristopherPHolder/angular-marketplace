import { screen } from '@testing-library/dom';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { ProgrammeWidget } from './programme-widget';

const TABLE = (...columns: readonly object[]) => ({
  type: 'table',
  settings: { columns },
});

const MORE_ROWS = Array.from(
  { length: 9 },
  (_, row) => `A scarf | Row ${row + 2} | 5 | Text`,
);

describe(ProgrammeWidget, () => {
  it('says when each piece of a concert starts', async () => {
    const { read } = mountOnListing(ProgrammeWidget, {
      says: {
        programme: ['Overture | 12', 'Suite in G | 31'],
        begins: '2026-05-02T19:30:00',
      },
      fields: {
        programme: TABLE(
          { label: 'Piece' },
          { label: 'Minutes', type: 'number' },
        ),
      },
      options: { startsAt: 'begins' },
      market: { language: 'de' },
    });

    expect(wordsOfAll(await screen.findAllByRole('listitem'))).toEqual([
      '19:30 Overture 12 min',
      '19:42 Suite in G 31 min',
    ]);
    expect(read()).toContain('2 items · 43 min');
  });

  it.each([
    ['all parts of a short course', [], [true, true]],
    ['only the first part of a long one', MORE_ROWS, [true, false]],
  ])('opens %s', async (_, more, open) => {
    const { host } = mountOnListing(ProgrammeWidget, {
      says: {
        lessons: [
          'Basics | Holding the needle | 20 | Video',
          'Basics | First row | 55 | Video',
          'A scarf | Casting on | 30 | Text',
          'A scarf | Finishing | 45 | Video',
          ...more,
        ],
      },
      fields: {
        lessons: TABLE(
          { label: 'Part' },
          { label: 'Lesson' },
          { label: 'Minutes', type: 'number' },
          { label: 'Kind' },
        ),
      },
      options: { field: 'lessons', part: 'part' },
    });

    await screen.findByText('Basics');
    const parts = [...host.querySelectorAll('details')];
    expect(parts.map(({ open }) => open)).toEqual(open);
    expect(wordsOfAll([...host.querySelectorAll('summary')])[0]).toBe(
      'Basics 2 items · 1 h 15 min',
    );
  });

  it('gives its place back without an item', async () => {
    const { host } = mountOnListing(ProgrammeWidget, {});

    await expect.poll(() => host.hidden).toBe(true);
  });
});
