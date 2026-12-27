import { answerAnew } from './answer-anew';
import { memoryDatabase } from './records-database';

/** Counts the visits of a place, the way a server with `Storage` would. */
const counter = (database = memoryDatabase()) => ({
  database,
  ask: answerAnew({
    database,
    about: (request) => new URL(request.url).pathname.split('/')[1],
    wanted: (place) => ({ startingWith: [`${place}/`] }),
    answer: async (request, storage) => {
      const visits = storage.records<number>(
        `${new URL(request.url).pathname.slice(1)}`,
      );
      const guests = storage.records<string>('guests');
      const count = (visits.get('count') ?? 0) + 1;
      if (request.method === 'POST') {
        visits.set('count', count);
        guests.set(await request.text(), 'was here');
      }
      return Response.json({ count, guests: guests.entries().length });
    },
  }),
});

const visit = (place: string, guest?: string) =>
  new Request(`http://localhost/${place}`, {
    method: guest ? 'POST' : 'GET',
    body: guest,
  });

describe(answerAnew, () => {
  it('finds what an earlier request wrote, without anything in between', async () => {
    const { ask } = counter();

    await ask(visit('pier/visits', 'Ana'));
    await ask(visit('pier/visits', 'Ben'));

    await expect((await ask(visit('pier/visits'))).json()).resolves.toEqual({
      count: 3,
      guests: 2,
    });
  });

  it('writes nothing of an attempt that had not read everything', async () => {
    const { ask, database } = counter();

    await ask(visit('pier/visits', 'Ana'));

    // `guests` was only known after the first attempt, which had counted too.
    expect(await database.read({ names: ['pier/visits'] })).toEqual([
      { name: 'pier/visits', key: 'count', value: '1' },
    ]);
  });

  it('reads what requests about the same thing asked for before in one go', async () => {
    const { ask, database } = counter();
    await ask(visit('pier/visits', 'Ana'));
    const before = database.reads();

    await ask(visit('pier/visits', 'Ben'));

    expect(database.reads() - before).toBe(1);
  });

  it('gives two servers on the same database the same answer', async () => {
    const database = memoryDatabase();
    const [one, other] = [counter(database), counter(database)];

    await one.ask(visit('pier/visits', 'Ana'));

    await expect(
      (await other.ask(visit('pier/visits'))).json(),
    ).resolves.toEqual({ count: 2, guests: 1 });
  });
});
