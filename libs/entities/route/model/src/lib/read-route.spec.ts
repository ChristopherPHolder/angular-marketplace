import { readRoute } from './read-route';
import { routeWords, selectRoutes } from './select-routes';
import type { Route } from './route';

const route: Route = {
  id: 'demo:1',
  status: 'planned',
  name: 'Morning round north',
  startsAt: '2026-03-09T12:00:00Z',
  distance: 4,
  stops: [{ address: '12 Harbour Street', task: 'deliver', done: false }],
};

describe(readRoute, () => {
  it('reads what we send, and nothing else', () => {
    expect(readRoute({ ...route, surprise: true })).toEqual(route);
  });

  it('refuses it without name', () => {
    expect(readRoute({ ...route, name: undefined })).toBeUndefined();
    expect(readRoute({ ...route, status: 'made-up' })).toBeUndefined();
    expect(readRoute('a text')).toBeUndefined();
  });
});

describe(selectRoutes, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...route, id: `demo:${id}` }));
    const all = [route, ...others];

    expect(routeWords(route)).toContain('Morning round north');
    expect(
      selectRoutes(all, { text: 'morning', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectRoutes(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectRoutes(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
