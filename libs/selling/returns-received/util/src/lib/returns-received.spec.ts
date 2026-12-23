import type { Claim } from '@marketplace/entities/claim/model';
import type { Order } from '@marketplace/entities/order/model';
import type { Shipment } from '@marketplace/entities/shipment/model';
import { claimFacts } from './claim-facts';
import { claimStatusesOf } from './claim-stages';
import {
  answerChoices,
  answerProblem,
  partOf,
  wordsFor,
} from './return-answers';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

const claim: Claim = {
  id: 'demo:1',
  status: 'open',
  subject: 'Broken lamp',
  description: 'The shade is broken.',
  reason: 'damaged',
  wish: 'replacement',
  orderId: 'demo:1',
  orderName: 'A-1',
  openedById: 'demo:1',
  openedByName: 'Ada Field',
  amount: euros(80),
  evidence: [],
  openedAt: '2026-05-10T10:00:00Z',
  answerBy: '2026-05-13T10:00:00Z',
};
const parcel = (at: string, status: Shipment['status'] = 'delivered') =>
  ({
    direction: 'outbound',
    status,
    events: [{ at, place: 'Harlow', text: 'Delivered' }],
  }) as unknown as Shipment;

describe(claimFacts, () => {
  it('counts the days since it arrived', () => {
    const facts = claimFacts(claim, {
      shipments: [parcel('2026-05-06T10:00:00Z')],
    });

    expect(facts).toMatchObject([
      { values: { days: 4 }, speaksFor: 'buyer' },
      { text: 'There is no photo. You can ask for one.' },
    ]);
  });

  it('knows when it is too late', () => {
    const [first] = claimFacts(claim, {
      shipments: [parcel('2026-03-01T10:00:00Z')],
    });

    expect(first).toMatchObject({ speaksFor: 'seller' });
  });

  it.each([
    [parcel('2026-05-06T10:00:00Z'), 'seller'],
    [parcel('2026-05-06T10:00:00Z', 'lost'), 'buyer'],
    [parcel('2026-05-06T10:00:00Z', 'sent'), 'buyer'],
  ])('asks the carrier about what never arrived', (shipment, speaksFor) => {
    const missing: Claim = { ...claim, reason: 'not-arrived' };

    expect(claimFacts(missing, { shipments: [shipment] })).toMatchObject([
      { speaksFor },
    ]);
  });

  it('remembers who picked it up', () => {
    const order = { deliveryMode: 'pickup' } as Order;

    expect(claimFacts(claim, { order }).at(-1)?.speaksFor).toBe('seller');
  });
});

describe('answers', () => {
  it('starts with what the buyer wishes', () => {
    expect(answerChoices(claim)[0]).toMatchObject({
      kind: 'replacement',
      isWish: true,
    });
  });

  it.each([
    [{ kind: 'partial-refund', words: 'Sorry' }, 'Say how much they get back'],
    [
      { kind: 'partial-refund', words: 'Sorry', amount: 80 },
      'That is everything. Give all of the money back instead.',
    ],
    [
      { kind: 'decline', words: wordsFor('decline') },
      'Finish the sentence with your reason',
    ],
    [{ kind: 'refund', words: ' ' }, 'Write them a few words'],
    [{ kind: 'refund', words: wordsFor('refund') }, undefined],
  ] as const)('%o: %s', (answer, problem) => {
    expect(answerProblem(answer, claim)).toBe(problem);
  });

  it('works out a part', () => {
    expect(partOf(claim, 25)).toBe(20);
  });
});

describe(claimStatusesOf, () => {
  it('knows whose turn it is', () => {
    expect(claimStatusesOf('answer')).toBe('open,waiting-for-seller');
    expect(claimStatusesOf('nonsense')).toBeUndefined();
  });
});
