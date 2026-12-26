import { it } from '@effect/vitest';
import { Effect, Redacted } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock, withoutWaiting } from '@marketplace/toolkit/testing';
import { createDataWarehouseConnection } from './create-data-warehouse-connection';

const harbour = mergeConfiguration({
  market: 'harbour',
  catalog: {
    bicycle: {
      label: 'Bicycle',
      attributes: [
        { name: 'gears', label: 'Gears', type: 'number', required: true },
      ],
    },
  },
});
const { now } = fixedClock();

describe(createDataWarehouseConnection, () => {
  it.effect('collects every page', () =>
    Effect.gen(function* () {
      const { answer: all } = yield* withoutWaiting(
        createDataWarehouseConnection({ now }).account(harbour).all('metrics'),
      );

      expect(all.length).toBeGreaterThan(0);
      expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
    }),
  );

  it.effect('shows its key the way they want it', () =>
    Effect.gen(function* () {
      const { account, requests } = setup(
        Response.json({ id: 'job-1', state: 'DONE', columns: [], rows: [] }),
      );

      yield* account.all('metrics');

      expect(Object.fromEntries(requests[0].headers)).toMatchObject({
        authorization: 'Bearer secret',
      });
    }),
  );

  it.effect('passes on why they refused', () =>
    Effect.gen(function* () {
      const { account } = setup(
        Response.json({ reason: 'Not today' }, { status: 400 }),
      );

      expect(yield* Effect.flip(account.all('metrics'))).toMatchObject({
        _tag: 'Invalid',
        message: 'Not today',
      });
    }),
  );

  it.effect(
    'looks again, a little later each time, until the answer is there',
    () =>
      Effect.gen(function* () {
        const running = () => Response.json({ id: 'job-7', state: 'RUNNING' });
        const { account, requests } = setup(
          running(),
          running(),
          Response.json({
            id: 'job-7',
            state: 'DONE',
            columns: ['id', 'label'],
            rows: [['m1', 'Visits']],
          }),
        );

        const { answer, waits } = yield* withoutWaiting(account.all('metrics'));

        expect(answer).toEqual([{ id: 'm1', label: 'Visits' }]);
        expect(waits).toEqual([50, 100]);
        expect(requests[2].url).toBe(
          'https://warehouse.invalid/v1/harbour/jobs/job-7',
        );
      }),
  );

  it.effect('gives up when it takes too long', () =>
    Effect.gen(function* () {
      const { account } = setup(
        ...Array.from({ length: 9 }, () =>
          Response.json({ id: 'job-7', state: 'RUNNING' }),
        ),
      );

      const { answer } = yield* withoutWaiting(
        Effect.flip(account.all('metrics')),
      );

      expect(answer).toMatchObject({
        _tag: 'SourceUnavailable',
        message: 'Counting takes longer than anybody would wait',
      });
    }),
  );
});

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];

  const connection = createDataWarehouseConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: Redacted.make('secret'),
    now,
  });
  return { account: connection.account(harbour), requests };
}
