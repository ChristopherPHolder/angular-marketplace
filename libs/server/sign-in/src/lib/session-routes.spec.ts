// @vitest-environment node
import { createSignInServer } from '@marketplace/server/testing';
import { sessionRoutes } from './session-routes';

describe('sessionRoutes', () => {
  it('knows somebody from signing in until signing out', async () => {
    const client = (await createSignInServer(sessionRoutes)).visitor();
    expect((await client.get('/api/session')).json()).toBeNull();

    const signedIn = await client.signIn('ada@example.com');
    expect(signedIn.statusCode).toBe(201);
    expect((await client.get('/api/session')).json()).toMatchObject({
      name: 'Ada',
      permissions: [],
    });

    expect((await client.delete('/api/session')).statusCode).toBe(204);
    expect((await client.get('/api/session')).json()).toBeNull();
  });

  it('keeps what the provider gave us to itself', async () => {
    const client = (await createSignInServer(sessionRoutes)).visitor();

    const { body } = await client.signIn('ada@example.com');

    expect(body).not.toContain('refresh-token');
  });

  it('keeps somebody as long as they and the market want', async () => {
    const server = await createSignInServer(sessionRoutes, {
      'account/access': { rememberDays: 14 },
    });
    const ageFor = async (remember?: boolean) => {
      const client = server.visitor();
      await client.get('/api/session');
      const { cookies } = await client.post('/api/session', {
        email: 'ada@example.com',
        password: 'demo',
        remember,
      });
      return cookies.find(({ name }) => name === 'session')?.maxAge;
    };

    expect(await ageFor(true)).toBe(14 * 24 * 60 * 60);
    // Gone when the browser closes.
    expect(await ageFor(false)).toBeUndefined();
    expect(await ageFor()).toBe(12 * 60 * 60);
  });

  it('decides itself how long, whatever a browser asks for', async () => {
    const client = (await createSignInServer(sessionRoutes)).visitor();
    await client.get('/api/session');

    const { cookies } = await client.post('/api/session', {
      email: 'ada@example.com',
      password: 'demo',
      remember: true,
    });

    expect(cookies.find(({ name }) => name === 'session')?.maxAge).toBe(
      12 * 60 * 60,
    );
  });

  it('gives a session that scripts and other sites get nothing out of', async () => {
    const client = (await createSignInServer(sessionRoutes)).visitor();

    const { cookies } = await client.signIn('ada@example.com');

    expect(cookies).toMatchObject([
      { name: 'session', httpOnly: true, sameSite: 'Lax', path: '/' },
    ]);
  });

  it('starts a new session, even for somebody who has one', async () => {
    const client = (await createSignInServer(sessionRoutes)).visitor();
    await client.signIn('ada@example.com');
    const before = client.cookies['session'];

    await client.signIn('ada@example.com');
    const after = client.cookies['session'];
    client.cookies['session'] = before;

    expect(after).not.toBe(before);
    expect((await client.get('/api/session')).json()).toBeNull();
  });

  it('takes the first write of a visit with the token it just gave', async () => {
    const { app } = await createSignInServer(sessionRoutes);
    const payload = { email: 'ada@example.com', password: 'demo' };

    const without = await app.inject({
      method: 'POST',
      url: '/api/session',
      payload,
    });
    const visit = await app.inject({ url: '/api/session' });
    const token = visit.cookies.find(({ name }) => name === 'XSRF-TOKEN');
    const withToken = await app.inject({
      method: 'POST',
      url: '/api/session',
      cookies: { 'XSRF-TOKEN': token?.value ?? '' },
      headers: { 'x-xsrf-token': token?.value },
      payload,
    });

    expect(without.statusCode).toBe(403);
    expect(withToken.statusCode).toBe(201);
    // The app has to be able to read it, or it can't send it back.
    expect(token?.httpOnly).toBeFalsy();
  });

  it('refuses a write from another site', async () => {
    const { app } = await createSignInServer(sessionRoutes);

    const answer = await app.inject({
      method: 'POST',
      url: '/api/session',
      cookies: { 'XSRF-TOKEN': 'ours' },
      headers: { 'x-xsrf-token': 'guessed' },
      payload: { email: 'ada@example.com', password: 'demo' },
    });

    expect(answer.statusCode).toBe(403);
    expect(answer.cookies).toEqual([]);
  });

  it('stops somebody who keeps guessing', async () => {
    const client = (await createSignInServer(sessionRoutes)).visitor();
    for (let tries = 0; tries < 5; tries++) {
      const answer = await client.signIn('ada@example.com', 'guess');
      expect(answer.statusCode).toBe(401);
    }

    expect((await client.signIn('ada@example.com')).statusCode).toBe(429);
    expect((await client.signIn('ben@example.com')).statusCode).toBe(201);
  });

  it('asks for the password again before something sensitive', async () => {
    const server = await createSignInServer(sessionRoutes);
    const ada = await server.signedIn('ada');
    const url = '/api/session/confirmation';

    const wrong = await ada.post(url, { password: 'guess' });
    const right = await ada.post(url, { password: 'demo' });

    expect(wrong.statusCode).toBe(422);
    expect(Date.parse(right.json().until)).toBeGreaterThan(Date.now());
    const stranger = server.visitor();
    await stranger.get('/api/session');
    expect((await stranger.post(url, { password: 'demo' })).statusCode).toBe(
      401,
    );
  });
});
