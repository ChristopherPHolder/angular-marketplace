import { routes } from './routes';

describe('routes of records/logistics', () => {
  it('has a list and a record page for each kind of thing', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      'shipments',
      'shipments/:id',
      'vehicles',
      'vehicles/:id',
      'routes',
      'routes/:id',
      'delivery-areas',
      'delivery-areas/:id',
      'carriers',
      'carriers/:id',
      'stores',
      'stores/:id',
      'tills',
      'tills/:id',
      'rentals',
      'rentals/:id',
      'repairs',
      'repairs/:id',
    ]);
  });
});
