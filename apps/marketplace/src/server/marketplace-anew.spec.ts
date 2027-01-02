// @vitest-environment node
import {
  DEMO_PASSWORD,
  DEMO_PEOPLE,
} from '@marketplace/sources/demo/authentication';
import { Client, ask } from '@marketplace/server/http/testing';
import { markets } from '@marketplace/server/markets';
import { codeAt, periodOf } from '@marketplace/server/sign-in';
import { memoryDatabase } from '@marketplace/server/storage';
import { marketplaceAnew } from './marketplace-anew';
import { optionsFor } from './marketplace-for';

const [, seller, staff] = DEMO_PEOPLE;
const FIRST_DAY = new Date('2026-12-01T08:00:00Z');

/** A server that is built for every request, as on Cloudflare. */
const serverOn = (database = memoryDatabase()) => ({
  fetch: marketplaceAnew({
    database,
    markets: markets.map(({ configuration }) => configuration.market),
    optionsFor: (storage) =>
      optionsFor(
        {
          isDemo: true,
          isLively: false,
          admin: undefined,
          sessions: {
            length: undefined,
            idle: undefined,
            agentsForShared: true,
          },
          markets: undefined,
          marketsFolder: undefined,
        },
        markets,
        { storage, firstDay: FIRST_DAY },
      ),
  }),
});

const browser = (server = serverOn()) =>
  new Client(server, { 'x-market': 'solestead' });

const SECOND_STEP = '/api/session/second-step';
const ADA = {
  name: 'Ada',
  email: 'ada@example.com',
  password: 'correct horse battery',
};

/**
 * Asks for an account and says the code, which the demo shows instead of
 * sending it. The people of the demo take any password and are never asked for
 * a second step, so whoever tests those needs an account of their own.
 */
async function openAccount(client: Client) {
  await client.get('/api/session');
  const { code } = (await client.post('/api/session/accounts', ADA)).json();
  return client.post('/api/session/codes/redemption', {
    email: ADA.email,
    code,
  });
}

