import { readContract } from './read-contract';
import { contractWords, selectContracts } from './select-contracts';
import type { Contract } from './contract';

const contract: Contract = {
  id: 'demo:1',
  status: 'draft',
  title: 'Delivery agreement',
  number: 'C-2001',
  kind: 'supply',
  companyId: 'demo:1',
  companyName: 'Somebody',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  value: { amount: 1000, currency: 'EUR' },
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
  noticeDays: 14,
  renews: false,
};

describe(readContract, () => {
  it('reads what we send, and nothing else', () => {
    expect(readContract({ ...contract, surprise: true })).toEqual(contract);
  });

  it('refuses it without title', () => {
    expect(readContract({ ...contract, title: undefined })).toBeUndefined();
    expect(readContract({ ...contract, status: 'made-up' })).toBeUndefined();
    expect(readContract('a text')).toBeUndefined();
  });
});

describe(selectContracts, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...contract, id: `demo:${id}` }));
    const all = [contract, ...others];

    expect(contractWords(contract)).toContain('Delivery agreement');
    expect(
      selectContracts(all, { text: 'delivery', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectContracts(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectContracts(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
