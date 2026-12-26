// @vitest-environment node
import { Effect, Layer } from 'effect';
import { Tracked, TrackedEvent } from '@marketplace/core/tracking/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { KeptData } from '@marketplace/server/storage';
import { createMarketServer } from '@marketplace/server/testing';
import { Seen, Traffic } from './traffic';
import { trackingRoutes } from './tracking-routes';

const PHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile Safari/604.1';
const LISTING_PAGE: TrackedEvent = {
  type: 'page-view',
  path: '/sneakers/listing/details/demo:1',
};

describe('trackingRoutes', () => {
  it('counts every look at a listing, and everybody once', async () => {
    const { visitor, track, counted } = await setup();
    const client = visitor();

    await track(client, [LISTING_PAGE, LISTING_PAGE]);
    const answer = await track(client, [LISTING_PAGE]);

    expect(answer.statusCode).toBe(204);
    expect(await counted()).toEqual({
      visitors: 1,
      'visitors of demo:kicks': 1,
      'visitors of demo:kicks demo:1': 1,
      'views of demo:kicks demo:1': 3,
    });
  });

  it('counts somebody else on another device', async () => {
    const { visitor, track, counted } = await setup();

    await track(visitor(), [{ type: 'page-view', path: '/sneakers' }]);
    await track(visitor(), [{ type: 'page-view', path: '/sneakers' }], PHONE);

    expect(await counted()).toEqual({ visitors: 2 });
  });

  it('counts what people want, share and press', async () => {
    const { visitor, track, counted } = await setup();
    const widget = 'listing/details/gallery';
    const click = (target: string): TrackedEvent => ({
      type: 'click',
      target,
      listing: 'demo:1',
    });

    await track(visitor(), [
      click('bag.add'),
      click('saved.toggle'),
      click('link.share'),
      click('compare.toggle'),
      { type: 'widget-view', widget },
      { type: 'widget-click', widget },
    ]);

    expect(await counted()).toEqual({
      'bag-adds of demo:kicks demo:1': 1,
      'favorites of demo:kicks demo:1': 1,
      'shares of demo:kicks demo:1': 1,
      [`widget-views of ${widget}`]: 1,
      [`widget-clicks of ${widget}`]: 1,
    });
  });

  it('leaves out what sellers do in their own shop, and what isn’t there', async () => {
    const { signedIn, track, counted } = await setup();

    await track(await signedIn('ben'), [
      LISTING_PAGE,
      { type: 'click', target: 'bag.add', listing: 'demo:1' },
      { type: 'page-view', path: '/sneakers/listing/details/demo:gone' },
    ]);

    expect(await counted()).toEqual({ visitors: 1 });
  });

  it.each([
    'nonsense',
    '[]',
    '{"from":"direct","events":[{"type":"click"}]}',
    '{"from":"the moon","events":[]}',
    '{"from":"direct","events":[{"type":"widget-view","widget":"<b>"}]}',
  ])('refuses %s', async (body) => {
    const { visitor, send } = await setup();

    expect((await send(visitor(), body)).statusCode).toBe(400);
  });
});

describe('Traffic', () => {
  it('is still there after a restart', async () => {
    const seen: Seen = { metric: 'visitors', from: 'direct', device: 'phone' };
    const during = <A>(use: Effect.Effect<A, never, Traffic>) =>
      Effect.provide(use, Traffic.layer);

    const counted = await Effect.gen(function* () {
      yield* during(Traffic.use((all) => all.count('sneakers', 'ada', [seen])));
      return yield* during(Traffic.use((all) => all.of('sneakers')));
    }).pipe(Effect.provide(KeptData.layerMemory), Effect.runPromise);

    expect(counted).toEqual([expect.objectContaining({ ...seen, count: 1 })]);
  });
});

async function setup() {
  const { visitor, signedIn, run } = await createMarketServer(
    trackingRoutes.pipe(Layer.provideMerge(Traffic.layer)),
    {
      items: {
        listing: [
          listingMother.build({ id: 'demo:1', sellerId: 'demo:kicks' }),
        ],
      },
    },
  );
  type Browser = ReturnType<typeof visitor>;
  const send = (client: Browser, payload: string, userAgent = '') =>
    client.ask({
      method: 'POST',
      url: '/api/markets/sneakers/tracking',
      headers: {
        'content-type': 'text/plain;charset=UTF-8',
        'user-agent': userAgent,
      },
      payload,
    });
  return {
    visitor,
    signedIn,
    send,
    track: (
      client: Browser,
      events: readonly TrackedEvent[],
      userAgent?: string,
    ) => {
      const tracked: Tracked = { from: 'direct', events };
      return send(client, JSON.stringify(tracked), userAgent);
    },
    /** How often there was what, and in whose shop. */
    counted: async () => {
      const all = await run(Traffic.use((traffic) => traffic.of('sneakers')));
      const sums: Record<string, number> = {};
      for (const { metric, seller, listing, widget, count } of all) {
        const about = [seller, listing, widget].filter(Boolean).join(' ');
        const name = about ? `${metric} of ${about}` : metric;
        sums[name] = (sums[name] ?? 0) + count;
      }
      return sums;
    },
  };
}
