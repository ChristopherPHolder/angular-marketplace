// @vitest-environment node
import { orderMother } from '@marketplace/entities/order/testing';
import { createPluginServer } from '@marketplace/server/testing';
import { accountServer } from '../account-server';

describe('loyaltyRoutes', () => {
  it('counts what arrived, and nothing of others', async () => {
    const ada = await signIn();

    const { membership, ledger } = (await ada.get('/loyalty')).json();

    expect(ledger.balance).toBe(300);
    expect(membership).toMatchObject({ level: { name: 'Blue' }, missing: 200 });
  });

  it('gives a code for points, once there are enough', async () => {
    const ada = await signIn();

    const first = await ada.post('/loyalty/rewards/mug');
    expect(first.json()).toMatchObject({
      ledger: { balance: 100 },
      vouchers: [
        {
          rewardId: 'mug',
          code: expect.stringMatching(/^[A-Z\d]{4}-[A-Z\d]{4}$/),
        },
      ],
    });

    const second = await ada.post('/loyalty/rewards/mug');
    expect(second.statusCode).toBe(409);
  });

  it('knows only rewards of the market', async () => {
    const ada = await signIn();

    const answer = await ada.post('/loyalty/rewards/yacht');

    expect(answer.statusCode).toBe(404);
  });

  it('is only for people who are signed in', async () => {
    const server = await createServer();

    expect((await server.visitor().get('/loyalty')).statusCode).toBe(401);
  });

  const signIn = async () => (await createServer()).signedIn('ada');

  function createServer() {
    const placedAt = new Date(Date.now() - 86_400_000).toISOString();
    const subtotal = { amount: 300, currency: 'EUR' };
    const mine = { buyerId: 'demo:ada', placedAt, subtotal } as const;
    return createPluginServer(accountServer, {
      items: {
        order: [
          orderMother.build({ ...mine, id: 'demo:1', status: 'delivered' }),
          orderMother.build({ ...mine, id: 'demo:2', status: 'cancelled' }),
          orderMother.build({
            ...mine,
            id: 'demo:3',
            status: 'delivered',
            buyerId: 'demo:other',
          }),
        ],
      },
      configuration: {
        loyalty: {
          levels: [
            { name: 'Blue', from: 0, perks: [] },
            { name: 'Gold', from: 500, perks: [] },
          ],
          rewards: [{ id: 'mug', name: 'A mug', points: 200, kind: 'gift' }],
        },
      },
    });
  }
});
