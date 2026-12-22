// @vitest-environment node
import { AreaPlugin } from '@marketplace/server/plugins';
import { requirePermission, signedInOnly } from '@marketplace/server/session';
import { createPluginServer } from './create-plugin-server';

const plugin: AreaPlugin = async (app, { marketOf }) => {
  app.get<{ Params: { id: string } }>('/orders/:id', async (request) =>
    marketOf(request).data.findOne('order', request.params.id),
  );
  app.post('/closing', { onRequest: signedInOnly }, async (request) => {
    requirePermission(request.visitor, 'finance.closing.manage');
    marketOf(request).audit.add(request.visitor, 'Closed', 'March');
    return {};
  });
};

describe(createPluginServer, () => {
  it('answers with what a test put into the market', async () => {
    const server = await createPluginServer(plugin, {
      items: { order: [{ id: 'demo:1' }] },
    });

    const visitor = server.visitor();

    expect((await visitor.get('/orders/demo:1')).json()).toEqual({
      id: 'demo:1',
    });
    expect((await visitor.get('/orders/demo:2')).statusCode).toBe(404);
  });

  it('lets in only who may, and tells what they did', async () => {
    const server = await createPluginServer(plugin);

    const refused = await server.signedIn('dora').post('/closing');
    const allowed = await server
      .signedIn('gita', 'finance.closing.manage')
      .post('/closing');

    expect(refused.statusCode).toBe(403);
    expect(allowed.statusCode).toBe(200);
    expect(server.audited).toEqual([
      { who: 'Gita', did: 'Closed', toWhat: 'March' },
    ]);
  });
});
