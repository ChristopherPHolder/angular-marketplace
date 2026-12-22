// @vitest-environment node
import express from 'express';
import { answerErrors } from '../http/http-error';
import { Visitor } from '../session/visitor';
import { startServer } from '../testing/start-server';
import { visitorWith } from '../testing/visitors';
import { settingsRoutes } from './settings-routes';

const PAGE = '/selling/editor/drafts';
const VIEW = 'selling.editor.view';
const MANAGE = 'selling.editor.manage';

describe('settingsRoutes', () => {
  it('has nothing until somebody saves', async () => {
    const client = await setup(visitorWith('ben', VIEW));

    expect(await (await client.get(PAGE)).json()).toEqual({});
  });

  it('replaces what was saved before', async () => {
    const client = await setup(visitorWith('ben', VIEW, MANAGE));
    await client.send('PUT', PAGE, { days: 30, remind: true });
    await client.send('PUT', PAGE, { days: 7 });

    expect(await (await client.get(PAGE)).json()).toEqual({ days: 7 });
  });

  it('keeps every page apart', async () => {
    const client = await setup(visitorWith('ben', VIEW, MANAGE));
    await client.send('PUT', PAGE, { days: 30 });

    const other = await client.get('/selling/editor/import-listings');

    expect(await other.json()).toEqual({});
  });

  it('takes another permission to save than to read', async () => {
    const client = await setup(visitorWith('ben', VIEW));

    expect((await client.get(PAGE)).status).toBe(200);
    expect((await client.send('PUT', PAGE, { days: 7 })).status).toBe(403);
  });

  it('refuses visitors, and people with permissions for something else', async () => {
    const visitor = await setup({});
    const other = await setup(visitorWith('eve', 'selling.sales.manage'));

    expect((await visitor.get(PAGE)).status).toBe(401);
    expect((await other.get(PAGE)).status).toBe(403);
    expect((await other.send('PUT', PAGE, {})).status).toBe(403);
  });

  it.each(['/selling/editor/nothing', '/selling/nothing/drafts', '/a/b/c'])(
    "doesn't know %s",
    async (path) => {
      const client = await setup(visitorWith('ben', VIEW, MANAGE));

      expect((await client.get(path)).status).toBe(404);
      expect((await client.send('PUT', path, {})).status).toBe(404);
    },
  );

  it('refuses a body that is too large, or no object', async () => {
    const client = await setup(visitorWith('ben', VIEW, MANAGE));
    const tooLarge = { text: 'a'.repeat(70_000) };

    expect((await client.send('PUT', PAGE, tooLarge)).status).toBe(413);
    expect((await client.send('PUT', PAGE, [1, 2])).status).toBe(400);
  });
});

async function setup(visitor: Visitor) {
  const app = express();
  app.use(settingsRoutes(() => visitor));
  app.use(answerErrors);
  return (await startServer(app))();
}
