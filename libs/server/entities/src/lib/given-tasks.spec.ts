// @vitest-environment node
import { itemMother } from '@marketplace/entities/item/testing';
import { segmentMother } from '@marketplace/entities/segment/testing';
import { storeMother } from '@marketplace/entities/store/testing';
import { taskMother } from '@marketplace/entities/task/testing';
import { Name, createMarketServer } from '@marketplace/server/testing';
import { entityRoutes } from './entity-routes';

const MARKET = '/api/markets/sneakers';
const TASK = `${MARKET}/tasks/demo:1`;

const task = taskMother.build({
  id: 'demo:1',
  title: 'Read the summer page',
  status: 'open',
  createdById: 'demo:jonas',
  assigneeId: 'demo:ada',
});
const others = taskMother.build({
  id: 'demo:2',
  createdById: 'demo:jonas',
  assigneeId: 'demo:ben',
});

describe('tasks', () => {
  it('are seen by who does them, and by who hands them out', async () => {
    expect(await titlesFor('ada')).toEqual([task.title]);
    expect(await titlesFor('jonas')).toHaveLength(2);
    expect(await titlesFor('gita')).toEqual([]);
    expect((await (await as('gita')).get(TASK)).statusCode).toBe(404);
    expect(
      (await (await server()).visitor().get(`${MARKET}/tasks`)).statusCode,
    ).toBe(401);
  });

  it('are not found by guessing, in any way to ask', async () => {
    const gita = await as('gita');

    for (const asked of ['ids=demo:1', 'text=summer', 'assigneeId=demo:ada']) {
      const { items } = (await gita.get(`${MARKET}/tasks?${asked}`)).json();
      expect(items).toEqual([]);
    }
  });

  it('move on with who does them, and stay the same task', async () => {
    const ada = await as('ada');

    const started = await ada.put(TASK, { status: 'doing' });
    const refused = await Promise.all(
      [
        { status: 'cancelled' },
        { title: 'Rest' },
        { assigneeId: 'demo:ben' },
      ].map((changes) => ada.put(TASK, changes)),
    );

    expect(started.json()).toMatchObject({ status: 'doing' });
    expect(refused.map(({ statusCode }) => statusCode)).toEqual([
      403, 403, 403,
    ]);
    expect((await ada.delete(TASK)).statusCode).toBe(403);
  });

  it('are handed out by those who may, in their own name', async () => {
    const draft = { title: 'Look again', assigneeId: 'demo:ada' };

    const made = await (
      await as('jonas')
    ).post(`${MARKET}/tasks`, {
      ...draft,
      createdById: 'demo:dora',
    });

    expect(made.json()).toMatchObject({ ...draft, createdById: 'demo:jonas' });
    expect(
      (await (await as('ada')).post(`${MARKET}/tasks`, draft)).statusCode,
    ).toBe(403);
  });
});

describe('what the people behind the shop keep', () => {
  it('shows stores that are open or come back, and hides plans', async () => {
    const visitor = (await server()).visitor();

    const { items } = (await visitor.get(`${MARKET}/stores`)).json();

    expect(items.map(({ id }: { id: string }) => id)).toEqual([
      'demo:1',
      'demo:2',
    ]);
    expect((await visitor.get(`${MARKET}/stores/demo:3`)).statusCode).toBe(404);
  });

  it.each(['items', 'segments'])(
    'keeps %s to those who work with them',
    async (kind) => {
      const list = `${MARKET}/${kind}`;

      expect((await (await server()).visitor().get(list)).statusCode).toBe(401);
      expect((await (await as('ada')).get(list)).statusCode).toBe(403);
      expect((await (await as('jonas')).get(list)).json().items).toHaveLength(
        1,
      );
      expect(
        (await (await as('jonas')).put(`${list}/demo:1`, { name: 'Mine' }))
          .statusCode,
      ).toBe(403);
    },
  );
});

const server = () =>
  createMarketServer((app) => app.register(entityRoutes), {
    items: {
      task: [task, others],
      item: [itemMother.build({ id: 'demo:1' })],
      segment: [segmentMother.build({ id: 'demo:1' })],
      store: [
        storeMother.build({ id: 'demo:1', status: 'open' }),
        storeMother.build({ id: 'demo:2', status: 'on-a-break' }),
        storeMother.build({ id: 'demo:3', status: 'planned' }),
      ],
    },
  });
const as = async (name: Name) => (await server()).signedIn(name);
const titlesFor = async (name: Name) => {
  const { items } = (await (await as(name)).get(`${MARKET}/tasks`)).json();
  return items.map(({ title }: { title: string }) => title);
};
