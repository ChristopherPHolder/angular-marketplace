import { routes } from './routes';

describe('routes of records/auctions', () => {
  it('has a list and a record page for each kind of thing', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      'auction-sales',
      'auction-sales/:id',
      'consignments',
      'consignments/:id',
      'lots',
      'lots/:id',
      'bidders',
      'bidders/:id',
      'bids',
      'bids/:id',
      'live-shows',
      'live-shows/:id',
      'venues',
      'venues/:id',
      'venue-events',
      'venue-events/:id',
      'seasons',
      'seasons/:id',
      'tickets',
      'tickets/:id',
      'plans',
      'plans/:id',
    ]);
  });
});
