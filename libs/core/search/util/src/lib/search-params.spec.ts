import { fromSearchParams, otherParams, toSearchParams } from './search-params';
import { EMPTY_QUERY, SearchQuery } from './search-query';

describe(toSearchParams, () => {
  it('writes an address people can read', () => {
    const query: SearchQuery = {
      text: 'harbour loft',
      filters: {
        rooms: { min: 2, max: 4 },
        heating: ['Gas', 'Heat pump'],
        balcony: true,
      },
      sort: '-rent',
      page: 2,
    };

    expect(toSearchParams(query)).toEqual({
      q: 'harbour loft',
      'f.balcony': 'true',
      'f.heating': 'Gas|Heat pump',
      'f.rooms': '2..4',
      sort: '-rent',
      page: '2',
    });
  });

  it('writes nothing when nothing was asked', () => {
    const filters = { rooms: {}, heating: [] };

    expect(toSearchParams({ ...EMPTY_QUERY, filters })).toEqual({});
  });
});

describe(fromSearchParams, () => {
  it.each([
    [{ min: 0.5 }],
    [{ max: -3 }],
    [false],
    [['true']],
    [['1..2']],
    [['50% wool', 'a|b']],
  ])('gets back the filter %j', (filter) => {
    const params = toSearchParams({
      ...EMPTY_QUERY,
      filters: { one: filter },
    });

    expect(fromSearchParams(params).filters).toEqual({ one: filter });
  });

  it('ignores what makes no sense', () => {
    const params = { page: '-3', q: undefined, 'f.rooms': '', utm: 'mail' };

    expect(fromSearchParams(params)).toEqual(EMPTY_QUERY);
  });
});

describe(otherParams, () => {
  it('leaves the rest of the address alone', () => {
    const params = { q: 'loft', 'f.rooms': '1..', view: 'map' };

    expect(otherParams(params)).toEqual({ view: 'map' });
  });
});
