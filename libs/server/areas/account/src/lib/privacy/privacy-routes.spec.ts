// @vitest-environment node
import { orderMother } from '@marketplace/entities/order/testing';
import { createPluginServer } from '@marketplace/server/testing';
import { accountServer } from '../account-server';

const MINE = 'demo:ada';

describe('privacyRoutes', () => {
  it('counts what there is about somebody, and gives it to them', async () => {
    const { server } = await createServer();
    const ada = server.signedIn('ada');

    const counts = await ada.get('/privacy/records');
    const orders = await ada.get('/privacy/records/order');

    expect(counts.json()).toContainEqual({ kind: 'order', count: 1 });
    expect(orders.json()).toMatchObject([{ id: 'demo:1', buyerId: MINE }]);
  });

  it('gives nothing to a visitor, and no kinds that aren’t about people', async () => {
    const { server } = await createServer();

    const visitor = await server.visitor().get('/privacy/records/order');
    const other = await server.signedIn('ada').get('/privacy/records/metric');

    expect(visitor.statusCode).toBe(401);
    expect(other.statusCode).toBe(404);
  });

  it('closes an account later, and lets somebody change their mind', async () => {
    const { server } = await createServer('delivered');
    const ada = server.confirmed('ada');

    const asked = await ada.post('/privacy/closing', { reason: 'not-needed' });
    expect(asked.json()).toEqual({
      open: [],
      closing: {
        askedAt: expect.any(String),
        closesAt: expect.any(String),
      },
    });

    expect((await ada.delete('/privacy/closing')).statusCode).toBe(204);
    expect((await ada.get('/privacy/closing')).json()).toEqual({ open: [] });
  });

  it('waits until nothing is on its way any more', async () => {
    const { server } = await createServer('shipped');
    const ada = server.confirmed('ada');

    expect((await ada.get('/privacy/closing')).json()).toEqual({
      open: [{ kind: 'order', count: 1 }],
    });
    expect((await ada.post('/privacy/closing', {})).statusCode).toBe(409);
  });

  it('wants to know who it is first', async () => {
    const { server } = await createServer('delivered');

    const answer = await server.signedIn('ada').post('/privacy/closing', {});

    expect(answer.statusCode).toBe(403);
  });

  it('keeps an account that several people share', async () => {
    const { server } = await createServer();

    const answer = await server.confirmed('fay').post('/privacy/closing', {});

    expect(answer.statusCode).toBe(409);
  });

  async function createServer(status: 'shipped' | 'delivered' = 'delivered') {
    const server = await createPluginServer(accountServer, {
      items: {
        order: [
          orderMother.build({ id: 'demo:1', buyerId: MINE, status }),
          orderMother.build({ id: 'demo:2', buyerId: 'demo:other' }),
        ],
      },
    });
    return { server };
  }
});
