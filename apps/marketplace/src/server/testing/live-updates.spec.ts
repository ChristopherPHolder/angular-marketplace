// @vitest-environment node
import { listingMother } from '@marketplace/entities/listing/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { createTestServer } from './create-test-server';
import { startServerOnPort } from './start-server';

describe('liveRoutes', () => {
  it('tells a seller about an offer the moment it is made', async () => {
    const { server, listen } = await setup();
    const { read } = await listen('ben');
    const ada = await server.signedIn('ada');

    await ada.post('/api/markets/sneakers/offers', { listingId: 'demo:1' });

    await expect.poll(read).toContain('event: notification\n');
    expect(read()).toContain('"topic":"offer.received"');
  });

  it('tells nobody who looks at another market about it', async () => {
    const { server, listen } = await setup();
    const [here, elsewhere] = [
      await listen('ben', 'sneakers'),
      await listen('ben', 'other'),
    ];
    const ada = await server.signedIn('ada');

    await ada.post('/api/markets/sneakers/offers', { listingId: 'demo:1' });

    await expect.poll(here.read).toContain('event: notification\n');
    expect(elsewhere.read()).not.toContain('event:');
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

    await server.close();

    await expect.poll(isOver).toBe(true);
  });

  it('tells every visitor of a market that a lot has a new bid', async () => {
    const { server, listen } = await setup();
    const [here, elsewhere] = [
      await listen('nobody', 'sneakers'),
      await listen('nobody', 'other'),
    ];
    const ada = await server.signedIn('ada');

    await ada.post('/api/markets/sneakers/bids', {
      listingId: 'demo:1',
      amount: { amount: 90, currency: 'EUR' },
    });

    await expect.poll(here.read).toContain('event: changed\n');
    expect(here.read()).toContain('"kind":"bid"');
    // Only which one: who bid, and how much, is up to the page to ask.
    expect(here.read()).not.toContain('amount');
    expect(elsewhere.read()).not.toContain('changed');
  });

  it('tells nobody else about an offer', async () => {
    const { server, listen } = await setup();
    const visitor = await listen('nobody', 'sneakers');
    const { read } = await listen('ben', 'sneakers');
    const ada = await server.signedIn('ada');

    await ada.post('/api/markets/sneakers/offers', { listingId: 'demo:1' });

    await expect.poll(read).toContain('"kind":"offer"');
    expect(visitor.read()).not.toContain('offer');
  });

  it('asks visitors who look at no market not to come back', async () => {
    const { server } = await setup();

    expect((await server.visitor().get('/api/events')).statusCode).toBe(204);
  });
});

/** Over a real connection, which somebody can close. */
async function setup() {
  const server = await createTestServer(
    {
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
        bid: [],
      },
    },
    startServerOnPort,
  );

  return {
    server,
    listen: async (name: 'ada' | 'ben' | 'nobody', market?: string) => {
      const client =
        name === 'nobody' ? server.visitor() : await server.signedIn(name);
      const address = new URL('/api/events', 'http://localhost');
      if (market) address.searchParams.set('market', market);
      const cookie = `session=${client.cookies['session']}`;
      const response = await server.fetch(
        new Request(address, { headers: { cookie } }),
      );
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
