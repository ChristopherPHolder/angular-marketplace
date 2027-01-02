// @vitest-environment node
import { createSignInServer } from '@marketplace/server/testing';
import { sessionRoutes } from './session-routes';
import { Sessions, readDevice } from '@marketplace/server/session';

const DEVICES = '/api/session/devices';

describe('deviceRoutes', () => {
  it('shows only their own, and which one this is', async () => {
    const { server, here } = await createTwo();
    await server.signedIn('ben');

    const devices = (await here.get(DEVICES)).json();

    expect(devices).toHaveLength(2);
    expect(
      devices.filter(({ isThisOne }: { isThisOne: boolean }) => isThisOne),
    ).toHaveLength(1);
    // With the id of a session, somebody could take it over.
    expect(JSON.stringify(devices)).not.toContain(here.cookies['session']);
  });

  it('ends one from somewhere else', async () => {
    const { here, there } = await createTwo();
    const other = (await here.get(DEVICES))
      .json()
      .find(({ isThisOne }: { isThisOne: boolean }) => !isThisOne);

    await here.delete(`${DEVICES}/${other.id}`);

    expect((await there.get('/api/session')).json()).toBeNull();
    expect((await here.get('/api/session')).json()).not.toBeNull();
  });

  it('ends all the others at once', async () => {
    const { here, there } = await createTwo();

    await here.delete(DEVICES);

    expect((await there.get('/api/session')).json()).toBeNull();
    expect((await here.get(DEVICES)).json()).toHaveLength(1);
  });

  it('gives a program a key that no browser gets in with', async () => {
    const { server, here } = await createTwo();

    const made = await here.post(`${DEVICES}/agents`);

    expect(made.statusCode).toBe(201);
    const { key } = made.json();
    const agent = (await here.get(DEVICES))
      .json()
      .find(({ kind }: { kind: string }) => kind === 'agent');
    expect(agent).toMatchObject({ isThisOne: false });
    const browser = server.visitor();
    browser.cookies['session'] = key;
    expect((await browser.get('/api/session')).json()).toBeNull();

    await here.delete(`${DEVICES}/${agent.id}`);

    const found = server.run(
      Sessions.use((sessions) => sessions.findForAgent(key)),
    );
    await expect(found).resolves.toBeUndefined();
  });

  it('keeps people apart who share an account', async () => {
    const server = await createSignInServer(sessionRoutes, undefined, {
      agentsForShared: true,
    });
    const [one, other] = [
      await server.signedIn('fay'),
      await server.signedIn('fay'),
    ];

    await other.post(`${DEVICES}/agents`);

    expect((await one.get(DEVICES)).json()).toHaveLength(1);
    // Or nobody could take the key away again.
    expect((await other.get(DEVICES)).json()).toHaveLength(2);
    await one.delete(DEVICES);

    expect((await other.get('/api/session')).json()).not.toBeNull();
  });

  it('makes no key for an account that anybody can use', async () => {
    const server = await createSignInServer(sessionRoutes);
    const fay = await server.signedIn('fay');

    const answer = await fay.post(`${DEVICES}/agents`);

    expect(answer.statusCode).toBe(403);
    expect((await fay.get(DEVICES)).json()).toHaveLength(1);
  });

  it("can't end what belongs to somebody else", async () => {
    const { server, here } = await createTwo();
    const ben = await server.signedIn('ben');
    const [his] = (await ben.get(DEVICES)).json();

    const answer = await here.delete(`${DEVICES}/${his.id}`);

    expect(answer.statusCode).toBe(404);
    expect((await ben.get('/api/session')).json()).not.toBeNull();
  });

  async function createTwo() {
    const server = await createSignInServer(sessionRoutes);
    const here = await server.signedIn('ada');
    const there = await server.signedIn('ada');
    return { server, here, there };
  }
});

describe(readDevice, () => {
  const APPLE = 'AppleWebKit/605.1.15 (KHTML, like Gecko)';

  it.each([
    [
      `Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) ${APPLE} Version/19.0 Mobile/15E148 Safari/604.1`,
      { browser: 'Safari', system: 'iPhone', kind: 'phone' },
    ],
    [
      `Mozilla/5.0 (Windows NT 10.0; Win64; x64) ${APPLE} Chrome/140.0 Safari/537.36 Edg/140.0`,
      { browser: 'Edge', system: 'Windows', kind: 'computer' },
    ],
    [
      `Mozilla/5.0 (Linux; Android 16; Pixel) ${APPLE} Chrome/140.0 Mobile Safari/537.36`,
      { browser: 'Chrome', system: 'Android', kind: 'phone' },
    ],
    ['curl/8', { browser: '', system: '', kind: 'computer' }],
  ])('recognizes %s', (userAgent, device) => {
    expect(readDevice(userAgent)).toEqual(device);
  });
});
