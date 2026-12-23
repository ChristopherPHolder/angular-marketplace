import { routes } from './routes';

describe('routes of records/outreach', () => {
  it('has a list and a record page for each kind of thing', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      'campaigns',
      'campaigns/:id',
      'marketing-campaigns',
      'marketing-campaigns/:id',
      'message-templates',
      'message-templates/:id',
      'notifications',
      'notifications/:id',
      'conversations',
      'conversations/:id',
      'segments',
      'segments/:id',
      'experiments',
      'experiments/:id',
      'rewards',
      'rewards/:id',
      'goals',
      'goals/:id',
    ]);
  });
});
