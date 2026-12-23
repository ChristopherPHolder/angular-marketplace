// @vitest-environment node
import { HttpError } from '@marketplace/server/http';
import { AreaPlugin } from '@marketplace/server/plugins';
import {
  requireConfirmed,
  requirePermission,
  signedInOnly,
} from '@marketplace/server/session';
import { createPluginServer } from './create-plugin-server';

const plugin: AreaPlugin = async (app, { marketOf }) => {
  app.get<{ Params: { id: string } }>('/orders/:id', async (request) =>
    marketOf(request).data.findOne('order', request.params.id),
  );
  app.delete('/account', async ({ visitor }) => {
    requireConfirmed(visitor);
    return { closed: true };
  });
  app.post('/closing', { onRequest: signedInOnly }, async (request) => {
    requirePermission(request.visitor, 'finance.closing.manage');
    marketOf(request).audit.add(request.visitor, 'Closed', 'March');
    return {};
  });
  app.post('/orders/:id/note', async (request) => {
    const { id } = request.params as { readonly id: string };
    const note = { note: 'Ring twice' };
    return marketOf(request).data.change('order', id, note, request.visitor);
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

  it('keeps what a plugin writes', async () => {
    const server = await createPluginServer(plugin, {
      items: { order: [{ id: 'demo:1' }] },
    });

    const kept = await server.signedIn('ben').post('/orders/demo:1/note');

    expect(kept.statusCode).toBe(200);
    expect(await server.data.findOne('order', 'demo:1')).toEqual({
      id: 'demo:1',
      note: 'Ring twice',
    });
  });

  it('tells a plugin what changed', async () => {
    const heard: unknown[] = [];
    const listening: AreaPlugin = async (_app, { listen }) =>
      listen(({ kind, before, item, by }) => {
        heard.push([kind, before?.['note'], item['note'], by.user?.name]);
      });
    const server = await createPluginServer(listening, {
      items: { order: [{ id: 'demo:1' }] },
    });

    await server.data.change('order', 'demo:1', { note: 'Knock' }, {});

    expect(heard).toEqual([['order', undefined, 'Knock', undefined]]);
  });

  it('asks a plugin before a page changes something', async () => {
    const careful: AreaPlugin = async (_app, { check }) =>
      check('order', ({ before, changes, by }) => {
        if (before?.['isClosed']) throw new HttpError(409, 'Too late');
        return { ...changes, by: by.user?.name };
      });
    const closed = { id: 'demo:2', isClosed: true };
    const server = await createPluginServer(careful, {
      items: { order: [{ id: 'demo:1' }, closed] },
    });
    const ben = server.signedIn('ben');

    const changed = await ben.put('/pages/order/demo:1', { note: 'Knock' });
    const refused = await ben.put('/pages/order/demo:2', { note: 'Knock' });
    const made = await ben.post('/pages/order', { note: 'New' });

    expect(changed.json()).toMatchObject({ note: 'Knock', by: 'Ben' });
    expect(refused.statusCode).toBe(409);
    expect(made.json()).toMatchObject({ note: 'New', by: 'Ben' });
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

  it('knows who said a moment ago that it is them', async () => {
    const server = await createPluginServer(plugin);

    const refused = await server.signedIn('ada').delete('/account');
    const done = await server.confirmed('ada').delete('/account');

    expect(refused.statusCode).toBe(403);
    expect(done.statusCode).toBe(200);
  });
});
