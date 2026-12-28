// @vitest-environment node
import { Duration, Effect, Layer } from 'effect';
import { StaysUp } from '@marketplace/server/http';
import { configurationRoutes } from '@marketplace/server/publishing';
import { Sessions } from '@marketplace/server/session';
import { Name, createMarketServer, people } from '@marketplace/server/testing';
import { AGENTS_ADDRESS, agentRoutes } from './agent-routes';

const NOW = '2026-07-28';
const BOATS = {
  market: 'boats',
  name: 'Boats',
  description: 'Boats and what belongs to them.',
  language: 'de',
  currency: 'CHF',
  preset: 'magazine',
  like: 'homes',
};

type Server = Awaited<ReturnType<typeof createTestServer>>;

const createTestServer = (staysUp = true) =>
  createMarketServer(
    Layer.mergeAll(agentRoutes, configurationRoutes).pipe(
      Layer.provide(Layer.succeed(StaysUp, staysUp)),
    ),
  );

/** What a program sends that has no conversation with the server. */
const post = (
  server: Server,
  key: string | undefined,
  body: object,
  headers: Readonly<Record<string, string>> = {},
) =>
  server.fetch(
    new Request(`http://localhost${AGENTS_ADDRESS}`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        accept: 'application/json, text/event-stream',
        ...(key && { authorization: `Bearer ${key}` }),
        ...headers,
      },
      body: JSON.stringify(body),
    }),
  );

/** A program with a key of one of the people. */
async function agentOf(server: Server, name: Name) {
  const { key } = await server.run(
    Sessions.use((sessions) =>
      Effect.flatMap(sessions.open(people[name], 'sneakers'), ({ session }) =>
        sessions.openForAgent(session, Duration.days(1)),
      ),
    ),
  );
  return {
    key,
    call: async (tool: string, given: object = {}) => {
      const answer = await post(
        server,
        key,
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'tools/call',
          params: {
            name: tool,
            arguments: given,
            _meta: {
              'io.modelcontextprotocol/protocolVersion': NOW,
              'io.modelcontextprotocol/clientCapabilities': {},
            },
          },
        },
        {
          'mcp-protocol-version': NOW,
          'mcp-method': 'tools/call',
          'mcp-name': tool,
        },
      );
      const { result } = await answer.json();
      return {
        isRefused: result.isError as boolean,
        said: result.content[0]?.text as string,
        // Tests look into answers without a type for each of them.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        answer: result.structuredContent as any,
      };
    },
  };
}

describe('agentRoutes', () => {
  it('sets up a market and opens it, in the name of whoever made the key', async () => {
    const server = await createTestServer();
    const agent = await agentOf(server, 'elif');

    const started = await agent.call('create_market', BOATS);

    expect(started.answer).toMatchObject({
      market: 'boats',
      isOpen: false,
      revision: 1,
      page: 'http://localhost/boats/studio/markets/set-up',
    });
    const closed = await server
      .visitor()
      .get('/api/markets/boats/configuration');
    expect(closed.statusCode).toBe(404);

    const changed = await agent.call('change_market', {
      market: 'boats',
      revision: 1,
      changes: { name: 'Old boats' },
    });

    expect(changed.answer).toMatchObject({
      revision: 2,
      changed: ['name'],
      sections: { name: 'Old boats' },
    });

    const opened = await agent.call('publish_market', {
      market: 'boats',
      revision: 2,
    });

    expect(opened.answer).toMatchObject({ isOpen: true, changed: [] });
    const open = await server.visitor().get('/api/markets/boats/configuration');
    expect(open.json()).toMatchObject({ name: 'Old boats' });
    const { answer } = await agent.call('list_markets');
    expect(answer.markets).toContainEqual(
      expect.objectContaining({ market: 'boats', isOpen: true }),
    );
  });

  it('lets nobody in without a key, and not with what a browser holds', async () => {
    const server = await createTestServer();
    const browser = await server.signedIn('elif');
    const agent = await agentOf(server, 'elif');

    for (const key of [undefined, 'made-up', browser.cookies['session']]) {
      const answer = await post(server, key, {});
      expect(answer.status).toBe(401);
    }
    // Another site could make a browser ask, but never with the key.
    const fromASite = await post(
      server,
      agent.key,
      {},
      { origin: 'https://example.com' },
    );
    expect(fromASite.status).toBe(403);
  });

  it('does no more than its person may', async () => {
    const server = await createTestServer();
    await (await agentOf(server, 'elif')).call('create_market', BOATS);
    const agent = await agentOf(server, 'ada');

    const started = await agent.call('create_market', {
      ...BOATS,
      market: 'more-boats',
    });
    const read = await agent.call('get_market', { market: 'boats' });
    const { answer } = await agent.call('list_markets');

    expect(started).toMatchObject({
      isRefused: true,
      said: "You don't have access to this",
    });
    expect(read.isRefused).toBe(true);
    expect(answer.markets).toHaveLength(2);
  });

  it('says what keeps a change from being saved', async () => {
    const agent = await agentOf(await createTestServer(), 'elif');

    const unreadable = await agent.call('change_market', {
      market: 'sneakers',
      revision: 1,
      changes: { name: '' },
    });
    await agent.call('change_market', {
      market: 'sneakers',
      revision: 1,
      changes: { name: 'New sneakers' },
    });
    const late = await agent.call('change_market', {
      market: 'sneakers',
      revision: 1,
      changes: { name: 'Newer sneakers' },
    });

    expect(unreadable.isRefused).toBe(true);
    expect(unreadable.said).toContain('["changes"]["name"]');
    expect(late.isRefused).toBe(true);
    const { answer } = await agent.call('get_market', {
      market: 'sneakers',
      sections: ['name'],
    });
    expect(answer).toMatchObject({
      revision: 2,
      sections: { name: 'New sneakers' },
    });
  });

  it('keeps a conversation with a program that wants one', async () => {
    const server = await createTestServer();
    const { key } = await agentOf(server, 'elif');
    const before = '2025-06-18';

    const begun = await post(server, key, {
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: {
        protocolVersion: before,
        capabilities: {},
        clientInfo: { name: 'a program', version: '1' },
      },
    });
    const conversation = {
      'mcp-session-id': begun.headers.get('mcp-session-id') ?? '',
      'mcp-protocol-version': before,
    };
    const called = await post(
      server,
      key,
      {
        jsonrpc: '2.0',
        id: 2,
        method: 'tools/call',
        params: { name: 'get_market', arguments: { market: 'homes' } },
      },
      conversation,
    );

    const { result } = await called.json();
    expect(result.structuredContent).toMatchObject({ market: 'homes' });
  });

  it('answers where the server is gone after every request', async () => {
    const server = await createTestServer(false);
    const agent = await agentOf(server, 'elif');

    const { answer } = await agent.call('list_presets');

    expect(answer.presets.length).toBeGreaterThan(0);
  });
});
