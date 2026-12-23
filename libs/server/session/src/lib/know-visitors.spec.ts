// @vitest-environment node
import fastify from 'fastify';
import { sendError } from '@marketplace/server/http';
import { knowVisitors } from './know-visitors';
import { SESSION_LENGTH, SessionStore } from './session-store';
import { requirePermission, signedInOnly } from './visitor';

const XSRF = { 'x-xsrf-token': 'token' };

describe(knowVisitors, () => {
  it('knows who is asking from their session, and for as long as it lasts', async () => {
    const { app, cookies, clock } = await createServer();

    const answer = await app.inject({ url: '/me', cookies });
    expect(answer.json()).toEqual({ name: 'Ada' });
    expect(answer.headers['cache-control']).toBe('no-store');

    clock.now += SESSION_LENGTH;
    expect((await app.inject({ url: '/me', cookies })).statusCode).toBe(401);
  });

  it('refuses a session nobody opened', async () => {
    const { app } = await createServer();

    const answer = await app.inject({ url: '/me', cookies: { session: 'x' } });

    expect(answer.statusCode).toBe(401);
  });

  it('refuses to write without the token only our pages can read', async () => {
    const { app, cookies } = await createServer();
    const write = { method: 'POST', url: '/orders', cookies } as const;

    expect((await app.inject(write)).statusCode).toBe(403);
    expect((await app.inject({ ...write, headers: XSRF })).statusCode).toBe(
      200,
    );
  });

  it('refuses a permission somebody does not have', async () => {
    const { app, cookies } = await createServer();

    expect((await app.inject({ url: '/orders', cookies })).statusCode).toBe(
      200,
    );
    expect((await app.inject({ url: '/payouts', cookies })).statusCode).toBe(
      403,
    );
    expect((await app.inject('/payouts')).statusCode).toBe(401);
  });

  async function createServer() {
    const clock = { now: 0 };
    const sessions = new SessionStore(() => clock.now);
    const app = fastify();
    app.setErrorHandler(sendError);
    await knowVisitors(app, sessions);
    app.get('/me', { onRequest: signedInOnly }, async ({ visitor }) => ({
      name: visitor.user?.name,
    }));
    for (const what of ['orders', 'payouts']) {
      const onRequest = async ({
        visitor,
      }: Parameters<typeof signedInOnly>[0]) =>
        requirePermission(visitor, `selling.${what}.view`);
      app.get(`/${what}`, { onRequest }, async () => []);
    }
    app.post('/orders', async () => ({}));
    const ada = {
      id: 'demo:ada',
      name: 'Ada',
      permissions: ['selling.orders.view'],
    };
    const { token: id } = sessions.open(ada, 'sneakers');
    return { app, clock, cookies: { session: id, 'XSRF-TOKEN': 'token' } };
  }
});
