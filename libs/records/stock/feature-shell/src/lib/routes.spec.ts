import { routes } from './routes';

describe('routes of records/stock', () => {
  it('has a list and a record page for each kind of thing', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      'items',
      'items/:id',
      'stock-items',
      'stock-items/:id',
      'stock-movements',
      'stock-movements/:id',
      'storage-places',
      'storage-places/:id',
      'suppliers',
      'suppliers/:id',
      'supplier-prices',
      'supplier-prices/:id',
      'purchase-orders',
      'purchase-orders/:id',
      'requisitions',
      'requisitions/:id',
      'recalls',
      'recalls/:id',
      'assets',
      'assets/:id',
    ]);
  });
});
