import { EMPTY_QUERY } from '@marketplace/core/search/util';
import { toQuestion } from './to-question';

const request = {
  ...EMPTY_QUERY,
  market: 'harbour',
  pageSize: 24,
  facets: ['frame'],
};

describe(toQuestion, () => {
  it('asks for everything when nothing was chosen', () => {
    expect(
      toQuestion({ ...request, filters: { frame: [], price: {} } }),
    ).toEqual({
      query: '',
      facetFilters: [],
      numericFilters: [],
      sort: null,
      page: 0,
      hitsPerPage: 24,
      facets: ['frame'],
    });
  });

  it('writes filters, order and pages their way', () => {
    const filters = {
      frame: ['Steel', 'Carbon'],
      insured: false,
      electric: true,
      price: { min: 100, max: 600 },
      gears: { min: 3 },
    };

    expect(
      toQuestion({ ...request, filters, sort: '-price', page: 3 }),
    ).toMatchObject({
      facetFilters: [
        ['frame:Steel', 'frame:Carbon'],
        ['insured:-true'],
        ['electric:true'],
      ],
      numericFilters: ['price>=100', 'price<=600', 'gears>=3'],
      sort: 'price:desc',
      page: 2,
    });
  });
});
