import { nameOfSearch, placeOf } from './describe-search';

describe(nameOfSearch, () => {
  const known = { categories: [], types: { bike: 'Bicycle' } };

  it('says what somebody typed, and where', () => {
    expect(
      nameOfSearch('f.categoryId=demo%3A1&q=oak', {
        ...known,
        categories: ['Tables'],
      }),
    ).toBe('oak, Tables');
  });

  it('uses the words of the market', () => {
    expect(nameOfSearch('f.type=bike', known)).toBe('Bicycle');
  });

  it('has no name for filters alone', () => {
    expect(nameOfSearch('f.price=..200', known)).toBeUndefined();
  });
});

describe(placeOf, () => {
  it('goes to the page of its category, with the other filters', () => {
    expect(placeOf('f.categoryId=demo%3A1&f.price=..200', true)).toEqual({
      path: 'discovery/categories/category/demo:1',
      params: { 'f.price': '..200', sort: '-publishedAt' },
    });
  });

  it('goes to the results for several, or without such pages', () => {
    expect(placeOf('f.categoryId=demo%3A1%7Cdemo%3A2', true).path).toBe(
      'search/results',
    );
    expect(placeOf('f.categoryId=demo%3A1', false)).toEqual({
      path: 'search/results',
      params: { 'f.categoryId': 'demo:1', sort: '-publishedAt' },
    });
  });
});
