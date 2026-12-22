import { readClient } from './read-client';
import { clientWords, selectClients } from './select-clients';
import type { Client } from './client';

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

describe(readClient, () => {
  it('reads what we send, and nothing else', () => {
    expect(readClient({ ...client, surprise: true })).toEqual(client);
  });

  it('refuses it without name', () => {
    expect(readClient({ ...client, name: undefined })).toBeUndefined();
    expect(readClient({ ...client, status: 'made-up' })).toBeUndefined();
    expect(readClient('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readClient({ ...client, logo: Symbol() })).toEqual(client);
  });
});

describe(selectClients, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...client, id: `demo:${id}` }));
    const all = [client, ...others];

    expect(clientWords(client)).toContain('Alder Group');
    expect(
      selectClients(all, { text: 'alder', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectClients(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectClients(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
