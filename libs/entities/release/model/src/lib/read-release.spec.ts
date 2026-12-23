import { readRelease } from './read-release';
import { releaseWords, selectReleases } from './select-releases';
import type { Release } from './release';

const release: Release = {
  id: 'demo:1',
  status: 'planned',
  name: 'Checkout 4.2',
  kind: 'app',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  plannedAt: '2026-03-09T12:00:00Z',
  changes: 1,
  rolledOut: 0,
};

describe(readRelease, () => {
  it('reads what we send, and nothing else', () => {
    expect(readRelease({ ...release, surprise: true })).toEqual(release);
  });

  it('refuses it without name', () => {
    expect(readRelease({ ...release, name: undefined })).toBeUndefined();
    expect(readRelease({ ...release, status: 'made-up' })).toBeUndefined();
    expect(readRelease('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readRelease({ ...release, notes: Symbol() })).toEqual(release);
  });
});

describe(selectReleases, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...release, id: `demo:${id}` }));
    const all = [release, ...others];

    expect(releaseWords(release)).toContain('Checkout 4.2');
    expect(
      selectReleases(all, { text: 'checkout', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectReleases(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectReleases(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
