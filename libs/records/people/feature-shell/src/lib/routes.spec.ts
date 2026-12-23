import { routes } from './routes';

describe('routes of records/people', () => {
  it('has a list and a record page for each kind of thing', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      'users',
      'users/:id',
      'addresses',
      'addresses/:id',
      'sellers',
      'sellers/:id',
      'companies',
      'companies/:id',
      'clients',
      'clients/:id',
      'partners',
      'partners/:id',
      'roles',
      'roles/:id',
    ]);
  });
});
