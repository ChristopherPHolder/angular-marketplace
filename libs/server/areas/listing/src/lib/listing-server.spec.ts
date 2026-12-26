// @vitest-environment node
import { questionMother } from '@marketplace/entities/question/testing';
import { reviewMother } from '@marketplace/entities/review/testing';
import { Name, createPluginServer } from '@marketplace/server/testing';
import { listingServer } from './listing-server';

describe('writing a review', () => {
  it('is read at once from whoever bought it here, and first by us from others', async () => {
    const { write } = await openMarket();

    expect((await write('ada')).json()).toMatchObject({
      verified: true,
      status: 'published',
    });
    expect((await write('hana')).json()).toMatchObject({
      verified: false,
      status: 'pending',
    });
  });

  it('doesn’t count what never arrived', async () => {
    const { write } = await openMarket('paid');

    expect((await write('ada')).json()).toMatchObject({ verified: false });
  });

  it('works once for each listing, and not for one’s own', async () => {
    const { write } = await openMarket();
    await write('ada');

    expect((await write('ada')).statusCode).toBe(409);
    // Whatever shop they say it is from.
    expect((await write('ben', { sellerId: 'demo:other' })).statusCode).toBe(
      403,
    );
  });

  it.each([{ rating: 0 }, { rating: 4.5 }, { listingId: 'demo:none' }])(
    'refuses %o',
    async (wrong) => {
      const { write } = await openMarket();

      expect((await write('ada', wrong)).statusCode).toBe(422);
    },
  );

  it('asks us again when somebody changes what we had to read', async () => {
    const { server, saved } = await openMarket('delivered', {
      id: 'demo:1',
      authorId: 'demo:hana',
      verified: false,
    });

    await server.signedIn('dora').put('/pages/review/demo:1', { title: 'Hm' });
    expect(await saved('review', 'demo:1')).toMatchObject({
      status: 'published',
    });
    await server.signedIn('hana').put('/pages/review/demo:1', { title: 'Ha' });
    expect(await saved('review', 'demo:1')).toMatchObject({
      status: 'pending',
    });
  });
});

it('keeps the stars of a listing in step with what everybody reads', async () => {
  const { server, write, saved } = await openMarket('delivered', {
    id: 'demo:1',
    authorId: 'demo:lena',
    rating: 2,
  });

  await write('ada', { rating: 5 });
  await write('hana', { rating: 1 });
  expect(await saved('listing', 'demo:9')).toMatchObject({
    rating: 3.5,
    reviews: 2,
  });

  await server
    .signedIn('dora')
    .put('/pages/review/demo:1', { status: 'hidden' });
  expect(await saved('listing', 'demo:9')).toMatchObject({
    rating: 5,
    reviews: 1,
  });
  expect(
    (await server.visitor().get('/reviews/summary?listingId=demo:9')).json(),
  ).toMatchObject({ average: 5, total: 1 });
});

describe('saying that a review helped', () => {
  const review = { id: 'demo:1', authorId: 'demo:ada', helpful: 3 };

  it('counts everybody once, and they can take it back', async () => {
    const { server } = await openMarket('delivered', review);
    const say = async (name: Name, helped: boolean) =>
      (
        await server.signedIn(name).put('/helped/review/demo:1', { helped })
      ).json();

    await say('hana', true);
    expect(await say('hana', true)).toEqual({
      ids: ['review/demo:1'],
      helpful: 4,
    });
    expect(await say('lena', true)).toEqual({
      ids: ['review/demo:1'],
      helpful: 5,
    });
    expect(await say('hana', false)).toEqual({ ids: [], helpful: 4 });
  });

  it('is for people who signed in and didn’t write it', async () => {
    const { server } = await openMarket('delivered', review);

    const visitor = await server.visitor().get('/helped');
    const author = await server
      .signedIn('ada')
      .put('/helped/review/demo:1', { helped: true });

    expect([visitor.statusCode, author.statusCode]).toEqual([401, 403]);
  });
});

