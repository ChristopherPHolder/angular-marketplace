// @vitest-environment node
import { HttpError } from '@marketplace/server/http';
import { createMarketServer } from '@marketplace/server/testing';
import { ChangeChecks } from './change-checks';
import { entityRoutes } from './entity-routes';

const COLLECTIONS = '/api/markets/sneakers/collections';

const SHOES = { id: 'demo:1', name: 'Shoes' };

describe(ChangeChecks, () => {
  it('refuses what a page asks for, and stores nothing', async () => {
    const { editor, source } = await setUp((checks) =>
      checks.add('collection', () => {
        throw new HttpError(403, 'Not today');
      }),
    );

    const made = await editor.post(COLLECTIONS, { name: 'Boots' });
    const changed = await editor.put(`${COLLECTIONS}/demo:1`, {
      name: 'Boots',
    });
    const removed = await editor.delete(`${COLLECTIONS}/demo:1`);

    expect([made, changed, removed].map((one) => one.statusCode)).toEqual([
      403, 403, 403,
    ]);
    expect(changed.json()).toMatchObject({ message: 'Not today' });
    expect((await source.list()).items).toEqual([SHOES]);
  });

  it('adds what comes with a change, and leaves other kinds alone', async () => {
    const { editor } = await setUp((checks) => {
      checks.add('collection', ({ changes, visitor }) => ({
        ...changes,
        by: visitor.user?.name,
      }));
      checks.add('collection', () => undefined);
      checks.add('order', () => {
        throw new HttpError(403, 'Not today');
      });
    });

    const changed = await editor.put(`${COLLECTIONS}/demo:1`, {
      name: 'Boots',
    });

    expect(changed.json()).toMatchObject({ name: 'Boots', by: 'Lena' });
  });

  async function setUp(add: (checks: ChangeChecks) => void) {
    const checks = new ChangeChecks();
    add(checks);
    const server = await createMarketServer(
      (app) => app.register(entityRoutes, { checks }),
      { items: { collection: [SHOES] } },
    );
    return {
      editor: await server.signedIn('lena'),
      source: server.source('demo', 'collection'),
    };
  }
});
