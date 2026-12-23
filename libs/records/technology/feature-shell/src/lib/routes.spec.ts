import { routes } from './routes';

describe('routes of records/technology', () => {
  it('has a list and a record page for each kind of thing', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      'markets',
      'markets/:id',
      'metrics',
      'metrics/:id',
      'source-connections',
      'source-connections/:id',
      'apps',
      'apps/:id',
      'installed-apps',
      'installed-apps/:id',
      'api-keys',
      'api-keys/:id',
      'webhooks',
      'webhooks/:id',
      'webhook-deliveries',
      'webhook-deliveries/:id',
      'api-requests',
      'api-requests/:id',
      'workflows',
      'workflows/:id',
      'workflow-runs',
      'workflow-runs/:id',
      'sync-runs',
      'sync-runs/:id',
      'releases',
      'releases/:id',
    ]);
  });
});
