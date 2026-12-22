import { EMPTY_QUERY, SearchQuery } from './search-query';
import { searchWithin } from './search-within';

describe(searchWithin, () => {
  it('finds every word, in any order', () => {
    expect(search({ text: 'loft Harbour' })).toMatchObject({
      items: [{ title: 'Harbour loft' }],
      total: 1,
    });
  });

  it('puts the highest first', () => {
    expect(search({ sort: '-rent' }).items.map(({ rent }) => rent)).toEqual([
      1200, 900,
    ]);
  });

  it('gives one page and counts them all', () => {
    expect(search({ page: 2 })).toMatchObject({
      items: [{ title: 'Garden room' }],
      total: 3,
    });
  });

  it('counts what each option would leave over', () => {
    expect(search({ filters: { rent: { max: 1000 } } }).facets).toEqual([
      { name: 'heating', options: [{ value: 'Gas', count: 2 }] },
    ]);
  });

  it('counts things with a name by that name, once each', () => {
    const saved = [
      { brand: { name: 'Norrfolk', logo: '/n.svg' }, colours: ['red', 'red'] },
      { brand: { name: 'Norrfolk' }, colours: ['red', 'blue'] },
    ];
    const { facets } = searchWithin(saved, EMPTY_QUERY, {
      text: () => '',
      values: (item) => item,
      facets: ['brand', 'colours'],
    });
    expect(facets).toEqual([
      { name: 'brand', options: [{ value: 'Norrfolk', count: 2 }] },
      {
        name: 'colours',
        options: [
          { value: 'red', count: 2 },
          { value: 'blue', count: 1 },
        ],
      },
    ]);
  });

  function search(query: Partial<SearchQuery>) {
    const homes = [
      { title: 'Harbour loft', rent: 1200, heating: 'Heat pump' },
      { title: 'Attic loft', rent: 900, heating: 'Gas' },
      { title: 'Garden room', rent: 700, heating: 'Gas' },
    ];
    return searchWithin(
      homes,
      { ...EMPTY_QUERY, ...query },
      {
        text: ({ title }) => title,
        values: (home) => home,
        pageSize: 2,
        facets: ['heating'],
      },
    );
  }
});
