// @vitest-environment node
import { Effect } from 'effect';
import type { Bid } from '@marketplace/entities/bid/model';
import { bidMother } from '@marketplace/entities/bid/testing';
import type { Listing } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { AreaMarkets } from '@marketplace/server/plugins';
import { createPluginServer } from '@marketplace/server/testing';
import { endAuctions } from './auctions';
import { purchaseServer } from './purchase-server';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const [EARLIER, LATER] = [-60_000, 86_400_000].map((after) =>
  new Date(Date.now() + after).toISOString(),
);
const lot = (more: Partial<Listing> = {}) =>
  listingMother.build({
    id: 'demo:lot',
    title: 'Wall clock',
    status: 'live',
    saleMode: 'auction',
    sellerId: 'demo:kicks',
    quantity: 1,
    endsAt: EARLIER,
    ...more,
  });
const bid = (
  id: string,
  who: string,
  amount: number,
  status: Bid['status'] = 'outbid',
) =>
  bidMother.build({
    id,
    status,
    bidderId: `demo:${who}`,
    listingId: 'demo:lot',
    amount: euros(amount),
  });

describe('an auction whose time is up', () => {
  it('goes to the highest bid, and everybody hears about it once', async () => {
    const { end, statuses, told } = await open(
      [lot()],
      [
        bid('demo:1', 'cleo', 60),
        bid('demo:2', 'ada', 70),
        bid('demo:3', 'cleo', 80),
        bid('demo:4', 'ada', 90, 'leading'),
      ],
    );

    await end();
    await end();

    expect(await statuses('bid')).toEqual(['lost', 'lost', 'lost', 'won']);
    expect(await statuses('listing')).toEqual(['reserved']);
    expect(told).toEqual([
      { to: 'demo:ada', topic: 'auction.won' },
      { to: 'demo:cleo', topic: 'auction.lost' },
      { to: 'demo:ben', topic: 'auction.ended' },
    ]);
  });

  it('goes to the one before when the highest was withdrawn', async () => {
    const { end, statuses } = await open(
      [lot()],
      [bid('demo:1', 'cleo', 60), bid('demo:2', 'ada', 70, 'withdrawn')],
    );

    await end();

    expect(await statuses('bid')).toEqual(['won', 'withdrawn']);
  });

  it('expires when nobody wants it, also at a second try', async () => {
    const { end, statuses, told } = await open(
      [lot()],
      [bid('demo:1', 'ada', 60, 'won')],
    );

    await end();

    expect(await statuses('listing')).toEqual(['expired']);
    expect(await statuses('bid')).toEqual(['won']);
    expect(told).toEqual([{ to: 'demo:ben', topic: 'auction.ended' }]);
  });

  it('waits for the end, and leaves everything else alone', async () => {
    const { end, statuses } = await open(
      [
        lot({ endsAt: LATER }),
        lot({ id: 'demo:lamp', saleMode: 'fixed-price' }),
      ],
      [bid('demo:1', 'ada', 60, 'leading')],
    );

    await end();

    expect(await statuses('listing')).toEqual(['live', 'live']);
    expect(await statuses('bid')).toEqual(['leading']);
  });
});

describe('a new bid', () => {
  it.each([
    ['after the end', { endsAt: EARLIER }, 'ada', 409],
    ['of its own seller', { endsAt: LATER }, 'ben', 409],
    ['in time', { endsAt: LATER }, 'ada', 200],
  ] as const)('%s', async (_, more, who, expected) => {
    const { signedIn } = await open([lot(more)], []);

    const answer = await signedIn(who).post('/pages/bid', {
      listingId: 'demo:lot',
      amount: euros(100),
    });

    expect(answer.statusCode).toBe(expected);
  });
});

async function open(listing: readonly Listing[], bids: readonly Bid[]) {
  const server = await createPluginServer(purchaseServer, {
    items: {
      listing,
      bid: bids,
      seller: [{ id: 'demo:kicks', userId: 'demo:ben' } as { id: string }],
    },
    configuration: { modules: ['purchase/auctions'] },
  });
  return {
    ...server,
    end: () =>
      server.run(
        Effect.gen(function* () {
          const markets = yield* AreaMarkets;
          yield* endAuctions(yield* markets.named('sneakers'));
        }),
      ),
    statuses: async (kind: string) =>
      (await server.run(server.data.all(kind))).map((one) => one['status']),
  };
}
