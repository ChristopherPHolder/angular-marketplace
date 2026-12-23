import { routes } from './routes';

describe('routes of records/catalog', () => {
  it('has a list and a record page for each kind of thing', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      'categories',
      'categories/:id',
      'listings',
      'listings/:id',
      'collections',
      'collections/:id',
      'media-assets',
      'media-assets/:id',
      'guides',
      'guides/:id',
      'articles',
      'articles/:id',
      'reviews',
      'reviews/:id',
      'questions',
      'questions/:id',
      'catalogs',
      'catalogs/:id',
    ]);
  });
});
