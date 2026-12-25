import { it } from '@effect/vitest';
import { Effect, Redacted } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock, withoutWaiting } from '@marketplace/toolkit/testing';
import { createSearchEngineConnection } from './create-search-engine-connection';
import type { SearchQuestion } from './questions';
import { toSearchRecord } from './search-record';

const harbour = mergeConfiguration({
  market: 'harbour',
  catalog: { boat: { label: 'Boat', attributes: [] } },
});
const { now } = fixedClock();
const everything: SearchQuestion = {
  query: '',
  facetFilters: [],
  numericFilters: [],
  sort: null,
  page: 0,
  hitsPerPage: 10,
  facets: [],
};
const nothing = { hits: [], nbHits: 0, facets: {} };

describe(createSearchEngineConnection, () => {
  it.effect('counts pages from 0', () =>
    Effect.gen(function* () {
      const account = createSearchEngineConnection({ now }).account(harbour);

      const first = yield* account.search(everything);
      const second = yield* account.search({ ...everything, page: 1 });

      expect(
        new Set([...first.hits, ...second.hits].map(({ objectId }) => objectId))
          .size,
      ).toBe(20);
    }),
  );

  it.effect('shows its key the way they want it, and asks with a body', () =>
    Effect.gen(function* () {
      const { account, requests } = setup(Response.json(nothing));

      yield* account.search(everything);

      expect(requests[0].method).toBe('POST');
      expect(requests[0].url).toBe(
        'https://search.invalid/1/indexes/harbour/query',
      );
      expect(requests[0].headers.get('X-Search-Key')).toBe('secret');
      expect(yield* Effect.promise(() => requests[0].json())).toEqual(
        everything,
      );
    }),
  );

  it.effect('fills a second index and swaps the two', () =>
    Effect.gen(function* () {
      const promised = () => Response.json({ task: 7 }, { status: 202 });
      const done = () => Response.json({ status: 'done' });
      const waiting = Response.json({ status: 'waiting' });
      const { account, requests } = setup(
        promised(),
        done(),
        promised(),
        waiting,
        done(),
        promised(),
        done(),
      );

      const { waits } = yield* withoutWaiting(account.replaceAll([oar]));

      expect(
        requests.map(({ method, url }) => `${method} ${new URL(url).pathname}`),
      ).toEqual([
        'DELETE /1/indexes/harbour.next',
        'GET /1/tasks/7',
        'POST /1/indexes/harbour.next/batch',
        'GET /1/tasks/7',
        'GET /1/tasks/7',
        'POST /1/indexes/harbour.next/move',
        'GET /1/tasks/7',
      ]);
      expect(waits).toEqual([250]);
    }),
  );

  it.effect('finds only what is in the new index', () =>
    Effect.gen(function* () {
      const account = createSearchEngineConnection({ now }).account(harbour);

      yield* account.replaceAll([oar]);

      expect(yield* account.search(everything)).toEqual({
        hits: [{ objectId: 'demo:900' }],
        nbHits: 1,
        facets: {},
      });
    }),
  );

  it.effect('waits a little longer every time they are busy', () =>
    Effect.gen(function* () {
      const busy = () => new Response('{}', { status: 429 });
      const { account } = setup(busy(), busy(), Response.json(nothing));

      const { answer, waits } = yield* withoutWaiting(
        account.search(everything),
      );

      expect(answer).toEqual(nothing);
      expect(waits).toEqual([1000, 2000]);
    }),
  );
});

const oar = toSearchRecord(
  {
    id: 'demo:900',
    type: 'boat',
    title: 'Oar',
    sellerName: 'The Pier',
    categoryName: 'Boats',
    attributes: {},
  },
  harbour,
);

/** Answers in this order, whatever is asked. */
function setup(...answers: Response[]) {
  const requests: Request[] = [];
  const connection = createSearchEngineConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: Redacted.make('secret'),
  });
  return { account: connection.account(harbour), requests };
}
