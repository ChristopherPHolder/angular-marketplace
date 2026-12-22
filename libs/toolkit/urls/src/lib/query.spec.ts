import { buildQuery, parseQuery, withQuery } from './query';

describe(buildQuery, () => {
  it('gives the same address for the same filters', () => {
    expect(buildQuery({ size: 'M', color: ['red', 'dark blue'] })).toBe(
      'color=red&color=dark+blue&size=M',
    );
  });

  it('leaves out what is empty, but not zero', () => {
    expect(
      buildQuery({ min: 0, max: undefined, text: '', sort: null, new: false }),
    ).toBe('min=0&new=false');
  });
});

describe(parseQuery, () => {
  it('reads repeated names', () => {
    expect({ ...parseQuery('?color=red&color=blue&size=M') }).toEqual({
      color: ['red', 'blue'],
      size: ['M'],
    });
  });

  it('treats names of built-in properties like any other', () => {
    expect(parseQuery('__proto__=1&constructor=2')['constructor']).toEqual([
      '2',
    ]);
  });
});

describe(withQuery, () => {
  it('changes one value and keeps the rest', () => {
    expect(withQuery('/chairs?page=2&color=red#top', { page: 3 })).toBe(
      '/chairs?color=red&page=3#top',
    );
  });

  it('removes the question mark with the last value', () => {
    expect(withQuery('/chairs?page=2', { page: undefined })).toBe('/chairs');
  });
});
