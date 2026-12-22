import { readSeason } from './read-season';
import { seasonWords, selectSeasons } from './select-seasons';
import type { Season } from './season';

const season: Season = {
  id: 'demo:1',
  status: 'draft',
  name: 'Friday concerts',
  venueId: 'demo:1',
  venueName: 'Somebody',
  eventIds: ['demo:1'],
  discount: 10,
  sold: 4,
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
};

describe(readSeason, () => {
  it('reads what we send, and nothing else', () => {
    expect(readSeason({ ...season, surprise: true })).toEqual(season);
  });

  it('refuses it without name', () => {
    expect(readSeason({ ...season, name: undefined })).toBeUndefined();
    expect(readSeason({ ...season, status: 'made-up' })).toBeUndefined();
    expect(readSeason('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readSeason({ ...season, description: Symbol() })).toEqual(season);
  });
});

describe(selectSeasons, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...season, id: `demo:${id}` }));
    const all = [season, ...others];

    expect(seasonWords(season)).toContain('Friday concerts');
    expect(
      selectSeasons(all, { text: 'friday', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectSeasons(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectSeasons(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
