// @vitest-environment node
import { AddressInfo } from 'node:net';
import { listingMother } from '@marketplace/entities/listing/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { createTestServer } from '../testing/create-test-server';

describe('liveRoutes', () => {
  it('tells a seller about an offer the moment it is made', async () => {
    const { server, listen } = await setup();
    const { read } = await listen('ben');
    const ada = await server.signedIn('ada');

    await ada.post('/api/markets/sneakers/offers', { listingId: 'demo:1' });

    await expect.poll(read).toContain('event: notification\n');
    expect(read()).toContain('"topic":"offer.received"');
  });

  it('ends when somebody signs out', async () => {
    const { listen } = await setup();
    const { client, isOver } = await listen('ben');

    await client.delete('/api/session');

    await expect.poll(isOver).toBe(true);
  });

  it("doesn't keep the server from stopping", async () => {
    const { server, listen } = await setup();
    const { isOver } = await listen('ben');

    await server.app.close();

    await expect.poll(isOver).toBe(true);
  });

  it('asks visitors not to come back', async () => {
    const { server } = await setup();

    expect((await server.visitor().get('/api/events')).statusCode).toBe(204);
  });
});

/** Over a real connection: an answer that never ends can't be injected. */
async function setup() {
  const server = await createTestServer({
    items: {
      listing: [
        listingMother.build({
          id: 'demo:1',
          status: 'live',
          sellerId: 'demo:kicks',
        }),
      ],
      seller: [sellerMother.build({ id: 'demo:kicks', userId: 'demo:ben' })],
      offer: [],
    },
  });
  await server.app.listen({ port: 0, host: '127.0.0.1' });
  const { port } = server.app.server.address() as AddressInfo;

  return {
    server,
    listen: async (name: 'ada' | 'ben') => {
      const client = await server.signedIn(name);
      const response = await fetch(`http://127.0.0.1:${port}/api/events`, {
        headers: { cookie: `session=${client.cookies['session']}` },
      });
      let text = '';
      let isOver = false;
      const reading = async () => {
        const decoder = new TextDecoder();
        for await (const part of response.body ?? []) {
          text += decoder.decode(part as Uint8Array, { stream: true });
        }
      };
      void reading().finally(() => (isOver = true));
      return { client, read: () => text, isOver: () => isOver };
    },
  };
}
