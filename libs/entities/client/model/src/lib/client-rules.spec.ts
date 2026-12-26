import type { Client } from './client';
import { daysUntilRenewal, needsLargerPackage } from './client-rules';

const client: Client = {
  id: 'demo:1',
  status: 'trial',
  name: 'Alder Group',
  contactName: 'Ada Field',
  contactEmail: 'ada@mail.invalid',
  country: 'AT',
  package: 'starter',
  monthlyFee: { amount: 200, currency: 'EUR' },
  markets: 1,
  usage: 5,
  signedAt: '2026-03-09T12:00:00Z',
  renewsAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Client> = {}): Client => ({
  ...client,
  ...changes,
});

describe('the rules of a client', () => {
  it('counts the days until it renews', () => {
    const client = create({ renewsAt: '2026-03-12T12:00:00Z' });

    expect(daysUntilRenewal(client, new Date('2026-03-09T12:00:00Z'))).toBe(3);
  });

  it('suggests a larger package while there is one', () => {
    expect(needsLargerPackage(create({ usage: 95, package: 'growth' }))).toBe(
      true,
    );
    expect(
      needsLargerPackage(create({ usage: 95, package: 'enterprise' })),
    ).toBe(false);
  });
});