describe('asking about a listing', () => {
  const question = {
    id: 'demo:1',
    status: 'open',
    askedById: 'demo:ada',
    answer: undefined,
    helpful: 0,
  } as const;

  it('begins without an answer, whatever they send', async () => {
    const { ask, saved } = await openShop();

    const asked = await ask('ada', { answer: 'Yes', status: 'answered' });

    const { id } = asked.json();
    const kept = await saved(id);
    expect(kept).toMatchObject({ status: 'open', text: 'Is it light?' });
    expect(kept['answer']).toBeUndefined();
  });

  it('is for others than the seller, about something that exists', async () => {
    const { ask } = await openShop();

    expect((await ask('ben')).statusCode).toBe(403);
    expect((await ask('ada', { text: ' ' })).statusCode).toBe(422);
    expect((await ask('ada', { listingId: 'demo:no' })).statusCode).toBe(422);
  });

  it('waits for its seller, who answers in their own name', async () => {
    const { server, change, saved } = await openShop(question);
    const waiting = async (name: Name) =>
      (await server.signedIn(name).get('/questions/waiting'))
        .json()
        .waiting.map(({ id }: { id: string }) => id);

    expect(await waiting('ben')).toEqual(['demo:1']);
    expect(await waiting('cleo')).toEqual([]);
    expect((await change('ben', { answer: ' ' })).statusCode).toBe(422);
    await change('ben', { answer: 'Very.' });

    expect(await waiting('ben')).toEqual([]);
    expect(await saved('demo:1')).toMatchObject({
      status: 'answered',
      answer: 'Very.',
      answeredById: 'demo:ben',
      answeredAt: expect.any(String),
    });
  });

  it('stays what it was once it has an answer', async () => {
    const { change } = await openShop({ ...question, answer: 'Very.' });

    expect((await change('ada', { text: 'Is it red?' })).statusCode).toBe(409);
  });

  it('helps others once somebody answered it', async () => {
    const { server, change } = await openShop(question);
    const say = (name: Name) =>
      server.signedIn(name).put('/helped/question/demo:1', { helped: true });

    expect((await say('hana')).statusCode).toBe(404);
    await change('ben', { answer: 'Very.' });
    expect((await say('hana')).json()).toEqual({
      ids: ['question/demo:1'],
      helpful: 1,
    });
    expect((await say('ben')).statusCode).toBe(403);
  });

  /** Ben sells one thing. */
  async function openShop(
    ...questions: readonly Partial<ReturnType<typeof questionMother.build>>[]
  ) {
    const listingId = 'demo:9';
    const server = await createPluginServer(listingServer, {
      items: {
        listing: [{ id: listingId, sellerId: 'demo:kicks' } as never],
        question: questions.map((one) =>
          questionMother.build({ listingId, ...one }),
        ),
      },
    });
    return {
      server,
      saved: (id: string) => server.run(server.data.findOne('question', id)),
      change: (name: Name, changes: object) =>
        server.signedIn(name).put('/pages/question/demo:1', changes),
      ask: (name: Name, changes: object = {}) =>
        server.signedIn(name).post('/pages/question', {
          listingId,
          askedById: `demo:${name}`,
          text: 'Is it light?',
          ...changes,
        }),
    };
  }
});

/** Ada ordered what Ben sells. */
async function openMarket(
  orderStatus = 'delivered',
  ...reviews: readonly Partial<ReturnType<typeof reviewMother.build>>[]
) {
  const listingId = 'demo:9';
  const server = await createPluginServer(listingServer, {
    items: {
      listing: [{ id: listingId, sellerId: 'demo:kicks' } as never],
      order: [
        {
          id: 'demo:1',
          status: orderStatus,
          buyerId: 'demo:ada',
          lines: [{ listingId }],
        } as never,
      ],
      review: reviews.map((one) =>
        reviewMother.build({ status: 'published', listingId, ...one }),
      ),
    },
  });
  return {
    server,
    saved: (kind: string, id: string) =>
      server.run(server.data.findOne(kind, id)),
    write: (name: Name, changes: object = {}) =>
      server.signedIn(name).post('/pages/review', {
        listingId,
        authorId: `demo:${name}`,
        rating: 4,
        title: 'Light',
        text: 'And true to size.',
        pictures: [],
        ...changes,
      }),
  };
}
