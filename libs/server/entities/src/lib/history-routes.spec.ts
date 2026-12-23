// @vitest-environment node
import { FastifyPluginAsync } from 'fastify';
import { createMarketServer } from '@marketplace/server/testing';
import { bidMother } from '@marketplace/entities/bid/testing';
import { claimMother } from '@marketplace/entities/claim/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { paymentMother } from '@marketplace/entities/payment/testing';
import { userMother } from '@marketplace/entities/user/testing';
import { announceChanges } from './announce-changes';
import { entityRoutes } from './entity-routes';
import { historyRoutes } from './history-routes';

const MARKET = '/api/markets/sneakers';
const LISTING = `${MARKET}/listings/demo:1`;
const ORDER_HISTORY = `${MARKET}/history/orders/demo:1`;

const historyAndEntities: FastifyPluginAsync = async (app) => {
  await app.register(historyRoutes, { prefix: '/history' });
  await app.register(entityRoutes, {
    onChange: announceChanges({ log: app.log }),
  });
};

const server = () =>
  createMarketServer(historyAndEntities, {
    items: {
      listing: [
        listingMother.build({
          id: 'demo:1',
          title: 'Runner One',
          status: 'live',
          sellerId: 'demo:kicks',
        }),
      ],
      order: [
        orderMother.build({
          id: 'demo:1',
          status: 'paid',
          buyerId: 'demo:ada',
          sellerId: 'demo:kicks',
        }),
      ],
      claim: [
        claimMother.build({
          id: 'demo:1',
          status: 'open',
          orderId: 'demo:1',
          openedById: 'demo:ada',
        }),
      ],
      payment: [
        paymentMother.build({
          id: 'demo:1',
          status: 'paid',
          orderId: 'demo:1',
          payerId: 'demo:ada',
        }),
      ],
      bid: [
        bidMother.build({
          id: 'demo:1',
          status: 'leading',
          bidderId: 'demo:ben',
          maximum: { amount: 50000, currency: 'EUR' },
        }),
      ],
      user: [userMother.build({ id: 'demo:1', role: 'member' })],
    },
  });

