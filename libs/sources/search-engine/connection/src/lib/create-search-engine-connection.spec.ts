import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { fixedClock } from '@marketplace/toolkit/testing';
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
  it('counts pages from 0', async () => {
    const account = createSearchEngineConnection({ now }).account(harbour);

    const first = await account.search(everything);
    const second = await account.search({ ...everything, page: 1 });

    expect(
      new Set([...first.hits, ...second.hits].map(({ objectId }) => objectId))
        .size,
    ).toBe(20);
  });

  it('shows its key the way they want it, and asks with a body', async () => {
    const { account, requests } = setup(Response.json(nothing));

    await account.search(everything);

    expect(requests[0].method).toBe('POST');
    expect(requests[0].url).toBe(
      'https://search.invalid/1/indexes/harbour/query',
    );
    expect(requests[0].headers.get('X-Search-Key')).toBe('secret');
    expect(await requests[0].json()).toEqual(everything);
  });

  it('fills a second index and swaps the two', async () => {
    const promised = () => Response.json({ task: 7 }, { status: 202 });
    const done = () => Response.json({ status: 'done' });
    const waiting = Response.json({ status: 'waiting' });
    const { account, requests, waits } = setup(
      promised(),
      done(),
      promised(),
      waiting,
      done(),
      promised(),
      done(),
    );

    await account.replaceAll([oar]);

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
  });

  it('finds only what is in the new index', async () => {
    const account = createSearchEngineConnection({ now }).account(harbour);

    await account.replaceAll([oar]);

    expect(await account.search(everything)).toEqual({
      hits: [{ objectId: 'demo:900' }],
      nbHits: 1,
      facets: {},
    });
  });

  it('waits a little longer every time they are busy', async () => {
    const busy = () => new Response('{}', { status: 429 });
    const { account, waits } = setup(busy(), busy(), Response.json(nothing));

    expect(await account.search(everything)).toEqual(nothing);
    expect(waits).toEqual([1000, 2000]);
  });

  it('is refused with a key they don’t know', async () => {
    const account = createSearchEngineConnection({
      now,
      key: 'guessed',
    }).account(harbour);

    await expect(account.search(everything)).rejects.toMatchObject({
      status: 502,
    });
  });

  it('says so when nobody answers', async () => {
    const account = createSearchEngineConnection({
      fetch: () => Promise.reject(new TypeError('failed')),
    }).account(harbour);

    await expect(account.search(everything)).rejects.toMatchObject({
      status: 0,
    });
  });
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
  const waits: number[] = [];
  const connection = createSearchEngineConnection({
    fetch: async (input, init) => {
      requests.push(new Request(input, init));
      return answers.shift() ?? new Response(null, { status: 500 });
    },
    key: 'secret',
    wait: async (milliseconds) => void waits.push(milliseconds),
  });
  return { account: connection.account(harbour), requests, waits };
}
