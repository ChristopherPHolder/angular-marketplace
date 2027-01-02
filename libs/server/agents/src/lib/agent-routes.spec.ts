// @vitest-environment node
import { Layer } from 'effect';
import { LiveHub } from '@marketplace/server/live';
import { MediaStore, mediaRoutes } from '@marketplace/server/media';
import { StaysUp } from '@marketplace/server/http';
import { configurationRoutes } from '@marketplace/server/publishing';
import { ask, letIn } from '@marketplace/server/http/testing';
import { Name, createMarketServer } from '@marketplace/server/testing';
import { AGENTS_ADDRESS } from './addresses';
import { agentRoutes } from './agent-routes';

const BOATS = {
  market: 'boats',
  name: 'Boats',
  description: 'Boats and what belongs to them.',
  language: 'de',
  currency: 'CHF',
  preset: 'magazine',
  like: 'homes',
};

/** Two by three pixels, or at least it says so. */
const PICTURE = Buffer.alloc(100);
PICTURE.write('\x89PNG\r\n\x1a\n', 0, 'latin1');
PICTURE.writeUInt32BE(2, 16);
PICTURE.writeUInt32BE(3, 20);

type Server = Awaited<ReturnType<typeof createTestServer>>;

const createTestServer = () =>
  createMarketServer(
    Layer.mergeAll(agentRoutes, configurationRoutes, mediaRoutes).pipe(
      Layer.provide(Layer.succeed(StaysUp, true)),
      Layer.provide([LiveHub.layer, MediaStore.layer()]),
    ),
  );

/** A program that works for one of the people. */
const agentOf = async (server: Server, name: Name) =>
  letIn(server, await server.signedIn(name));

describe('agentRoutes', () => {
  it('sets up a market and opens it, in the name of whoever let it in', async () => {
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

  it('waits for a picture that the person drops, and gets it once it is there', async () => {
    const server = await createTestServer();
    const agent = await agentOf(server, 'ada');

    const { upload } = (await agent.call('add_picture')).answer;
    const early = await agent.call('add_picture', { upload: upload.upload });
    const sent = await server.visitor().ask({
      method: 'PUT',
      url: new URL(upload.sendTo).pathname,
      headers: { 'content-type': 'image/png' },
      payload: PICTURE,
    });
    const { picture } = (
      await agent.call('add_picture', { upload: upload.upload, alt: 'A leaf' })
    ).answer;

    expect(upload.page).toBe(
      `http://localhost/add-picture?upload=${upload.upload}`,
    );
    expect(early).toMatchObject({
      isRefused: true,
      said: 'The file isn’t here yet',
    });
    expect(sent.statusCode).toBe(204);
    expect(picture).toMatchObject({ alt: 'A leaf', width: 2, height: 3 });
    const shown = await server.visitor().get(picture.src);
    expect(shown.headers['content-type']).toBe('image/png');
  });

  it('gets no picture from our own network', async () => {
    const agent = await agentOf(await createTestServer(), 'ada');

    const answers = await Promise.all(
      [
        'https://127.0.0.1/a.png',
        'https://10.0.0.1/a.png',
        'http://a.example/a.png',
      ].map((from) => agent.call('add_picture', { from })),
    );

    expect(answers.map(({ isRefused }) => isRefused)).toEqual([
      true,
      true,
      true,
    ]);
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

  it('works for programs that start with a handshake, and keeps nothing for it', async () => {
    const server = await createTestServer();
    const { tokens } = await agentOf(server, 'elif');
    const before = '2025-06-18';
    const say = (payload: object, headers?: Readonly<Record<string, string>>) =>
      ask(server, {
        method: 'POST',
        url: AGENTS_ADDRESS,
        payload: { jsonrpc: '2.0', id: 1, ...payload },
        headers: {
          accept: 'application/json, text/event-stream',
          authorization: `Bearer ${tokens.access_token}`,
          ...headers,
        },
      });

    const begun = await say({
      method: 'initialize',
      params: {
        protocolVersion: before,
        capabilities: {},
        clientInfo: { name: 'a program', version: '1' },
      },
    });
    const called = await say(
      {
        method: 'tools/call',
        params: { name: 'get_market', arguments: { market: 'homes' } },
      },
      {
        // A program that was here before still sends the one it had.
        'mcp-session-id': 'from-another-time',
        'mcp-protocol-version': before,
      },
    );
    const told = await say({ id: undefined, method: 'notifications/x' });

    expect(begun.json().result).toMatchObject({
      protocolVersion: before,
      capabilities: { tools: {} },
    });
    expect(begun.headers).not.toHaveProperty('mcp-session-id');
    expect(told.statusCode).toBe(202);
    const { result } = called.json();
    expect(result.structuredContent).toMatchObject({ market: 'homes' });
  });
});
