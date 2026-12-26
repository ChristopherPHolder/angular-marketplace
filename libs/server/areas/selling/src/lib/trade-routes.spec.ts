import { createPluginServer } from '@marketplace/server/testing';
import { sellingServer } from './selling-server';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

const lamp = {
  id: 'demo:lamp',
  title: 'Harbour lamp',
  sellerId: 'demo:kicks',
  saleMode: 'fixed-price',
  status: 'live',
  quantity: 1,
  price: euros(80),
  attributes: {},
};
const order = {
  id: 'demo:1',
  number: 'A-1',
  status: 'paid',
  sellerId: 'demo:kicks',
  deliveryMode: 'parcel',
  addressId: 'demo:9',
  lines: [{ listingId: 'demo:lamp', quantity: 1 }],
};
const claim = {
  id: 'demo:5',
  status: 'open',
  orderId: 'demo:1',
  amount: euros(80),
};
const payment = {
  id: 'demo:7',
  orderId: 'demo:1',
  status: 'paid',
  amount: euros(85),
};
const seller = { id: 'demo:kicks', userId: 'demo:ben', addressId: 'demo:3' };

type Item = { readonly id: string; readonly [field: string]: unknown };

const openServer = (items: Readonly<Record<string, readonly Item[]>>) =>
  createPluginServer(sellingServer, { items });

