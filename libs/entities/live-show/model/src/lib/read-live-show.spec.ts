import { readLiveShow } from './read-live-show';
import { liveShowWords, selectLiveShows } from './select-live-shows';
import type { LiveShow } from './live-show';

const liveShow: LiveShow = {
  id: 'demo:1',
  status: 'scheduled',
  title: 'Lamps from the attic',
  userId: 'demo:1',
  userName: 'Somebody',
  startsAt: '2026-03-09T12:00:00Z',
  minutes: 15,
  listingIds: ['demo:1'],
  chat: false,
  viewers: 0,
};

describe(readLiveShow, () => {
  it('reads what we send, and nothing else', () => {
    expect(readLiveShow({ ...liveShow, surprise: true })).toEqual(liveShow);
  });

  it('refuses it without title', () => {
    expect(readLiveShow({ ...liveShow, title: undefined })).toBeUndefined();
    expect(readLiveShow({ ...liveShow, status: 'made-up' })).toBeUndefined();
    expect(readLiveShow('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readLiveShow({ ...liveShow, description: Symbol() })).toEqual(
      liveShow,
    );
  });
});

describe(selectLiveShows, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...liveShow, id: `demo:${id}` }));
    const all = [liveShow, ...others];

    expect(liveShowWords(liveShow)).toContain('Lamps from the attic');
    expect(
      selectLiveShows(all, { text: 'lamps', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectLiveShows(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectLiveShows(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
