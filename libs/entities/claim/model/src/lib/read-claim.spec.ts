import { readClaim } from './read-claim';
import { claimWords, selectClaims } from './select-claims';
import type { Claim } from './claim';

const claim: Claim = {
  id: 'demo:1',
  status: 'open',
  subject: 'It never arrived',
  description: 'The parcel was open and one part was gone.',
  reason: 'not-arrived',
  wish: 'refund',
  orderId: 'demo:1',
  orderName: 'Somebody',
  openedById: 'demo:1',
  openedByName: 'Somebody',
  amount: { amount: 10, currency: 'EUR' },
  evidence: [],
  openedAt: '2026-03-09T12:00:00Z',
  answerBy: '2026-03-09T12:00:00Z',
};

describe(readClaim, () => {
  it('reads what we send, and nothing else', () => {
    expect(readClaim({ ...claim, surprise: true })).toEqual(claim);
  });

  it('refuses it without subject', () => {
    expect(readClaim({ ...claim, subject: undefined })).toBeUndefined();
    expect(readClaim({ ...claim, status: 'made-up' })).toBeUndefined();
    expect(readClaim('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readClaim({ ...claim, decision: Symbol() })).toEqual(claim);
  });
});

describe(selectClaims, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...claim, id: `demo:${id}` }));
    const all = [claim, ...others];

    expect(claimWords(claim)).toContain('It never arrived');
    expect(
      selectClaims(all, { text: 'it', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectClaims(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectClaims(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
