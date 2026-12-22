import type { Claim } from './claim';
import {
  canClaimBecome,
  isClaimOpen,
  isClaimUrgent,
  nextClaimStatuses,
  whoseTurn,
} from './claim-rules';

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
const create = (changes: Partial<Claim> = {}): Claim => ({
  ...claim,
  ...changes,
});

describe('the rules of a claim', () => {
  it('goes from open only where it may', () => {
    const one = create({ status: 'open' });

    expect(nextClaimStatuses(one)).toEqual([
      'waiting-for-seller',
      'waiting-for-buyer',
      'decided',
      'withdrawn',
    ]);
    expect(canClaimBecome(one, 'waiting-for-seller')).toBe(true);
    expect(canClaimBecome(one, 'escalated')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isClaimOpen(create({ status: 'open' }))).toBe(true);
    expect(isClaimOpen(create({ status: 'decided' }))).toBe(false);
  });

  it('knows whose turn it is', () => {
    expect(whoseTurn({ status: 'open' })).toBe('seller');
    expect(whoseTurn({ status: 'escalated' })).toBe('us');
    expect(whoseTurn({ status: 'decided' })).toBe('nobody');
  });

  it('gets urgent on the last day', () => {
    const claim = create({ answerBy: '2026-03-09T12:00:00Z' });

    expect(isClaimUrgent(claim, new Date('2026-03-08T18:00:00Z'))).toBe(true);
    expect(isClaimUrgent(claim, new Date('2026-03-06T18:00:00Z'))).toBe(false);
  });
});
