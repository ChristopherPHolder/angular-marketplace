import { Bid } from '@marketplace/entities/bid/model';
import { bidMother } from '@marketplace/entities/bid/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { myLots } from './my-lots';

describe(myLots, () => {
  const bid = (
    lot: string,
    status: Bid['status'],
    amount: number,
    endsAt = '2026-03-09T12:00:00Z',
  ) =>
    bidMother.build({
      id: `demo:${lot}-${amount}`,
      listingId: `demo:${lot}`,
      status,
      amount: { amount, currency: 'EUR' },
      endsAt,
    });
  const ids = (lots: readonly { readonly bid: Bid }[]) =>
    lots.map((lot) => lot.bid.id);

  it('has each lot once, with the highest bid', () => {
    const { running } = myLots(
      [bid('clock', 'outbid', 40), bid('clock', 'leading', 60)],
      [
        listingMother.build({
          id: 'demo:clock',
          price: { amount: 60, currency: 'EUR' },
        }),
      ],
    );

    expect(ids(running)).toEqual(['demo:clock-60']);
    expect(running[0].current.amount).toBe(60);
  });

  it('puts first what ends first, and among the old what ended last', () => {
    const { running, over, toPay } = myLots(
      [
        bid('a', 'outbid', 10, '2026-03-12T12:00:00Z'),
        bid('b', 'leading', 10, '2026-03-11T12:00:00Z'),
        bid('c', 'lost', 10, '2026-03-01T12:00:00Z'),
        bid('d', 'paid', 10, '2026-03-02T12:00:00Z'),
        bid('e', 'won', 10),
        bid('f', 'withdrawn', 10),
      ],
      [],
    );

    expect(ids(toPay)).toEqual(['demo:e-10']);
    expect(ids(running)).toEqual(['demo:b-10', 'demo:a-10']);
    expect(ids(over)).toEqual(['demo:d-10', 'demo:c-10']);
  });

  it('goes by the auction that runs now, when there was one before', () => {
    const { running, over } = myLots(
      [bid('clock', 'lost', 90), bid('clock', 'outbid', 20)],
      [],
    );

    expect(ids(running)).toEqual(['demo:clock-20']);
    expect(over).toEqual([]);
  });
});
