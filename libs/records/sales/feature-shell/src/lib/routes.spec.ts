import { routes } from './routes';

describe('routes of records/sales', () => {
  it('has a list and a record page for each kind of thing', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      'offers',
      'offers/:id',
      'orders',
      'orders/:id',
      'bookings',
      'bookings/:id',
      'quotes',
      'quotes/:id',
      'invoices',
      'invoices/:id',
      'claims',
      'claims/:id',
      'promotions',
      'promotions/:id',
      'subscriptions',
      'subscriptions/:id',
      'contracts',
      'contracts/:id',
      'price-lists',
      'price-lists/:id',
      'rate-cards',
      'rate-cards/:id',
    ]);
  });
});
