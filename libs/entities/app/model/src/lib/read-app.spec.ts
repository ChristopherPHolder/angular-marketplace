import { readApp } from './read-app';
import { appWords, selectApps } from './select-apps';
import type { App } from './app';

const app: App = {
  id: 'demo:1',
  status: 'draft',
  name: 'Parcel Pilot',
  summary: 'Labels for every carrier in one go',
  description: 'It prints a label as soon as an order is paid.',
  logo: { src: '/a.svg', alt: '', width: 4, height: 3 },
  pictures: [],
  category: 'shipping',
  developerId: 'demo:1',
  developerName: 'Somebody',
  permissions: ['listings.read'],
  pricing: 'free',
  supportEmail: 'help@parcel-pilot.invalid',
  places: ['An order'],
  version: 1,
  versions: [
    {
      number: 1,
      note: 'The first one',
      permissions: ['listings.read'],
      publishedAt: '2026-03-09T12:00:00Z',
    },
  ],
  installs: 0,
  rating: 3,
  reviews: 0,
  updatedAt: '2026-03-09T12:00:00Z',
};

describe(readApp, () => {
  it('reads what we send, and nothing else', () => {
    expect(readApp({ ...app, surprise: true })).toEqual(app);
  });

  it('refuses it without name', () => {
    expect(readApp({ ...app, name: undefined })).toBeUndefined();
    expect(readApp({ ...app, status: 'made-up' })).toBeUndefined();
    expect(readApp('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readApp({ ...app, price: Symbol() })).toEqual(app);
  });
});

describe(selectApps, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...app, id: `demo:${id}` }));
    const all = [app, ...others];

    expect(appWords(app)).toContain('Parcel Pilot');
    expect(
      selectApps(all, { text: 'parcel', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectApps(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectApps(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
