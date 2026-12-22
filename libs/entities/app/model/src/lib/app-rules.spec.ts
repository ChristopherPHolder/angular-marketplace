import type { App } from './app';
import {
  appProblem,
  canAppBecome,
  isAppOpen,
  nextAppStatuses,
  permissionsAdded,
} from './app-rules';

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
const create = (changes: Partial<App> = {}): App => ({ ...app, ...changes });

describe('the rules of an app', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextAppStatuses(one)).toEqual(['review']);
    expect(canAppBecome(one, 'review')).toBe(true);
    expect(canAppBecome(one, 'live')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isAppOpen(create({ status: 'draft' }))).toBe(true);
    expect(isAppOpen(create({ status: 'live' }))).toBe(false);
  });

  it('finds what nobody agreed to', () => {
    expect(
      permissionsAdded(['orders.read', 'orders.write'], ['orders.read']),
    ).toEqual(['orders.write']);
    expect(
      permissionsAdded(['orders.read'], ['orders.read', 'listings.read']),
    ).toEqual([]);
  });

  it('can be sent to the store once everything is said', () => {
    const ready = create({
      status: 'review',
      pricing: 'free',
      permissions: ['orders.read'],
      privacyAddress: 'https://app.invalid/privacy',
    });

    expect(appProblem(ready)).toBeUndefined();
    expect(appProblem({ ...ready, privacyAddress: undefined })).toBe(
      'An app that reads data needs a privacy notice',
    );
    expect(appProblem({ ...ready, pricing: 'monthly' })).toBe(
      'Say what it costs',
    );
    expect(
      appProblem({ ...ready, status: 'draft', privacyAddress: undefined }),
    ).toBeUndefined();
    expect(appProblem({ ...ready, website: 'http://app.invalid' })).toBe(
      'The website has to start with https://',
    );
  });
});