describe('historyRoutes', () => {
  it('says who changed what, the latest first', async () => {
    const ben = await (await server()).signedIn('ben');

    await ben.put(LISTING, { title: 'Runner Two' });
    await ben.put(LISTING, { status: 'paused' });

    const { items } = (
      await ben.get(`${MARKET}/history/listings/demo:1`)
    ).json();
    expect(items).toMatchObject([
      {
        kind: 'changed',
        changes: [{ field: 'status', from: 'live', to: 'paused' }],
      },
      {
        kind: 'changed',
        personName: 'Ben',
        side: 'seller',
        isMine: true,
        changes: [{ field: 'title', from: 'Runner One', to: 'Runner Two' }],
      },
    ]);
  });

  it('is only for its people, also where everybody sees the thing', async () => {
    const all = await server();
    const [ada, cleo, dora] = [
      await all.signedIn('ada'),
      await all.signedIn('cleo'),
      await all.signedIn('dora'),
    ];
    const history = `${MARKET}/history/listings/demo:1`;

    expect((await all.visitor().get(history)).statusCode).toBe(401);
    expect((await ada.get(history)).statusCode).toBe(404);
    expect((await cleo.get(history)).statusCode).toBe(404);
    expect((await dora.get(history)).statusCode).toBe(200);
  });

  it('is closed to whoever may not open the record', async () => {
    const all = await server();
    const [ben, cleo] = [await all.signedIn('ben'), await all.signedIn('cleo')];
    const words = { kind: 'said', text: 'Sent on Monday' };
    const { id } = (await ben.post(ORDER_HISTORY, words)).json();

    const answers = [
      await cleo.get(`${MARKET}/orders/demo:1`),
      await cleo.get(ORDER_HISTORY),
      await cleo.post(ORDER_HISTORY, words),
      await cleo.delete(`${ORDER_HISTORY}/${id}`),
    ];

    expect(answers.map(({ statusCode }) => statusCode)).toEqual([
      404, 404, 404, 404,
    ]);
    expect(answers.map(({ body }) => body).join()).not.toContain('Monday');
  });

  it('keeps private fields out of what changed', async () => {
    const all = await server();
    const [ben, dora] = [await all.signedIn('ben'), await all.signedIn('dora')];
    const bid = `${MARKET}/bids/demo:1`;
    const history = `${MARKET}/history/bids/demo:1`;

    await ben.put(bid, { maximum: { amount: 90000, currency: 'EUR' } });

    const [own] = (await ben.get(history)).json().items;
    expect(own.changes).toMatchObject([{ field: 'maximum' }]);
    expect((await dora.get(history)).statusCode).toBe(404);
  });

  it('names nobody for what follows by itself', async () => {
    const ada = await (await server()).signedIn('ada');

    await ada.put(`${MARKET}/orders/demo:1`, { status: 'cancelled' });

    await vi.waitFor(async () => {
      const url = `${MARKET}/history/payments/demo:1`;
      const [entry] = (await ada.get(url)).json().items;
      expect(entry).toMatchObject({
        changes: expect.arrayContaining([
          { field: 'status', from: 'paid', to: 'refunded' },
        ]),
        isMine: false,
      });
      expect(entry).not.toHaveProperty('personName');
    });
  });

  it('shows both sides what was said, and a note only to who wrote it', async () => {
    const all = await server();
    const [ada, ben, dora] = [
      await all.signedIn('ada'),
      await all.signedIn('ben'),
      await all.signedIn('dora'),
    ];

    await ben.post(ORDER_HISTORY, { kind: 'said', text: 'Sent on Monday' });
    await ben.post(ORDER_HISTORY, { kind: 'noted', text: 'Second box' });
    await dora.post(ORDER_HISTORY, { kind: 'noted', text: 'Called twice' });

    const textsFor = async (client: typeof ada) =>
      (await client.get(ORDER_HISTORY))
        .json()
        .items.map(({ text }: { text: string }) => text);
    expect(await textsFor(ada)).toEqual(['Sent on Monday']);
    expect(await textsFor(ben)).toEqual(['Second box', 'Sent on Monday']);
    expect(await textsFor(dora)).toEqual(['Called twice', 'Sent on Monday']);
  });

  it("doesn't tell buyers the name of whoever works here", async () => {
    const all = await server();
    const [ada, dora] = [await all.signedIn('ada'), await all.signedIn('dora')];

    await dora.post(ORDER_HISTORY, { kind: 'said', text: 'We ask them' });

    const [entry] = (await ada.get(ORDER_HISTORY)).json().items;
    expect(entry).toMatchObject({ side: 'staff', text: 'We ask them' });
    expect(entry).not.toHaveProperty('personName');
  });

  it('takes a note back, and nothing that others read', async () => {
    const all = await server();
    const [ben, cleo] = [await all.signedIn('ben'), await all.signedIn('cleo')];
    const write = async (kind: string) =>
      (await ben.post(ORDER_HISTORY, { kind, text: 'Hm' })).json().id;
    const [note, said] = [await write('noted'), await write('said')];

    expect((await cleo.delete(`${ORDER_HISTORY}/${note}`)).statusCode).toBe(
      404,
    );
    expect((await ben.delete(`${ORDER_HISTORY}/${said}`)).statusCode).toBe(404);
    expect((await ben.delete(`${ORDER_HISTORY}/${note}`)).statusCode).toBe(204);
    expect((await ben.get(ORDER_HISTORY)).json().items).toHaveLength(1);
  });

  it('lets nobody write who only looks', async () => {
    const gita = await (await server()).signedIn('gita');
    const history = `${MARKET}/history/claims/demo:1`;

    const written = await gita.post(history, { kind: 'noted', text: 'Hm' });

    expect((await gita.get(history)).statusCode).toBe(200);
    expect(written.statusCode).toBe(403);
  });
});
