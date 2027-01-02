// @vitest-environment node
import { Layer } from 'effect';
import { listingMother } from '@marketplace/entities/listing/testing';
import { entityRoutes } from '@marketplace/server/entities';
import { LiveHub } from '@marketplace/server/live';
import { MediaStore } from '@marketplace/server/media';
import { DescribedEndpoints } from '@marketplace/server/http';
import { letIn } from '@marketplace/server/http/testing';
import { settingsRoutes } from '@marketplace/server/settings';
import { Name, createMarketServer } from '@marketplace/server/testing';
import { agentRoutes } from './agent-routes';

const shoe = listingMother.build({
  id: 'demo:1',
  title: 'Shoe',
  status: 'live',
  sellerId: 'demo:kicks',
});

interface Found {
  readonly actions: readonly { action: string; onlyReads: boolean }[];
}

async function agentOf(name: Name) {
  const server = await createMarketServer(
    Layer.mergeAll(agentRoutes, entityRoutes, settingsRoutes).pipe(
      Layer.provide(Layer.sync(DescribedEndpoints, () => [])),
      Layer.provide([LiveHub.layer, MediaStore.layer()]),
    ),
    { items: { listing: [shoe] } },
  );
  const agent = await letIn(server, await server.signedIn(name));
  return { server, agent };
}

describe('actionTools', () => {
  it('finds what something is about, and says what it takes', async () => {
    const { agent } = await agentOf('ben');

    const found: Found = (
      await agent.call('find_actions', { about: 'settings' })
    ).answer;
    const described = await agent.call('describe_action', {
      action: 'settings.save',
    });

    expect(found.actions.map(({ action }) => action)).toContain(
      'settings-pages.pages',
    );
    expect(found.actions.map(({ action }) => action)).not.toContain(
      'entities.remove',
    );
    expect(described.answer).toMatchObject({
      onlyReads: false,
      path: { type: 'object', properties: { area: { type: 'string' } } },
      body: { type: 'object' },
    });
    // People let programs in, and programs don't.
    const all: Found = (await agent.call('find_actions')).answer;
    expect(all.actions.some(({ action }) => /^connec/.test(action))).toBe(
      false,
    );
  });

  it('changes something the way the app does, for everybody to see', async () => {
    const { server, agent } = await agentOf('ben');

    const changed = await agent.call('run_action', {
      action: 'entities.change',
      market: 'sneakers',
      path: { entities: 'listings', id: shoe.id },
      body: { title: 'Blue shoe' },
    });
    const found = await agent.call('read_action', {
      action: 'entities.list',
      market: 'sneakers',
      path: { entities: 'listings' },
      query: { pageSize: 5, 'filter.status': 'live' },
    });

    expect(changed.answer.answer).toMatchObject({ title: 'Blue shoe' });
    expect(found.answer.answer).toMatchObject({ total: 1, pageSize: 5 });
    const seen = await server
      .visitor()
      .get(`/api/markets/sneakers/listings/${shoe.id}`);
    expect(seen.json()).toMatchObject({ title: 'Blue shoe' });
  });

  it('is refused what its person is refused, with the reason', async () => {
    const { agent } = await agentOf('ada');

    const refused = await agent.call('run_action', {
      action: 'settings.save',
      market: 'sneakers',
      path: { area: 'operations', domain: 'system', page: 'service-status' },
      body: {},
    });
    const incomplete = await agent.call('read_action', {
      action: 'entities.list',
      market: 'sneakers',
    });
    const wrongTool = await agent.call('read_action', {
      action: 'entities.remove',
      market: 'sneakers',
      path: { entities: 'listings', id: 'demo:1' },
    });

    expect(refused).toMatchObject({
      isRefused: true,
      said: "You don't have access to this",
    });
    expect(incomplete.said).toContain('`entities`');
    expect(wrongTool.said).toContain('`run_action`');
  });
});
