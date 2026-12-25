// @vitest-environment node
import { createPluginServer } from '@marketplace/server/testing';
import { automationServer } from './automation-server';
import {
  asksFirst,
  chain,
  handOut,
  order,
  trigger,
  workflow,
} from './made-up-workflows';

const TASKS = 'automation.approvals.manage';
/** Looks after workflows in every test. */
const KIAN = 'demo:kian';

describe('automationServer', () => {
  it('makes a draft count, by whoever is signed in', async () => {
    const server = await createServer({
      ...byHand(),
      version: 0,
      versions: [],
    });

    const answer = await server
      .signedIn('kian', TASKS)
      .post('/workflows/demo:1/publish', { note: ' Better words ' });

    expect(answer.json()).toMatchObject({
      version: 1,
      versions: [{ note: 'Better words', publishedByName: 'Kian' }],
    });
  });

  it('says what is missing before it can count', async () => {
    const definition = { steps: [trigger('order.placed')], links: [] };
    const server = await createServer({ ...byHand(), definition });

    const answer = await server
      .signedIn('kian', TASKS)
      .post('/workflows/demo:1/publish', {});

    expect(answer.statusCode).toBe(409);
    expect(answer.json()).toEqual({ message: 'Correct what is missing first' });
  });

  it('refuses visitors, and whoever looks after something else', async () => {
    const server = await createServer(byHand());
    const statusFor = async (client: ReturnType<typeof server.visitor>) =>
      (await client.post('/workflows/demo:1/start')).statusCode;

    expect((await server.visitor().get('/approvals')).statusCode).toBe(401);
    expect(await statusFor(server.signedIn('ada'))).toBe(403);
    expect(
      await statusFor(
        server.signedIn('ada', 'automation.decision-tables.manage'),
      ),
    ).toBe(403);
  });

  it('starts a workflow by hand, with what its owner may do', async () => {
    const server = await createServer({ ...byHand(), ownerId: 'demo:dora' });

    const answer = await server
      .signedIn('kian', TASKS)
      .post('/workflows/demo:1/start');

    const run = await server.run(
      server.data.findOne('workflow-run', answer.json().id),
    );
    expect(answer.statusCode).toBe(201);
    // Kian may hand out tasks. Dora, in whose name it runs, may not.
    expect(run).toMatchObject({
      status: 'failed',
      startedById: KIAN,
      problem: 'Whoever looks after this workflow may not do that',
    });
    expect(server.told).toEqual([
      { to: 'demo:dora', topic: 'workflow.failed' },
    ]);
  });

  it('puts only yourself in charge, and only of what you may do', async () => {
    const server = await createServer({ ...byHand(), ownerId: 'demo:dora' });
    const takeOver = (...permissions: string[]) =>
      server
        .signedIn('kian', ...permissions)
        .post('/workflows/demo:1/owner', { ownerId: 'demo:elif' });

    expect((await takeOver()).statusCode).toBe(409);
    expect((await takeOver(TASKS)).json()).toMatchObject({ ownerId: KIAN });
  });

  it('runs because of a change, and asks who has to agree', async () => {
    const server = await createServer(asksFirst('demo:2'), forKian());
    await server.run(server.data.create('order', order(), {}));
    const kian = server.signedIn('kian');
    const asked = async () =>
      (await kian.get('/approvals')).json().items as readonly { id: string }[];
    await expect.poll(asked).toHaveLength(1);
    const [{ id }] = await asked();

    const stranger = await server
      .signedIn('gita')
      .post(`/approvals/${id}`, { answer: 'approved' });
    const answer = await kian.post(`/approvals/${id}`, { answer: 'declined' });

    expect(stranger.statusCode).toBe(409);
    expect(answer.json()).toEqual({ id, status: 'done' });
    expect(await asked()).toEqual([]);
  });

  it('lets only some stop a run or try it again', async () => {
    const server = await createServer(asksFirst('demo:2'), forKian());
    await server.run(server.data.create('order', order(), {}));
    await expect
      .poll(() => server.run(server.data.all('workflow-run')))
      .toMatchObject([{ status: 'waiting' }]);
    const [{ id }] = await server.run(server.data.all('workflow-run'));

    const refused = await server.signedIn('kian').post(`/runs/${id}/stop`);
    const stopped = await server
      .signedIn('kian', 'automation.runs.manage')
      .post(`/runs/${id}/stop`);

    expect(refused.statusCode).toBe(403);
    expect(stopped.json()).toMatchObject({ status: 'stopped' });
  });
});

/** The first one is `demo:1`, the second `demo:2`. */
function createServer(...workflows: readonly object[]) {
  return createPluginServer(automationServer, {
    items: {
      workflow: workflows.map((one, index) => ({
        ...one,
        id: `demo:${index + 1}`,
      })),
    },
  });
}

const byHand = () => ({
  ...workflow([trigger('by-hand'), handOut('s2', 'Water the plants')]),
  ownerId: KIAN,
});

/** Asks Kian and nobody else. */
function forKian() {
  const { definition, versions, ...rest } = chain();
  const [level] = definition.levels;
  const asked = { ...definition, levels: [{ ...level, people: [KIAN] }] };
  return {
    ...rest,
    definition: asked,
    versions: [{ ...versions[0], definition: asked }],
  };
}
