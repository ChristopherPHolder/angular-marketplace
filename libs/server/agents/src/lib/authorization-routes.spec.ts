// @vitest-environment node
import { Layer } from 'effect';
import {
  askTools,
  letIn,
  startConnecting,
} from '@marketplace/server/http/testing';
import { LiveHub } from '@marketplace/server/live';
import { MediaStore } from '@marketplace/server/media';
import { Name, createSignInServer } from '@marketplace/server/testing';
// Where somebody sees who works for them, and ends it.
import { sessionRoutes } from '@marketplace/server/sign-in';
import type { SessionLimits } from '@marketplace/server/session';
import { agentRoutes } from './agent-routes';

const DEVICES = '/api/session/devices';
const CONNECTIONS = '/api/connections';

const createTestServer = (sessions?: SessionLimits) =>
  createSignInServer(
    Layer.mergeAll(agentRoutes, sessionRoutes).pipe(
      Layer.provide([LiveHub.layer, MediaStore.layer()]),
    ),
    undefined,
    sessions,
  );

type Server = Awaited<ReturnType<typeof createTestServer>>;

const agentsOf = async (person: Awaited<ReturnType<Server['signedIn']>>) => {
  const devices: readonly { id: string; kind: string; browser: string }[] = (
    await person.get(DEVICES)
  ).json();
  return devices.filter(({ kind }) => kind === 'agent');
};

describe('authorizationRoutes', () => {
  it('lets a program in that knew nothing but the address', async () => {
    const server = await createTestServer();
    const elif = await server.signedIn('elif');
    const { page, asking, finish } = await startConnecting(server, 'Helper');

    expect(page.pathname).toBe('/connect');
    const look = await elif.post(`${CONNECTIONS}/look`, { asking });
    expect(look.json()).toEqual({
      name: 'Helper',
      returnsTo: '127.0.0.1:33418',
      worksForDemoPeople: false,
    });
    const { goTo } = (
      await elif.post(CONNECTIONS, { asking, isAllowed: true })
    ).json();
    const agent = await finish(goTo);

    expect((await agent.call('list_presets')).isRefused).toBe(false);
    expect(await agentsOf(elif)).toMatchObject([{ browser: 'Helper' }]);
    // The same answer is worth nothing a second time.
    expect((await finish(goTo)).tokens.access_token).toBeUndefined();
  });

  it('ends everything once they take the access away', async () => {
    const server = await createTestServer();
    const elif = await server.signedIn('elif');
    const agent = await letIn(server, elif);
    expect((await agent.refresh()).statusCode).toBe(200);
    expect((await agent.call('list_presets')).status).toBe(200);
    const [{ id }] = await agentsOf(elif);

    await elif.delete(`${DEVICES}/${id}`);

    expect((await agent.call('list_presets')).status).toBe(401);
    expect((await agent.refresh()).statusCode).toBe(400);
  });

  it('tells the program when they say no', async () => {
    const server = await createTestServer();
    const elif = await server.signedIn('elif');
    const { asking } = await startConnecting(server);

    const { goTo } = (
      await elif.post(CONNECTIONS, { asking, isAllowed: false })
    ).json();

    expect(new URL(goTo).searchParams.get('error')).toBe('access_denied');
    expect(await agentsOf(elif)).toEqual([]);
  });

  it.each<[string, Name | undefined, number]>([
    ['nobody who isn’t signed in', undefined, 401],
    ['nobody who shares their account', 'fay', 403],
  ])('takes a yes from %s', async (_, name, status) => {
    const server = await createTestServer();
    const person = name
      ? await server.signedIn(name)
      : await createVisitor(server);
    const { asking } = await startConnecting(server);

    const answer = await person.post(CONNECTIONS, { asking, isAllowed: true });

    expect(answer.statusCode).toBe(status);
  });

  it('shows an agent of a shared account only where it was let in', async () => {
    const server = await createTestServer({ agentsForShared: true });
    const [one, other] = [
      await server.signedIn('fay'),
      await server.signedIn('fay'),
    ];

    await letIn(server, other);

    expect(await agentsOf(one)).toEqual([]);
    // Or nobody could take the access away again.
    expect(await agentsOf(other)).toHaveLength(1);
  });

  it('answers no question that somebody else made up', async () => {
    const server = await createTestServer();
    const elif = await server.signedIn('elif');
    const { asking } = await startConnecting(server);
    const changed = asking.replace('33418', '33419');

    const answer = await elif.post(CONNECTIONS, {
      asking: changed,
      isAllowed: true,
    });

    expect(answer.statusCode).toBe(400);
    expect(await agentsOf(elif)).toEqual([]);
  });

  it('lets the page of whoever is signed in use the same tools, and no other site', async () => {
    const server = await createTestServer();
    const elif = await server.signedIn('elif');
    const cookie = Object.entries(elif.cookies)
      .map(([name, value]) => `${name}=${value}`)
      .join('; ');
    const token = elif.cookies['XSRF-TOKEN'];
    const call = (headers: Readonly<Record<string, string>>) =>
      askTools(server, { tool: 'list_presets', headers });

    const fromThePage = await call({
      cookie,
      'x-xsrf-token': token,
      origin: 'http://localhost',
    });

    expect(fromThePage.isRefused).toBe(false);
    const elsewhere = { cookie, origin: 'https://elsewhere.invalid' };
    expect((await call(elsewhere)).status).toBe(403);
    // What a browser holds is no token of a program.
    const session = elif.cookies['session'];
    expect((await call({ authorization: `Bearer ${session}` })).status).toBe(
      401,
    );
  });
});

/** Has a page open, and is nobody yet. */
async function createVisitor(server: Server) {
  const visitor = server.visitor();
  await visitor.get('/api/session');
  return visitor;
}