describe('trade routes', () => {
  describe('what is left', () => {
    async function openShop(quantity = 1, more = {}) {
      const server = await createPluginServer(sellingServer, {
        items: {
          listing: [{ ...lamp, quantity, ...more } as Item],
          order: [],
          seller: [seller],
        },
        configuration: {
          catalog: {
            course: { label: 'Course', endless: true, attributes: [] },
          },
        },
      });
      const { data, told, run } = server;
      const stock = async () => {
        const { status, quantity } = await run(
          data.findOne('listing', 'demo:lamp'),
        );
        return [status, quantity];
      };
      return { data, told, run, stock };
    }

    it('keeps the last one for its buyer and tells the seller', async () => {
      const { data, told, run, stock } = await openShop();

      const { id } = await run(data.create('order', order, {}));

      await expect.poll(stock).toEqual(['reserved', 0]);
      await expect
        .poll(() => told)
        .toEqual([{ to: 'demo:ben', topic: 'listing.sold-out' }]);

      await run(data.change('order', id, { status: 'delivered' }, {}));
      await expect.poll(stock).toEqual(['sold', 0]);
    });

    it('puts it online again when the order is cancelled', async () => {
      const { data, run, stock } = await openShop();
      const { id } = await run(data.create('order', order, {}));
      await expect.poll(stock).toEqual(['reserved', 0]);

      await run(data.change('order', id, { status: 'cancelled' }, {}));

      await expect.poll(stock).toEqual(['live', 1]);
    });

    it('counts two orders at once', async () => {
      const { data, run, stock } = await openShop(5);

      await Promise.all([
        run(data.create('order', order, {})),
        run(data.create('order', order, {})),
      ]);

      await expect.poll(stock).toEqual(['live', 3]);
    });

    it('counts each version for itself', async () => {
      const { data, run, stock } = await openShop(9, {
        attributes: { variants: ['Size=M | 1', 'Size=L | 4 | 2 | 35'] },
      });
      const line = { listingId: 'demo:lamp', quantity: 3, variant: 'l' };

      const { id } = await run(
        data.create('order', { ...order, lines: [line] }, {}),
      );

      expect(await stock()).toEqual(['live', 2]);
      const { attributes } = await run(data.findOne('listing', 'demo:lamp'));
      expect(attributes).toEqual({
        variants: ['Size=M | 1', 'Size=L | 1 | 2 | 35'],
      });

      await run(data.change('order', id, { status: 'cancelled' }, {}));
      expect(await stock()).toEqual(['live', 5]);
    });

    it('never runs out of a course', async () => {
      const { data, run, stock } = await openShop(1, { type: 'course' });

      await run(data.create('order', order, {}));

      expect(await stock()).toEqual(['live', 1]);
    });
  });

  describe('deciding about a return', () => {
    const openCase = () =>
      openServer({
        claim: [claim],
        order: [order],
        payment: [payment],
        listing: [{ ...lamp, quantity: 0 }],
        seller: [seller],
        shipment: [],
      });
    const decide = '/returns/demo:5/decision';
    const MANAGE = 'selling.returns-received.manage';

    it('sends a part of the money back with the answer', async () => {
      const server = await openCase();

      const answer = await server.signedIn('ben', MANAGE).post(decide, {
        kind: 'partial-refund',
        amount: 20,
        words: 'Keep it, and take 20 back.',
      });

      expect(answer.statusCode).toBe(200);
      expect(
        await server.run(server.data.findOne('payment', 'demo:7')),
      ).toMatchObject({
        status: 'partly-refunded',
        refunded: euros(20),
      });
      expect(
        await server.run(server.data.findOne('claim', 'demo:5')),
      ).toMatchObject({
        status: 'decided',
        decision: 'Keep it, and take 20 back.',
      });
    });

    it('never sends more than what was paid', async () => {
      const server = await openCase();

      const answer = await server
        .signedIn('ben', MANAGE)
        .post(decide, { kind: 'partial-refund', amount: 90, words: 'Sorry' });

      expect(answer.statusCode).toBe(400);
      expect(
        await server.run(server.data.findOne('claim', 'demo:5')),
      ).toMatchObject({
        status: 'open',
      });
    });

    it('packs another one, and puts the old one back on the shelf', async () => {
      const server = await openCase();

      await server.signedIn('ben', MANAGE).post(decide, {
        kind: 'replacement',
        words: 'A new one is on its way.',
        backInStock: ['demo:lamp'],
      });

      expect(await server.run(server.data.all('shipment'))).toMatchObject([
        { orderId: 'demo:1', direction: 'outbound', fromAddressId: 'demo:3' },
      ]);
      expect(
        await server.run(server.data.findOne('listing', 'demo:lamp')),
      ).toMatchObject({
        quantity: 1,
      });
    });

    it('is nothing for other sellers', async () => {
      const server = await openCase();
      const body = { kind: 'decline', words: 'No' };

      const other = await server.signedIn('cleo', MANAGE).post(decide, body);
      const buyer = await server.signedIn('ada').post(decide, body);

      expect(other.statusCode).toBe(404);
      expect(buyer.statusCode).toBe(403);
    });
  });

  describe('shipping', () => {
    const MANAGE = 'selling.shipping.manage';
    const address = (id: string, recipient: string) => ({
      id,
      recipient,
      street: 'Elm Street 1',
      postalCode: '1234',
      city: 'Pellworth',
      country: 'NL',
    });
    const openOffice = () =>
      openServer({
        order: [
          { ...order, status: 'preparing', buyerName: 'Ada' },
          { ...order, id: 'demo:2', number: 'A-2' },
          { ...order, id: 'demo:3', sellerId: 'demo:other' },
        ],
        shipment: [
          {
            id: 'demo:s1',
            orderId: 'demo:1',
            status: 'preparing',
            direction: 'outbound',
            carrier: 'Pellworth Post',
            trackingNumber: 'HH1',
            fromAddressId: 'demo:3',
            toAddressId: 'demo:9',
            weight: 1,
            parcels: 1,
          },
          {
            id: 'demo:s3',
            orderId: 'demo:3',
            status: 'preparing',
            direction: 'outbound',
            toAddressId: 'demo:9',
          },
        ],
        address: [address('demo:9', 'Ada Field'), address('demo:3', 'Ben')],
      });

    it('gives the address of a buyer to whoever packs for them', async () => {
      const server = await openOffice();

      const answer = await server
        .signedIn('ben', MANAGE)
        .get('/labels?orders=demo:1,demo:2,demo:3');

      expect(answer.json()).toMatchObject({
        labels: [
          {
            orderNumber: 'A-1',
            receiver: {
              name: 'Ada Field',
              address: ['Elm Street 1', '1234 Pellworth', 'NL'],
            },
          },
        ],
        notPacked: [{ id: 'demo:2', number: 'A-2' }],
      });
    });

    it('gives nothing to buyers', async () => {
      const server = await openOffice();

      const answer = await server.signedIn('ada').get('/labels');

      expect(answer.statusCode).toBe(403);
    });

    it('keeps the profiles of each shop apart', async () => {
      const server = await openOffice();
      const mine = [
        {
          id: 'big',
          name: 'Furniture',
          readyInDays: 5,
          regions: [{ region: 'home', shipping: 60, fromDays: 3, toDays: 9 }],
        },
      ];
      const permissions = [MANAGE, 'selling.shipping.view'];

      await server
        .signedIn('ben', ...permissions)
        .put('/shipping-profiles', mine);

      const ben = await server
        .signedIn('ben', ...permissions)
        .get('/shipping-profiles');
      const cleo = await server
        .signedIn('cleo', ...permissions)
        .get('/shipping-profiles');
      expect(ben.json()).toEqual(mine);
      expect(cleo.json()).toMatchObject([{ name: 'Usual parcel' }]);
    });
  });

  describe('prices', () => {
    const MANAGE = 'selling.repricing.manage';
    const VIEW = 'selling.repricing.view';
    const follow = {
      id: 'r1',
      name: 'Follow the others',
      active: true,
      goal: 'match',
      percent: 5,
      floor: 50,
      ceiling: 110,
      ending: 'whole',
    };
    const priced = (id: string, sellerId: string, amount: number) => ({
      ...lamp,
      id,
      sellerId,
      bids: 0,
      categoryId: 'demo:lamps',
      price: euros(amount),
      publishedAt: '2026-05-01T12:00:00Z',
    });
    const openMarket = () =>
      openServer({
        listing: [
          priced('demo:lamp', 'demo:kicks', 100),
          priced('demo:2', 'demo:other', 70),
          priced('demo:3', 'demo:other', 80),
          priced('demo:4', 'demo:other', 90),
        ],
        offer: [
          {
            id: 'demo:o1',
            status: 'open',
            listingId: 'demo:lamp',
            buyerId: 'demo:ada',
          },
        ],
      });

    it('knows what others ask', async () => {
      const server = await openMarket();

      const answer = await server.signedIn('ben', VIEW).get('/market-prices');

      expect(answer.json()).toEqual({
        'demo:lamps': { low: 75, middle: 80, high: 85, count: 3 },
      });
    });

    it('takes no rule that gives everything away', async () => {
      const server = await openMarket();

      const answer = await server
        .signedIn('ben', MANAGE)
        .put('/pricing-rules', [{ ...follow, floor: 0 }]);

      expect(answer.statusCode).toBe(400);
    });

    it('tells whoever made an offer that it costs less', async () => {
      const { data, told, run } = await openMarket();

      await run(data.change('listing', 'demo:lamp', { price: euros(80) }, {}));

      await expect
        .poll(() => told)
        .toEqual([{ to: 'demo:ada', topic: 'listing.price-dropped' }]);
    });
  });
});
