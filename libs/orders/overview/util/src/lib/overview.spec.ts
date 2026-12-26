import { bidMother } from '@marketplace/entities/bid/testing';
import { Claim } from '@marketplace/entities/claim/model';
import { Order } from '@marketplace/entities/order/model';
import { Shipment } from '@marketplace/entities/shipment/model';
import { arrivingByDay } from './arriving';
import { waitingForYou } from './waiting';

const PRICE = { amount: 100, currency: 'EUR' };

/** Only what matters here; the rest is any order. */
const orderWith = (changes: Partial<Order>): Order => ({
  id: 'demo:1',
  status: 'delivered',
  number: '1024',
  buyerId: 'demo:1',
  buyerName: 'Ada Buyer',
  sellerId: 'demo:2',
  sellerName: 'Milo Hart',
  lines: [
    {
      listingId: 'demo:3',
      listingName: 'Oak table',
      quantity: 1,
      price: PRICE,
    },
  ],
  subtotal: PRICE,
  delivery: PRICE,
  tax: PRICE,
  total: PRICE,
  addressId: 'demo:1',
  addressName: 'Home',
  deliveryMode: 'parcel',
  placedAt: '2026-12-01T09:00:00Z',
  ...changes,
});

const claimWith = (changes: Partial<Claim>): Claim =>
  ({
    subject: 'Broken chair',
    answerBy: '2026-12-24T09:00:00Z',
    ...changes,
  }) as Claim;

const shipmentWith = (changes: Partial<Shipment>): Shipment =>
  ({ carrier: 'Swift', orderName: 'Oak table', ...changes }) as Shipment;

const now = new Date('2026-12-22T10:00:00Z');

describe(waitingForYou, () => {
  it('has what is most pressing on top, and leaves out what others do', () => {
    const tasks = waitingForYou(
      {
        orders: [
          orderWith({ id: 'ready', status: 'ready' }),
          orderWith({ id: 'new', status: 'placed' }),
          orderWith({ id: 'packed', status: 'preparing' }),
          orderWith({
            id: 'late',
            status: 'shipped',
            expectedAt: '2026-12-19T10:00:00Z',
          }),
          orderWith({
            id: 'fine',
            status: 'shipped',
            expectedAt: '2026-12-24T10:00:00Z',
          }),
        ],
        claims: [
          claimWith({ id: 'mine', status: 'waiting-for-buyer' }),
          claimWith({ id: 'theirs', status: 'waiting-for-seller' }),
        ],
        bids: [
          bidMother.build({ id: 'clock', status: 'won' }),
          bidMother.build({ id: 'vase', status: 'lost' }),
        ],
      },
      now,
    );

    expect(tasks.map(({ id, kind }) => [id, kind])).toEqual([
      ['claim-mine', 'answer-claim'],
      ['bid-clock', 'pay-lot'],
      ['order-late', 'report-late'],
      ['order-new', 'pay'],
      ['order-ready', 'pick-up'],
    ]);
  });

  it('says what a claim is about, and has the oldest on top', () => {
    const claim = (id: string, answerBy: string) =>
      claimWith({
        id,
        status: 'waiting-for-buyer',
        orderId: 'demo:1',
        answerBy: `${answerBy}T09:00:00Z`,
      });

    const tasks = waitingForYou(
      {
        orders: [orderWith({ status: 'preparing' })],
        claims: [claim('later', '2026-12-28'), claim('sooner', '2026-12-23')],
      },
      now,
    );

    expect(tasks).toMatchObject([
      { id: 'claim-sooner', about: 'Oak table', detail: 'Broken chair' },
      { id: 'claim-later' },
    ]);
  });

  it('reminds of the last days to send something back', () => {
    const bought = (day: string) =>
      orderWith({
        status: 'delivered',
        deliveryMode: 'parcel',
        expectedAt: `${day}T10:00:00Z`,
      });

    expect(
      waitingForYou({ orders: [bought('2026-11-25')], claims: [] }, now),
    ).toMatchObject([
      { kind: 'last-days-to-return', until: '2026-12-25T10:00:00.000Z' },
    ]);
    expect(
      waitingForYou({ orders: [bought('2026-12-10')], claims: [] }, now),
    ).toEqual([]);
    expect(
      waitingForYou({ orders: [bought('2026-10-10')], claims: [] }, now),
    ).toEqual([]);
  });
});

describe(arrivingByDay, () => {
  it('puts the next day first, and what is late to today', () => {
    const parcel = (id: string, expectedAt?: string) =>
      shipmentWith({
        id,
        status: 'sent',
        direction: 'outbound',
        expectedAt,
      });

    const days = arrivingByDay(
      [
        parcel('later', '2026-12-24T09:00:00Z'),
        parcel('unknown'),
        parcel('late', '2026-12-20T09:00:00Z'),
        { ...parcel('back', '2026-12-22T09:00:00Z'), direction: 'return' },
        { ...parcel('there', '2026-12-22T09:00:00Z'), status: 'delivered' },
      ],
      now,
    );

    expect(
      days.map(({ day, parcels }) => [day, parcels.map(({ id }) => id)]),
    ).toEqual([
      ['2026-12-22', ['late']],
      ['2026-12-24', ['later']],
      [undefined, ['unknown']],
    ]);
  });
});
