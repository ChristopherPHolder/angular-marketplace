// @vitest-environment node
import { CODE, createSignInServer } from '@marketplace/server/testing';
import { sessionRoutes } from './session-routes';

const RUNE = {
  name: 'Rune',
  email: 'rune@example.com',
  password: 'blue kettle song',
};

describe('accountRoutes', () => {
  it('opens an account once the address is proven', async () => {
    const { client } = await visit();

    const asked = await client.post('/api/session/accounts', RUNE);
    const early = await client.post('/api/session', credentials(RUNE));
    const opened = await redeem(client, RUNE.email);

    expect(asked.statusCode).toBe(202);
    expect(early.statusCode).toBe(401);
    expect(opened.statusCode).toBe(201);
    expect((await client.get('/api/session')).json()).toMatchObject({
      name: 'Rune',
      permissions: [],
    });
  });

  it('never says who has an account', async () => {
    const { client } = await visit();
    const post = (email: string) =>
      client.post('/api/session/accounts', { ...RUNE, email });

    const known = await post('ada@example.com');
    const unknown = await post('nobody@example.com');

    expect(known.statusCode).toBe(unknown.statusCode);
    expect(known.json()).toEqual(unknown.json());
    // And hers is as it was.
    expect((await client.signIn('ada@example.com')).statusCode).toBe(201);
  });

  it('wants a password that takes a while to guess', async () => {
    const { client } = await visit();

    const answer = await client.post('/api/session/accounts', {
      ...RUNE,
      password: 'short',
    });

    expect(answer.statusCode).toBe(400);
  });

  it("doesn't fill a mailbox", async () => {
    const { client } = await visit();
    const email = 'ada@example.com';
    for (let sent = 0; sent < 5; sent++) {
      const answer = await client.post('/api/session/codes', { email });
      expect(answer.statusCode).toBe(202);
    }

    const answer = await client.post('/api/session/codes', { email });

    expect(answer.statusCode).toBe(429);
  });

  it('stops somebody who guesses codes', async () => {
    const { client } = await visit();
    const email = 'ada@example.com';
    for (let tries = 0; tries < 5; tries++) {
      expect((await redeem(client, email, '000000')).statusCode).toBe(422);
    }

    expect((await redeem(client, email)).statusCode).toBe(429);
  });

  it('changes a password only after "is it still you?", and ends the rest', async () => {
    const { server, client } = await visit();
    const elsewhere = await server.signedIn('ada');
    await client.signIn('ada@example.com');
    const change = () =>
      client.put('/api/session/password', { password: RUNE.password });

    expect((await change()).statusCode).toBe(403);
    await client.post('/api/session/confirmation', { password: 'demo' });
    expect((await change()).statusCode).toBe(204);

    expect((await elsewhere.get('/api/session')).json()).toBeNull();
    expect((await client.get('/api/session')).json()).toMatchObject({
      name: 'Ada',
    });
    expect((await client.signIn('ada@example.com')).statusCode).toBe(401);
  });

  it('lets somebody who forgot theirs choose a new one after a code', async () => {
    const { client } = await visit();
    await redeem(client, 'ada@example.com');

    const answer = await client.put('/api/session/password', {
      password: RUNE.password,
    });

    expect(answer.statusCode).toBe(204);
  });

  async function visit() {
    const server = await createSignInServer(sessionRoutes);
    const client = server.visitor();
    await client.get('/api/session');
    return { server, client };
  }

  type Client = Awaited<ReturnType<typeof visit>>['client'];

  const redeem = (client: Client, email: string, code = CODE) =>
    client.post('/api/session/codes/redemption', { email, code });
});

const credentials = ({ email, password }: typeof RUNE) => ({ email, password });
