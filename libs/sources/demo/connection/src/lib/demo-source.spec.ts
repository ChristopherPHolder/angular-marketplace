import { ListRequest } from '@marketplace/core/api/util';
import { demoSource } from './demo-source';
import { DemoTable } from './demo-table';

interface Shelf {
  readonly id: string;
  readonly status: 'open' | 'full';
  readonly boxes: number;
}

describe(demoSource, () => {
  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const shelves = setup();
    await shelves.create({ boxes: 1 });
    await shelves.create({ boxes: 2 });

    const found = await shelves.find(['demo:2', '1', 'demo:9999']);

    expect(found.map(({ id }) => id)).toEqual(['demo:2', 'demo:1']);
  });

  it('forgets what was removed', async () => {
    const shelves = setup();
    const { id } = await shelves.create({ boxes: 2 });

    await shelves.remove(id);

    await expect(shelves.remove(id)).rejects.toMatchObject({ status: 404 });
  });

  it('refuses a step that makes no sense', async () => {
    const shelves = setup();
    const { id } = await shelves.create({ status: 'full' });

    await expect(shelves.change(id, { status: 'open' })).rejects.toMatchObject({
      status: 409,
      message: "This shelf is full and can't become open",
    });
  });

  it('says why something can’t be like this, and leaves it as it was', async () => {
    const shelves = setup();
    const { id } = await shelves.create({ boxes: 2 });

    await expect(shelves.change(id, { boxes: -1 })).rejects.toMatchObject({
      status: 409,
      message: 'Nothing is less than empty',
    });
    await expect(shelves.create({ boxes: -1 })).rejects.toMatchObject({
      status: 409,
    });

    expect(await shelves.list()).toMatchObject({
      total: 1,
      items: [{ boxes: 2 }],
    });
  });

  it('knows what it was like before', async () => {
    const shelves = setup();
    const { id } = await shelves.create({ boxes: 2 });

    await shelves.change(id, { status: 'full' });

    await expect(shelves.change(id, { boxes: 3 })).rejects.toMatchObject({
      message: 'Nothing fits in a full shelf',
    });
  });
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
