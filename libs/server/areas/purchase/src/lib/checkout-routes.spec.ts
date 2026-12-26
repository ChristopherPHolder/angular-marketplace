// @vitest-environment node
import { Effect } from 'effect';
import type { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { bidMother } from '@marketplace/entities/bid/testing';
import { Listing } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { offerMother } from '@marketplace/entities/offer/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { paymentMother } from '@marketplace/entities/payment/testing';
import { beforeChanges } from '@marketplace/server/plugins';
import { createPluginServer } from '@marketplace/server/testing';
import { Layer } from 'effect';
import { purchaseServer } from './purchase-server';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const listing = (id: string, more: Partial<Listing> = {}) =>
  listingMother.build({
    id,
    status: 'live',
    saleMode: 'fixed-price',
    type: 'lamp',
    sellerId: 'demo:north',
    quantity: 5,
    price: euros(20),
    attributes: {},
    ...more,
  });
const ADDRESS = {
  recipient: 'Ada Field',
  street: '3 Ferry Quay',
  postalCode: '30150',
  city: 'Port Alder',
  country: 'AT',
};
const WISH = { address: ADDRESS, deliveryMode: 'parcel', method: 'card' };

describe('the checkout', () => {
  it('makes a paid order for each seller, at the prices of the market', async () => {
    const { pay, all } = await openShop([
      listing('demo:lamp', { attributes: { 'price-steps': ['3 | 15'] } }),
      listing('demo:shade', {
        sellerId: 'demo:south',
        attributes: { variants: ['Size=M | 4 | 1 | 9'] },
      }),
    ]);

    const answer = await pay({
      lines: [
        { listingId: 'demo:lamp', quantity: 3, price: euros(1) },
        { listingId: 'demo:shade', quantity: 1, variant: 'm' },
      ],
    });

    expect(answer.statusCode).toBe(200);
    expect(await all('order')).toMatchObject([
      {
        buyerId: 'demo:ada',
        sellerId: 'demo:north',
        status: 'paid',
        lines: [{ listingId: 'demo:lamp', quantity: 3, price: euros(15) }],
      },
      {
        sellerId: 'demo:south',
        status: 'paid',
        lines: [{ variant: 'm', version: 'M', price: euros(9) }],
      },
    ]);
    expect(await all('payment')).toMatchObject([
      { payerId: 'demo:ada', status: 'paid', method: 'card' },
      { status: 'paid' },
    ]);
  });

  it('charges what each seller asks for that country, in one parcel', async () => {
    const home = {
      city: 'Port Alder',
      country: 'AT',
      coordinates: { latitude: 0, longitude: 0 },
    };
    const { pay, all } = await openShop([
      listing('demo:lamp', {
        location: home,
        attributes: {
          'ships-to': ['home | 4 | 1 | 3', 'neighbours | 9 | 2 | 5'],
        },
      }),
      listing('demo:shade', {
        location: { ...home, country: 'DE' },
        attributes: { 'ships-to': ['neighbours | 7 | 2 | 5'] },
      }),
      listing('demo:vase', { sellerId: 'demo:south' }),
    ]);
    const lines = ['demo:lamp', 'demo:shade', 'demo:vase'].map((listingId) => ({
      listingId,
      quantity: 1,
    }));

    await pay({ lines });

    expect(await all('order')).toMatchObject([
      { sellerId: 'demo:north', delivery: euros(7) },
      { sellerId: 'demo:south', delivery: euros(5.9) },
    ]);
    const answer = await pay({ lines, address: { ...ADDRESS, country: 'PT' } });
    expect(answer.statusCode).toBe(409);
    expect(await all('order')).toHaveLength(2);
  });

  it('charges the price the seller asks for in that country, with its versions', async () => {
    const { pay, all } = await openShop([
      listing('demo:lamp', {
        price: euros(20),
        location: {
          city: 'Lindenau',
          country: 'DE',
          coordinates: { latitude: 0, longitude: 0 },
        },
        attributes: {
          'ships-to': ['home | 4 | 1 | 3', 'neighbours | 9 | 2 | 5 | 25'],
          variants: ['Size=M | 4', 'Size=L | 4 | 1 | 40'],
        },
      }),
    ]);
    const lines = ['m', 'l'].map((variant) => ({
      listingId: 'demo:lamp',
      quantity: 1,
      variant,
    }));

    await pay({ lines });
    await pay({ lines, deliveryMode: 'pickup' });

    expect(await all('order')).toMatchObject([
      { lines: [{ price: euros(25) }, { price: euros(50) }] },
      { lines: [{ price: euros(20) }, { price: euros(40) }] },
    ]);
  });

  it('waits for the money of a bank', async () => {
    const { pay, all } = await openShop();

    await pay({ method: 'bank-transfer' });

    const [order] = await all('order');
    expect(order['status']).toBeUndefined();
    expect(await all('payment')).toMatchObject([{ status: 'pending' }]);
  });

  it('pays an order that waited, once and only for its buyer', async () => {
    const orders = [
      { id: 'demo:8', buyerId: 'demo:ada', status: 'placed' as const },
      { id: 'demo:9', buyerId: 'demo:ada', status: 'cancelled' as const },
      { id: 'demo:10', buyerId: 'demo:ben', status: 'placed' as const },
    ].map((order) => orderMother.build(order));
    const waiting = paymentMother.build({
      id: 'demo:p1',
      orderId: 'demo:8',
      payerId: 'demo:ada',
      status: 'pending',
      method: 'bank-transfer',
    });
    const { payOrder, all } = await openShop([], 'ada', {
      order: orders,
      payment: [waiting],
    });
    const statusOf = async (orderId: string, method = 'card') =>
      (await payOrder({ orderId, method })).statusCode;

    expect(await statusOf('demo:8', 'bank-transfer')).toBe(422);
    expect(await statusOf('demo:8')).toBe(200);
    expect(await statusOf('demo:8')).toBe(409);
    expect(await statusOf('demo:9')).toBe(409);
    expect(await statusOf('demo:10')).toBe(409);
    expect(await all('order')).toMatchObject([
      { status: 'paid' },
      { status: 'cancelled' },
      { status: 'placed' },
    ]);
    expect(await all('payment')).toMatchObject([
      { id: 'demo:p1', status: 'paid', method: 'card', methodText: 'Card' },
    ]);
  });

  it('uses an address again, and keeps a new one', async () => {
    const { pay, all } = await openShop();

    await pay();
    await pay();
    await pay({ address: { ...ADDRESS, street: '4 Ferry Quay' } });

    const addresses = await all('address');
    expect(addresses).toMatchObject([
      { userId: 'demo:ada', street: '3 Ferry Quay', preferred: true },
      { street: '4 Ferry Quay', preferred: false },
    ]);
    const orders = await all('order');
    expect(orders.map((order) => order['addressId'])).toEqual([
      addresses[0].id,
      addresses[0].id,
      addresses[1].id,
    ]);
  });

  it.each([
    ['sold', [listing('demo:lamp', { status: 'sold' })]],
    ['gone', []],
    ['only there once', [listing('demo:lamp', { quantity: 1 })]],
    ['for bids', [listing('demo:lamp', { saleMode: 'auction' })]],
    ['their own', [listing('demo:lamp', { sellerId: 'demo:kicks' })]],
  ])('sells nothing that is %s', async (_, listings) => {
    const { pay, all } = await openShop(listings, 'ben');

    const answer = await pay({
      lines: [{ listingId: 'demo:lamp', quantity: 2 }],
    });

    expect(answer.statusCode).toBe(409);
    expect(await all('order')).toEqual([]);
  });

  it('counts the same thing in two lines together', async () => {
    const { pay } = await openShop([listing('demo:lamp', { quantity: 3 })]);
    const line = { listingId: 'demo:lamp', quantity: 2 };

    expect((await pay({ lines: [line, line] })).statusCode).toBe(409);
  });

  it('never runs out of courses, and needs no address for them', async () => {
    const { pay, all } = await openShop([
      listing('demo:lamp', { type: 'course', quantity: 1 }),
    ]);

    await pay({
      lines: [{ listingId: 'demo:lamp', quantity: 4 }],
      address: undefined,
      deliveryMode: 'digital',
    });

    expect(await all('order')).toMatchObject([{ deliveryMode: 'digital' }]);
    expect(await all('address')).toEqual([]);
  });

  it('sells for what both agreed on, once and only to them', async () => {
    const offers = [
      { id: 'demo:o1', buyerId: 'demo:ada', status: 'accepted' as const },
      { id: 'demo:o2', buyerId: 'demo:ada', status: 'open' as const },
      { id: 'demo:o3', buyerId: 'demo:ben', status: 'accepted' as const },
    ].map((offer) =>
      offerMother.build({
        ...offer,
        listingId: 'demo:lamp',
        sellerId: 'demo:north',
        amount: euros(12),
        counterAmount: euros(14),
      }),
    );
    const { pay, all } = await openShop(
      [listing('demo:lamp', { status: 'reserved', quantity: 1 })],
      'ada',
      { offer: offers },
    );
    const statusOf = async (offerId: string) =>
      (await pay({ lines: undefined, offerId })).statusCode;

    expect(await statusOf('demo:o1')).toBe(200);
    expect(await statusOf('demo:o1')).toBe(409);
    expect(await statusOf('demo:o2')).toBe(409);
    expect(await statusOf('demo:o3')).toBe(409);
    // Nobody takes something off a price that is agreed on already.
    const [order] = await all('order');
    expect(order).toMatchObject({ lines: [{ price: euros(14) }] });
    expect(order['note']).toBeUndefined();
  });

  it('sells for the bid that won, once and only to its bidder', async () => {
    const bids = [
      { id: 'demo:b1', bidderId: 'demo:ada', status: 'won' as const },
      { id: 'demo:b2', bidderId: 'demo:ada', status: 'lost' as const },
      { id: 'demo:b3', bidderId: 'demo:ben', status: 'won' as const },
    ].map((bid) =>
      bidMother.build({ ...bid, listingId: 'demo:lamp', amount: euros(31) }),
    );
    const lot = listing('demo:lamp', {
      saleMode: 'auction',
      status: 'reserved',
      quantity: 1,
    });
    const { pay, all } = await openShop([lot], 'ada', { bid: bids });
    const statusOf = async (bidId: string) =>
      (await pay({ lines: undefined, bidId })).statusCode;

    expect(await statusOf('demo:b1')).toBe(200);
    expect(await statusOf('demo:b1')).toBe(409);
    expect(await statusOf('demo:b2')).toBe(409);
    expect(await statusOf('demo:b3')).toBe(409);
    expect(await all('order')).toMatchObject([
      { sellerId: 'demo:north', lines: [{ price: euros(31) }] },
    ]);
    expect(await all('bid')).toMatchObject([
      { status: 'paid' },
      { status: 'lost' },
      { status: 'won' },
    ]);
  });

  it('takes only what the market takes', async () => {
    const { pay } = await openShop(
      undefined,
      'ada',
      {},
      {
        selling: { checkout: { payments: ['Bank transfer'] } },
      },
    );

    expect((await pay()).statusCode).toBe(422);
    expect((await pay({ method: 'bank-transfer' })).statusCode).toBe(200);
    const nowhere = { method: 'bank-transfer', address: undefined };
    expect((await pay(nowhere)).statusCode).toBe(422);
  });

  it('lets others have a say in the price, such as a group', async () => {
    const { pay, all } = await openShop();

    await pay({ method: 'wallet' });

    expect(await all('order')).toMatchObject([{ note: 'Friends pay less' }]);
  });

  it('sells to a guest, who alone can look at the order afterwards', async () => {
    const { payAsGuest, visitor, all, told } = await openShop();

    const answer = await payAsGuest();
    const { orders, key } = answer.json();

    expect(answer.statusCode).toBe(200);
    expect(await all('user')).toMatchObject([
      { name: 'Ida Moss', email: 'ida@example.com', status: 'guest' },
    ]);
    const [guest] = await all('user');
    expect(await all('order')).toMatchObject([
      { buyerId: guest.id, sellerId: 'demo:north', status: 'paid' },
    ]);
    expect(await all('payment')).toMatchObject([{ payerId: guest.id }]);
    expect(await all('address')).toMatchObject([{ userId: guest.id }]);
    expect(told).toContainEqual({ to: guest.id, topic: 'order.placed' });
    const look = (key: string) => visitor.get(`/guest-orders/${key}`);
    expect((await look(key)).json()).toEqual({ orders, isYours: false });
    expect((await look('demo:new-1')).statusCode).toBe(404);
  });

  it('puts the order of a guest into an account, once', async () => {
    const { payAsGuest, visitor, as, all } = await openShop();
    const { key } = (await payAsGuest()).json();
    const at = `/guest-orders/${key}`;
    const take = (who: 'ada' | 'ben') => as(who).post(`${at}/owner`, {});

    expect((await visitor.post(`${at}/owner`, {})).statusCode).toBe(401);
    expect((await take('ada')).json()).toMatchObject({
      isYours: true,
      orders: [{ buyerId: 'demo:ada' }],
    });

    expect(await all('payment')).toMatchObject([{ payerId: 'demo:ada' }]);
    expect(await all('address')).toMatchObject([{ userId: 'demo:ada' }]);
    expect(await all('user')).toMatchObject([{ status: 'closed' }]);
    expect((await take('ada')).statusCode).toBe(200);
    expect((await take('ben')).statusCode).toBe(404);
    expect((await visitor.get(at)).statusCode).toBe(401);
    expect((await as('ada').get(at)).json()).toMatchObject({ isYours: true });
  });

  it('makes nobody a guest while there is nothing to sell', async () => {
    const { payAsGuest, all } = await openShop([
      listing('demo:lamp', { quantity: 0 }),
    ]);

    expect((await payAsGuest()).statusCode).toBe(409);
    expect((await payAsGuest({ method: 'installments' })).statusCode).toBe(422);
    expect(await all('user')).toEqual([]);
  });

  it('sends guests to sign in where the market wants an account', async () => {
    const { payAsGuest, all } = await openShop(
      undefined,
      'ada',
      {},
      { selling: { checkout: { guests: false } } },
    );

    expect((await payAsGuest()).statusCode).toBe(401);
    expect(await all('order')).toEqual([]);
  });

  async function openShop(
    listings: readonly Listing[] = [listing('demo:lamp')],
    who: 'ada' | 'ben' = 'ada',
    items: Readonly<Record<string, readonly { id: string }[]>> = {},
    configuration: ConfigurationLayer = {},
  ) {
    const friends = beforeChanges('order', ({ changes }) =>
      Effect.succeed({ ...changes, note: 'Friends pay less' }),
    );
    const server = await createPluginServer(
      {
        ...purchaseServer,
        layer: Layer.merge(purchaseServer.layer, friends),
      },
      {
        items: { listing: listings, ...items },
        configuration: {
          catalog: {
            course: { label: 'Course', endless: true, attributes: [] },
          },
          ...configuration,
        },
      },
    );
    const client = server.signedIn(who);
    const visitor = server.visitor();
    visitor.cookies['XSRF-TOKEN'] = 'token';
    const lines = [{ listingId: 'demo:lamp', quantity: 1 }];
    return {
      visitor,
      as: server.signedIn,
      told: server.told,
      all: (kind: string) => server.run(server.data.all(kind)),
      pay: (wish: object = {}) =>
        client.post('/checkout', {
          ...WISH,
          lines,
          ...wish,
        }),
      payOrder: (wish: object) => client.post('/order-payments', wish),
      payAsGuest: (wish: object = {}) =>
        visitor.post('/guest-checkout', {
          ...WISH,
          lines,
          guest: { name: 'Ida Moss', email: 'ida@example.com' },
          ...wish,
        }),
    };
  }
});
