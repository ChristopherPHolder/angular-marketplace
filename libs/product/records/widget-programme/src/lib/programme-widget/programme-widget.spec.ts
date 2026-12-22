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

  it('opens the first part of a course', async () => {
    const { host } = mountOnListing(ProgrammeWidget, {
      says: {
        lessons: [
          'Basics | Holding the needle | 20 | Video',
          'Basics | First row | 55 | Video',
          'A scarf | Casting on | 30 | Text',
          'A scarf | Finishing | 45 | Video',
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
    expect(parts.map(({ open }) => open)).toEqual([true, false]);
    expect(wordsOfAll([...host.querySelectorAll('summary')])).toEqual([
      'Basics 2 items · 1 h 15 min',
      'A scarf 2 items · 1 h 15 min',
    ]);
  });

  it('gives its place back without an item', async () => {
    const { host } = mountOnListing(ProgrammeWidget, {});

    await expect.poll(() => host.hidden).toBe(true);
  });
});
