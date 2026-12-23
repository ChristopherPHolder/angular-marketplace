import { Seller } from '@marketplace/entities/seller/model';
import { hasBusinessDetails, isComplete, setupSteps } from './setup-steps';

const shop: Seller = {
  id: 'demo:1',
  status: 'active',
  name: 'Harbour Supply',
  userId: 'demo:2',
  userName: 'Milo Brandt',
  kind: 'professional',
  logo: { src: '/logo.svg', alt: '', width: 10, height: 10 },
  about: 'Bikes since 1987',
  specialties: [],
  legalName: 'Harbour Supply Ltd',
  registrationNumber: 'HR 1234',
  contactEmail: 'hello@harbour.invalid',
  contactPhone: '+43 1 234567',
  city: 'Port Alder',
  rating: 4.5,
  reviews: 12,
  sales: 40,
  answersWithin: 4,
  verified: true,
  joinedAt: '2025-01-05T08:00:00.000Z',
};

describe(setupSteps, () => {
  it('asks a business who it is, and nobody else', () => {
    const names = (kind: 'private' | 'professional') =>
      setupSteps({ ...shop, kind }, 0).map(({ name }) => name);

    expect(names('professional')).toEqual(['profile', 'business', 'listing']);
    expect(names('private')).toEqual(['profile', 'listing']);
  });

  it('knows what is done', () => {
    const open = (seller: typeof shop, listings: number) =>
      setupSteps(seller, listings)
        .filter(({ isDone }) => !isDone)
        .map(({ name }) => name);

    expect(open(shop, 1)).toEqual([]);
    expect(open({ ...shop, about: undefined }, 0)).toEqual([
      'profile',
      'listing',
    ]);
    expect(hasBusinessDetails({ ...shop, registrationNumber: '' })).toBe(true);
    expect(hasBusinessDetails({ ...shop, contactEmail: '' })).toBe(false);
  });
});

describe(isComplete, () => {
  it('needs a name and a place', () => {
    const application = { name: 'Pier 9', kind: 'private', city: ' ' } as const;

    expect(isComplete(application)).toBe(false);
    expect(isComplete({ ...application, city: 'Port Alder' })).toBe(true);
  });
});
