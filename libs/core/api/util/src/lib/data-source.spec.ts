import { fromQueryParams, toQueryParams } from './data-source';

describe(toQueryParams, () => {
  it('leaves out what is not set', () => {
    expect(toQueryParams({ text: '', page: 2 })).toEqual({
      text: undefined,
      sort: undefined,
      page: 2,
      pageSize: undefined,
    });
  });
});

describe(fromQueryParams, () => {
  it('reads what was asked for', () => {
    expect(
      fromQueryParams({ sort: '-price', page: '2', 'filter.status': 'open' }),
    ).toMatchObject({ sort: '-price', page: 2, filters: { status: 'open' } });
  });

  it('limits the size of a page', () => {
    expect(fromQueryParams({ pageSize: '5000' }).pageSize).toBe(100);
  });

  it('knows on which side of a sale somebody asks', () => {
    expect(fromQueryParams({ side: 'selling' }).side).toBe('selling');
    expect(fromQueryParams({ side: 'left' })).not.toHaveProperty('side');
  });

  it('ignores a page that makes no sense', () => {
    expect(fromQueryParams({ page: '-1' }).page).toBeUndefined();
  });
});