describe(marketplaceAnew, () => {
  it('knows who is signed in with the next request', async () => {
    const client = browser();

    await client.signIn(staff.email, DEMO_PASSWORD);

    expect((await client.get('/api/session')).json()).toMatchObject({
      name: staff.name,
    });
  });

  it('keeps a market that was opened, and what a seller set up', async () => {
    const database = memoryDatabase();
    const client = browser(serverOn(database));
    await client.signIn(staff.email, DEMO_PASSWORD);
    const opened = await client.post('/api/markets', {
      market: 'boats',
      name: 'Boats',
      description: 'Boats and what belongs to them.',
      language: 'en',
      currency: 'CHF',
      preset: 'magazine',
      like: 'solestead',
    });
    expect(opened.statusCode).toBe(201);
    await client.post('/api/markets/boats/opening', { revision: 1 });

    // Another Worker, which has never seen any of it.
    const other = browser(serverOn(database));

    expect(
      (await other.get('/api/markets/boats/configuration')).json(),
    ).toMatchObject({ currency: 'CHF' });
  });

  it('lets an agent go on where its last request ended', async () => {
    const server = serverOn();
    const client = browser(server);
    await client.signIn(staff.email, DEMO_PASSWORD);
    const { key } = (await client.post('/api/session/devices/agents')).json();
    const call = async (name: string, given: object) => {
      const version = '2026-07-28';
      const answer = await ask(server, {
        method: 'POST',
        url: '/api/mcp',
        headers: {
          authorization: `Bearer ${key}`,
          accept: 'application/json, text/event-stream',
          'mcp-protocol-version': version,
          'mcp-method': 'tools/call',
          'mcp-name': name,
        },
        payload: {
          jsonrpc: '2.0',
          id: 1,
          method: 'tools/call',
          params: {
            name,
            arguments: given,
            _meta: {
              'io.modelcontextprotocol/protocolVersion': version,
              'io.modelcontextprotocol/clientCapabilities': {},
            },
          },
        },
      });
      return answer.json().result.structuredContent;
    };

    await call('create_market', {
      market: 'boats',
      name: 'Boats',
      description: 'Boats and what belongs to them.',
      language: 'en',
      currency: 'EUR',
      preset: 'magazine',
      like: 'solestead',
    });
    await call('change_market', {
      market: 'boats',
      revision: 1,
      changes: { name: 'Old boats' },
    });
    const opened = await call('publish_market', {
      market: 'boats',
      revision: 2,
    });

    expect(opened).toMatchObject({ isOpen: true, name: 'Old boats' });
    const found = await browser(server).get('/api/markets/boats/configuration');
    expect(found.json()).toMatchObject({ name: 'Old boats' });
  });

  it('finds a listing the way its seller left it', async () => {
    const client = browser();
    await client.signIn(seller.email, DEMO_PASSWORD);
    const listings = '/api/markets/solestead/listings';
    const {
      items: [mine],
    } = (
      await client.get(`${listings}?filter.sellerId=${seller.sellerId}`)
    ).json();

    const changed = await client.put(`${listings}/${mine.id}`, {
      title: 'Worn once, in the rain',
    });

    expect(changed.statusCode).toBe(200);
    expect((await client.get(`${listings}/${mine.id}`)).json()).toMatchObject({
      title: 'Worn once, in the rain',
    });
  });

  it('keeps what was counted, without waiting for a clock', async () => {
    const database = memoryDatabase();
    const client = browser(serverOn(database));

    // As a browser sends a beacon.
    const { statusCode } = await client.ask({
      method: 'POST',
      url: '/api/markets/solestead/tracking',
      headers: { 'content-type': 'text/plain;charset=UTF-8' },
      payload: JSON.stringify({
        from: 'direct',
        events: [{ type: 'page-view', path: '/solestead' }],
      }),
    });

    expect(statusCode).toBe(204);
    const kept = await database.read({ names: ['solestead/traffic'] });
    expect(kept.map(({ value }) => JSON.parse(value ?? ''))).toContainEqual(
      expect.objectContaining({ metric: 'visitors', count: 1 }),
    );
  });

  it('opens an account with the code that went out a request earlier', async () => {
    const client = browser();

    const opened = await openAccount(client);

    expect(opened.statusCode).toBe(201);
    expect((await client.get('/api/session')).json()).toMatchObject({
      name: ADA.name,
    });
  });

  it('asks for the second step after the password, and takes it with the next request', async () => {
    const server = serverOn();
    const ada = browser(server);
    await openAccount(ada);
    const { key } = (await ada.post(`${SECOND_STEP}/key`)).json();
    const turnedOn = await ada.put(SECOND_STEP, {
      code: codeAt(key, periodOf(Date.now())),
    });
    const [recoveryCode] = turnedOn.json().recoveryCodes;
    const phone = browser(server);

    const half = await phone.signIn(ADA.email, ADA.password);
    const between = await phone.get('/api/session');
    const whole = await phone.post(SECOND_STEP, { code: recoveryCode });

    expect(half.json()).toEqual({ needs: 'code' });
    expect(between.json()).toBeNull();
    expect(whole.statusCode).toBe(201);
    expect((await phone.get('/api/session')).json()).toMatchObject({
      name: ADA.name,
    });
  });

  it('stops whoever guesses a password too often', async () => {
    const server = serverOn();
    await openAccount(browser(server));
    const stranger = browser(server);
    await stranger.get('/api/session');
    const guess = (password: string) =>
      stranger.post('/api/session', { email: ADA.email, password });

    for (let guesses = 0; guesses < 5; guesses++) {
      expect((await guess('not the password')).statusCode).toBe(401);
    }

    expect((await guess(ADA.password)).statusCode).toBe(429);
  });

  it('answers the same from the start as a server that stays', async () => {
    const client = browser();

    const first = (await client.get('/api/markets/solestead/listings')).json();
    const again = (await client.get('/api/markets/solestead/listings')).json();

    expect(first.items.length).toBeGreaterThan(10);
    expect(again).toEqual(first);
  });
});
