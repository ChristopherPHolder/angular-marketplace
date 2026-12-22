import { readVenue } from './read-venue';
import { venueWords, selectVenues } from './select-venues';
import type { Venue } from './venue';

const venue: Venue = {
  id: 'demo:1',
  status: 'draft',
  name: 'Tidewater Hall',
  kind: 'theatre',
  city: 'Eastmere',
  plan: {
    width: 12,
    depth: 10,
    parts: [
      {
        id: 'A',
        name: 'Stalls',
        kind: 'rows',
        at: { x: 6, y: 5 },
        rows: [
          { name: '1', seats: 6 },
          { name: '2', seats: 8 },
        ],
      },
      {
        id: 'S',
        name: 'Standing',
        kind: 'standing',
        at: { x: 6, y: 9 },
        outline: [
          { x: -4, y: -1 },
          { x: 4, y: -1 },
          { x: 4, y: 1 },
          { x: -4, y: 1 },
        ],
        capacity: 40,
      },
    ],
    landmarks: [
      {
        id: 'stage',
        kind: 'stage',
        at: { x: 6, y: 2 },
        outline: [
          { x: -3, y: -1 },
          { x: 3, y: -1 },
          { x: 3, y: 1 },
          { x: -3, y: 1 },
        ],
      },
    ],
  },
  rooms: ['Main hall'],
  access: ['Step-free entrance'],
  capacity: 60,
  updatedAt: '2026-03-09T12:00:00Z',
};

describe(readVenue, () => {
  it('reads what we send, and nothing else', () => {
    expect(readVenue({ ...venue, surprise: true })).toEqual(venue);
  });

  it('refuses it without name', () => {
    expect(readVenue({ ...venue, name: undefined })).toBeUndefined();
    expect(readVenue({ ...venue, status: 'made-up' })).toBeUndefined();
    expect(readVenue('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readVenue({ ...venue, picture: Symbol() })).toEqual(venue);
  });
});

describe(selectVenues, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...venue, id: `demo:${id}` }));
    const all = [venue, ...others];

    expect(venueWords(venue)).toContain('Tidewater Hall');
    expect(
      selectVenues(all, { text: 'tidewater', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectVenues(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectVenues(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
