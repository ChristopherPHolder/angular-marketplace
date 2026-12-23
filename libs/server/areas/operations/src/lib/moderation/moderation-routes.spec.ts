// @vitest-environment node
import { listingMother } from '@marketplace/entities/listing/testing';
import { createPluginServer } from '@marketplace/server/testing';
import { operationsServer } from '../operations-server';

const LOOK = 'operations.moderation.view';
const DECIDE = 'operations.moderation.manage';

describe('moderationRoutes', () => {
  it('tells everybody at the desk who looks at what', async () => {
    const server = await createServer();
    await server.signedIn('dora').put('/moderation/looks/demo:1', {});

    const desk = await server.signedIn('gita', LOOK).get('/moderation/desk');

    expect(desk.json()).toEqual({
      looks: [{ listingId: 'demo:1', personName: 'Dora', isMine: false }],
      secondLooks: [],
    });
  });

  it('keeps a question until somebody has decided', async () => {
    const listings = [listingMother.build({ id: 'demo:1', status: 'review' })];
    const server = await createServer(listings);
    const hugo = server.signedIn('hugo', DECIDE);
    await server
      .signedIn('dora')
      .put('/moderation/second-looks/demo:1', { question: 'Is it real?' });

    const before = await hugo.get('/moderation/desk');
    expect(before.json().secondLooks).toMatchObject([
      { question: 'Is it real?', askedByName: 'Dora', isMine: false },
    ]);

    listings[0] = { ...listings[0], status: 'live' };
    const after = await hugo.get('/moderation/desk');
    expect(after.json().secondLooks).toEqual([]);
  });

  it('lets only who asked take a question back', async () => {
    const server = await createServer();
    const dora = server.signedIn('dora');
    await dora.put('/moderation/second-looks/demo:1', { question: 'Real?' });

    const refused = await server
      .signedIn('hugo', DECIDE)
      .delete('/moderation/second-looks/demo:1');
    const answer = await dora.delete('/moderation/second-looks/demo:1');

    expect(refused.statusCode).toBe(403);
    expect(answer.json().secondLooks).toEqual([]);
  });

  it('says when somebody was quicker', async () => {
    const server = await createServer([
      listingMother.build({ id: 'demo:1', status: 'live' }),
    ]);

    const answer = await server
      .signedIn('dora')
      .put('/moderation/looks/demo:1', {});

    expect(answer.statusCode).toBe(409);
  });

  it.each([
    ['a visitor', 401, undefined],
    ['a buyer', 403, 'ada'],
    ['a seller', 403, 'ben'],
    ['staff for something else', 403, 'iris'],
  ] as const)('tells nothing to %s', async (_, status, name) => {
    const server = await createServer();
    const client = name ? server.signedIn(name) : server.visitor();

    const answers = [await client.get('/moderation/desk')];
    if (name) {
      answers.push(
        await client.put('/moderation/looks/demo:1', {}),
        await client.delete('/moderation/looks'),
        await client.put('/moderation/second-looks/demo:1', { question: '?' }),
      );
    }

    expect(new Set(answers.map(({ statusCode }) => statusCode))).toEqual(
      new Set([status]),
    );
  });

  it('lets people who only look change nothing', async () => {
    const server = await createServer();
    const gita = server.signedIn('gita', LOOK);

    expect((await gita.put('/moderation/looks/demo:1', {})).statusCode).toBe(
      403,
    );
  });

  function createServer(
    listings = [listingMother.build({ id: 'demo:1', status: 'review' })],
  ) {
    return createPluginServer(operationsServer, {
      items: { listing: listings },
    });
  }
});
