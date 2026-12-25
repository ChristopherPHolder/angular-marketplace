import { it } from '@effect/vitest';
import { Effect } from 'effect';
import type { ListRequest } from '@marketplace/core/api/util';
import { providerSource } from './provider-source';
import { ourWord, ownIds } from './provider-words';

interface Parcel {
  readonly id: string;
  readonly status: 'packed' | 'sent';
  readonly name: string;
}
/** What the provider calls it. */
interface Box {
  readonly id: string;
  readonly State: string;
  readonly Text: string;
}

const PARCEL_KIND = {
  label: 'Parcel',
  labelMany: 'Parcels',
  select(all: readonly Parcel[], { text = '' }: ListRequest = {}) {
    const items = all.filter(({ name }) => name.toLowerCase().includes(text));
    return { items, total: items.length, page: 1, pageSize: 24 };
  },
  canBecome: ({ status }: Parcel, next: string) =>
    status === 'packed' && next === 'sent',
};
const STATES = { packed: 'Packed', sent: 'OnItsWay' };
const { fromOwnId, toOwnId } = ownIds('post');

describe(providerSource, () => {
  it.effect('chooses by our terms', () =>
    Effect.gen(function* () {
      const source = setup();

      const { items } = yield* source.list({ text: 'lamp' });

      expect(items).toEqual([{ id: 'post:2', status: 'sent', name: 'Lamp' }]);
    }),
  );

  it.effect('finds by our ids, and leaves out what isn’t there', () =>
    Effect.gen(function* () {
      const source = setup();

      const found = yield* source.find(['post:1', 'post:9']);

      expect(found.map(({ id }) => id)).toEqual(['post:1']);
    }),
  );

  it.effect('writes what somebody changes in their words', () =>
    Effect.gen(function* () {
      const source = setup();

      expect(yield* source.change('post:1', { status: 'sent' })).toEqual({
        id: 'post:1',
        status: 'sent',
        name: 'Chair',
      });
    }),
  );

  it.effect('says why a change isn’t possible', () =>
    Effect.gen(function* () {
      const source = setup();

      expect(
        yield* Effect.flip(source.change('post:2', { status: 'packed' })),
      ).toMatchObject({
        _tag: 'Conflict',
        message: "This parcel is sent and can't become packed",
      });
      expect(yield* Effect.flip(source.change('post:9', {}))).toMatchObject({
        _tag: 'NotFound',
        message: 'There is no parcel post:9',
      });
    }),
  );

  it.effect('refuses what the provider can’t do', () =>
    Effect.gen(function* () {
      const source = setup();

      expect(source.cannot).toEqual(['remove']);
      expect(yield* Effect.flip(source.remove('post:1'))).toMatchObject({
        _tag: 'NotPossible',
        message: 'Nobody can remove parcels in the post office from here',
      });
    }),
  );
});

function setup() {
  const boxes = new Map<string, Box>([
    ['1', { id: '1', State: 'Packed', Text: 'Chair' }],
    ['2', { id: '2', State: 'OnItsWay', Text: 'Lamp' }],
  ]);
  const put = (box: Box) => boxes.set(box.id, box) && box;
  return providerSource({
    kind: PARCEL_KIND,
    account: {
      provider: 'post office',
      all: () => Effect.sync(() => [...boxes.values()]),
      one: (_, id) => Effect.sync(() => boxes.get(id)),
      create: (_, input) =>
        Effect.sync(() => put({ ...input, id: `${boxes.size + 1}` })),
      change: (_, id, input) => Effect.sync(() => put({ ...input, id })),
      remove: (_, id) => Effect.sync(() => void boxes.delete(id)),
    },
    resource: 'boxes',
    toOwnId,
    toOurs: ({ id, State, Text }: Box): Parcel => ({
      id: fromOwnId(id),
      status: ourWord(STATES, State, 'packed'),
      name: Text,
    }),
    toTheirs: ({ status, name }: Omit<Parcel, 'id'>): Omit<Box, 'id'> => ({
      State: STATES[status],
      Text: name,
    }),
    cannot: ['remove'],
  });
}
