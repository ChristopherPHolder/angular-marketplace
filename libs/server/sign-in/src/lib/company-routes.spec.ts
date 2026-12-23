// @vitest-environment node
import { createSignInServer } from '@marketplace/server/testing';
import { sessionRoutes } from './session-routes';

const COMPANIES = '/api/session/companies';

describe('companyRoutes', () => {
  it('says for whom somebody can act, and for whom they do', async () => {
    const ben = await (await createSignInServer(sessionRoutes)).signedIn('ben');

    expect((await ben.get(COMPANIES)).json()).toMatchObject([
      { name: 'Kicks & Co', isCurrent: true },
      { name: 'Other & Sons', isCurrent: false },
    ]);
  });

  it('gives only the rights somebody has there, in a new session', async () => {
    const ben = await (await createSignInServer(sessionRoutes)).signedIn('ben');
    const before = ben.cookies['session'];

    const there = await act(ben, 'demo:other');
    expect(there.json()).toMatchObject({
      organization: 'Other & Sons',
      permissions: [],
    });
    expect(ben.cookies['session']).not.toBe(before);

    const privately = await act(ben, null);
    expect(privately.json()).not.toHaveProperty('organization');
  });

  it('refuses a company somebody has nothing to do with', async () => {
    const server = await createSignInServer(sessionRoutes);
    const ada = await server.signedIn('ada');

    expect((await act(ada, 'demo:kicks')).statusCode).toBe(404);
    expect((await ada.get('/api/session')).json()).toMatchObject({
      name: 'Ada',
    });
  });

  const act = (
    client: Awaited<
      ReturnType<Awaited<ReturnType<typeof createSignInServer>>['signedIn']>
    >,
    id: string | null,
  ) => client.put(`${COMPANIES}/current`, { id });
});
