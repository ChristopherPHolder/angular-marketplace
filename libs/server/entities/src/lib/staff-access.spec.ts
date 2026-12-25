// @vitest-environment node
import { ARTICLE_KIND } from '@marketplace/entities/article/model';
import { articleMother } from '@marketplace/entities/article/testing';
import { claimMother } from '@marketplace/entities/claim/testing';
import { FORM_KIND } from '@marketplace/entities/form/model';
import { formMother } from '@marketplace/entities/form/testing';
import { mediaAssetMother } from '@marketplace/entities/media-asset/testing';
import { paymentMother } from '@marketplace/entities/payment/testing';
import { userMother } from '@marketplace/entities/user/testing';
import { workflowRunMother } from '@marketplace/entities/workflow-run/testing';
import { workflowMother } from '@marketplace/entities/workflow/testing';
import { Name, createMarketServer } from '@marketplace/server/testing';
import { entityRoutes } from './entity-routes';

const MARKET = '/api/markets/sneakers';

const claim = claimMother.build({ id: 'demo:1', openedById: 'demo:somebody' });
const payment = paymentMother.build({
  id: 'demo:1',
  status: 'pending',
  payerId: 'demo:somebody',
});
const hugo = userMother.build({ id: 'demo:hugo', role: 'member' });
const user = userMother.build({
  id: 'demo:1',
  status: 'active',
  role: 'member',
  email: 'somebody@mail.invalid',
});

const article = articleMother.build({
  id: 'demo:1',
  status: 'published',
  title: 'The pier is open',
  changes: { title: 'The pier is closed', summary: '', body: [] },
});
const workflow = workflowMother.build({ id: 'demo:1', version: 1 });
const run = workflowRunMother.build({ id: 'demo:1', status: 'failed' });

describe('what staff may see and change', () => {
  it('shows a list to whoever may look, and nothing to others', async () => {
    const list = `${MARKET}/claims`;

    expect((await get('gita', list)).json().items).toHaveLength(1);
    expect((await get('hugo', list)).json().items).toEqual([]);
    expect((await get('ada', list)).json().items).toEqual([]);
    expect((await get('hugo', `${list}/demo:1`)).statusCode).toBe(404);
  });

  it('changes nothing for whoever only looks', async () => {
    const url = `${MARKET}/claims/demo:1`;

    const changed = await put('gita', url, { status: 'decided' });

    expect(changed.statusCode).toBe(403);
  });

  it('changes only what belongs to a desk', async () => {
    const url = `${MARKET}/users/demo:1`;

    const promoted = await put('hugo', url, { role: 'staff' });
    const blocked = await put('hugo', url, { status: 'blocked' });
    const both = await put('hugo', url, { role: 'staff', status: 'blocked' });

    expect(promoted.json()).toMatchObject({ role: 'staff', status: 'active' });
    expect([blocked.statusCode, both.statusCode]).toEqual([403, 403]);
  });

  it('lets nobody decide about themselves', async () => {
    const client = await (await server()).signedIn('hugo');

    const changed = await client.put(`${MARKET}/users/demo:hugo`, {
      role: 'staff',
    });

    expect(changed.statusCode).toBe(403);
  });

  it('removes nothing for whoever is only in charge of a part', async () => {
    const client = await (await server()).signedIn('hugo');

    const removed = await client.delete(`${MARKET}/payments/demo:1`);

    expect(removed.statusCode).toBe(403);
  });

  it('keeps private fields private from staff with other work', async () => {
    const url = `${MARKET}/users/demo:1`;

    expect((await get('hugo', url)).json().email).toBe(user.email);
    expect((await get('gita', url)).json()).not.toHaveProperty('email');
  });

  it('tells nobody what an editor hasn’t published yet', async () => {
    const url = `${MARKET}/articles/demo:1`;

    const seen = (await (await server()).visitor().get(url)).json();

    expect(seen).toMatchObject({ title: 'The pier is open' });
    expect(seen).not.toHaveProperty('changes');
    expect(seen).not.toHaveProperty('stage');
    expect((await get('ada', `${MARKET}/message-templates`)).statusCode).toBe(
      403,
    );
  });

  it('lets nobody write what the server keeps count of', async () => {
    const url = `${MARKET}/workflows/demo:1`;

    const changed = await put('kian', url, { name: 'Better', version: 9 });

    expect(changed.json()).toMatchObject({ name: 'Better', version: 1 });
  });

  it('lets nobody put somebody else in charge of a workflow', async () => {
    const url = `${MARKET}/workflows/demo:1`;
    const { ownerId } = (await get('kian', url)).json();

    const changed = await put('kian', url, { ownerId: 'demo:dora' });
    const kian = await (await server()).signedIn('kian');
    const made = await kian.post(`${MARKET}/workflows`, {
      name: 'New',
      ownerId: 'demo:dora',
    });

    expect(changed.json().ownerId).toBe(ownerId);
    expect(made.json().ownerId).toBe('demo:kian');
  });

  it('shows workflows only to whoever works with them', async () => {
    expect((await get('gita', `${MARKET}/workflows`)).statusCode).toBe(403);
    expect((await get('gita', `${MARKET}/workflow-runs`)).statusCode).toBe(403);
  });

  it('lets nobody rewrite what a workflow did', async () => {
    const url = `${MARKET}/workflow-runs/demo:1`;

    const changed = await put('kian', url, { status: 'done' });

    expect((await get('kian', url)).json().status).toBe('failed');
    expect(changed.statusCode).toBe(403);
  });

  it('leaves enough of an article and a form for visitors to read them', async () => {
    const visitor = (await server()).visitor();
    const items = async (url: string) =>
      (await visitor.get(`${MARKET}/${url}`)).json().items;

    expect((await items('articles')).map(ARTICLE_KIND.read)).toMatchObject([
      { title: 'The pier is open' },
    ]);
    expect((await items('forms')).map(FORM_KIND.read)).toMatchObject([
      { name: 'Tell us more' },
    ]);
  });

  it('shows a covered picture to everybody, and what was under it to nobody', async () => {
    const url = `${MARKET}/media-assets/demo:1`;

    const seen = (await (await server()).visitor().get(url)).json();

    expect(seen.picture.src).toBe('/covered.webp');
    expect(seen).not.toHaveProperty('original');
    expect((await get('gita', url)).json()).not.toHaveProperty('original');
  });

  const server = () =>
    createMarketServer((app) => app.register(entityRoutes), {
      items: {
        article: [article],
        'message-template': [],
        form: [formMother.build({ name: 'Tell us more', status: 'open' })],
        'media-asset': [
          mediaAssetMother.build({
            id: 'demo:1',
            status: 'ready',
            picture: { src: '/covered.webp', alt: '', width: 4, height: 3 },
            original: { src: '/face.jpg', alt: '', width: 4, height: 3 },
          }),
        ],
        claim: [claim],
        payment: [payment],
        user: [user, hugo],
        order: [],
        workflow: [workflow],
        'workflow-run': [run],
      },
    });
  const get = async (name: Name, url: string) =>
    (await (await server()).signedIn(name)).get(url);
  const put = async (name: Name, url: string, changes: object) =>
    (await (await server()).signedIn(name)).put(url, changes);
});
