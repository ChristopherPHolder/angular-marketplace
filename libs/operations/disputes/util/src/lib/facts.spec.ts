import type { Claim } from '@marketplace/entities/claim/model';
import type { Shipment } from '@marketplace/entities/shipment/model';
import { DISPUTE_RULES_DEFAULTS } from './dispute-rules';
import { Fact, factsOf } from './facts';

const NOW = Date.parse('2026-03-20T12:00:00Z');
const day = (date: number) =>
  `2026-03-${String(date).padStart(2, '0')}T12:00:00Z`;

const claim = (changes: Partial<Claim> = {}): Claim => ({
  id: 'demo:1',
  status: 'escalated',
  subject: 'It never came',
  description: 'I am still waiting.',
  reason: 'not-arrived',
  wish: 'refund',
  orderId: 'demo:1',
  orderName: 'HH-1',
  openedById: 'demo:1',
  openedByName: 'Ada',
  amount: { amount: 80, currency: 'EUR' },
  evidence: [],
  openedAt: day(15),
  answerBy: day(25),
  ...changes,
});

const parcel = (changes: Partial<Shipment> = {}): Shipment => ({
  id: 'demo:1',
  status: 'sent',
  trackingNumber: 'HH1',
  orderId: 'demo:1',
  orderName: 'HH-1',
  carrier: 'Pellworth Post',
  direction: 'outbound',
  fromAddressId: 'demo:1',
  fromAddressName: 'Somewhere',
  toAddressId: 'demo:2',
  toAddressName: 'Somewhere else',
  weight: 1,
  parcels: 1,
  events: [],
  sentAt: day(5),
  expectedAt: day(19),
  ...changes,
});

describe(factsOf, () => {
  it.each<[string, readonly Shipment[], Fact['speaksFor'], string]>([
    ['never sent', [], 'buyer', 'never sent'],
    ['on its way', [parcel()], 'nobody', 'still on its way'],
    ['long late', [parcel({ expectedAt: day(8) })], 'buyer', 'counts as lost'],
    [
      'delivered',
      [
        parcel({
          status: 'delivered',
          events: [{ at: day(9), place: 'Eastmere', text: 'Delivered' }],
        }),
      ],
      'seller',
      'delivered',
    ],
    [
      'only a parcel that goes back',
      [parcel({ direction: 'return', status: 'delivered' })],
      'buyer',
      'never sent',
    ],
  ])('asks the parcel: %s', (_, shipments, speaksFor, words) => {
    const [fact] = factsFor(claim(), shipments);

    expect(fact.speaksFor).toBe(speaksFor);
    expect(fact.label).toContain(words);
  });

  it('wants to see what is broken', () => {
    const picture = { src: 'crack.jpg', alt: '', width: 1, height: 1 };

    expect(speakingFor(claim({ reason: 'damaged' }))).toEqual(['seller']);
    expect(
      speakingFor(claim({ reason: 'damaged', evidence: [picture] })),
    ).toEqual(['buyer']);
  });

  it('counts how long somebody waited with changing their mind', () => {
    const arrived = [
      parcel({
        status: 'delivered',
        events: [{ at: day(1), place: 'Eastmere', text: 'Delivered' }],
      }),
    ];
    const changedMind = (openedAt: string) =>
      factsFor(claim({ reason: 'changed-mind', openedAt }), arrived)[0];

    expect(changedMind(day(10)).speaksFor).toBe('buyer');
    expect(changedMind(day(18))).toMatchObject({
      speaksFor: 'seller',
      values: { days: 17 },
    });
  });

  it('holds silence against whoever should have answered', () => {
    const late = { answerBy: day(18), reason: 'unknown-payment' } as const;

    expect(
      speakingFor(claim({ ...late, status: 'waiting-for-seller' })),
    ).toEqual(['buyer']);
    expect(
      speakingFor(claim({ ...late, status: 'waiting-for-buyer' })),
    ).toEqual(['seller']);
    expect(speakingFor(claim({ ...late, status: 'escalated' }))).toEqual([]);
  });

  it('does not argue about small amounts, unless a market wants to', () => {
    const small = claim({
      amount: { amount: 9, currency: 'EUR' },
      reason: 'unknown-payment',
    });

    expect(speakingFor(small)).toEqual(['buyer']);
    expect(
      factsOf({
        claim: small,
        shipments: [],
        claims: [],
        rules: { ...DISPUTE_RULES_DEFAULTS, smallAmount: 0 },
        now: NOW,
      }),
    ).toEqual([]);
  });

  it('notices people who claim all the time', () => {
    const facts = factsOf({
      claim: claim({ reason: 'unknown-payment' }),
      shipments: [],
      claims: [1, 2, 3, 4].map((date) => claim({ openedAt: day(date) })),
      rules: DISPUTE_RULES_DEFAULTS,
      now: NOW,
    });

    expect(facts).toMatchObject([{ id: 'many', values: { count: 4 } }]);
  });

  const factsFor = (one: Claim, shipments: readonly Shipment[] = []) =>
    factsOf({
      claim: one,
      shipments,
      claims: [one],
      rules: DISPUTE_RULES_DEFAULTS,
      now: NOW,
    });
  const speakingFor = (one: Claim) =>
    factsFor(one).map(({ speaksFor }) => speaksFor);
});
