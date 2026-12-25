import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { ListRequest } from '@marketplace/core/api/util';
import { demoSource } from './demo-source';
import { DemoTable } from './demo-table';

interface Shelf {
  readonly id: string;
  readonly status: 'open' | 'full';
  readonly boxes: number;
}

describe(demoSource, () => {
  it.effect(
    'finds them in the order asked for, and leaves out what is missing',
    () =>
      Effect.gen(function* () {
        const shelves = setup();
        yield* shelves.create({ boxes: 1 });
        yield* shelves.create({ boxes: 2 });

        const found = yield* shelves.find(['demo:2', '1', 'demo:9999']);

        expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
      }),
  );

  it.effect('forgets what was removed', () =>
    Effect.gen(function* () {
      const shelves = setup();
      const { id } = yield* shelves.create({ boxes: 2 });

      yield* shelves.remove(id);

      expect(yield* Effect.flip(shelves.remove(id))).toMatchObject({
        _tag: 'NotFound',
      });
    }),
  );

  it.effect('refuses a step that makes no sense', () =>
    Effect.gen(function* () {
      const shelves = setup();
      const { id } = yield* shelves.create({ status: 'full' });

      expect(
        yield* Effect.flip(shelves.change(id, { status: 'open' })),
      ).toMatchObject({
        _tag: 'Conflict',
        message: "This shelf is full and can't become open",
      });
    }),
  );

  it.effect(
    'says why something can’t be like this, and leaves it as it was',
    () =>
      Effect.gen(function* () {
        const shelves = setup();
        const { id } = yield* shelves.create({ boxes: 2 });

        expect(
          yield* Effect.flip(shelves.change(id, { boxes: -1 })),
        ).toMatchObject({
          _tag: 'Conflict',
          message: 'Nothing is less than empty',
        });
        expect(yield* Effect.flip(shelves.create({ boxes: -1 }))).toMatchObject(
          {
            _tag: 'Conflict',
          },
        );

        expect(yield* shelves.list()).toMatchObject({
          total: 1,
          items: [{ boxes: 2 }],
        });
      }),
  );

  it.effect('knows what it was like before', () =>
    Effect.gen(function* () {
      const shelves = setup();
      const { id } = yield* shelves.create({ boxes: 2 });

      yield* shelves.change(id, { status: 'full' });

      expect(
        yield* Effect.flip(shelves.change(id, { boxes: 3 })),
      ).toMatchObject({
        message: 'Nothing fits in a full shelf',
      });
    }),
  );
});

function setup() {
  const table = new DemoTable<Shelf>([]);
  return demoSource<Shelf, Partial<Shelf>, Shelf>({
    kind: {
      label: 'Shelf',
      canBecome: ({ status }, next) => status === next || next === 'full',
      select: (items, { page = 1, pageSize = 24 }: ListRequest = {}) => ({
        items,
        total: items.length,
        page,
        pageSize,
      }),
    },
    table,
    begin: (draft, id) => ({ status: 'open', boxes: 0, ...draft, id }),
    settle: (item) => item,
    problem: (after, before) => {
      if (after.boxes < 0) return 'Nothing is less than empty';
      return before?.status === 'full' && after.boxes > before.boxes
        ? 'Nothing fits in a full shelf'
        : undefined;
    },
  });
}
