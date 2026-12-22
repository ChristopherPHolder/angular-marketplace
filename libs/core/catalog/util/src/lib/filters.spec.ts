import { filtersOf, matchesFilters } from './filters';

describe(filtersOf, () => {
  it('makes one for each attribute that can be filtered by', () => {
    const filters = filtersOf({
      label: 'Bicycle',
      attributes: [
        { name: 'frame', label: 'Frame', type: 'number', filter: 'range' },
        { name: 'story', label: 'Story', type: 'long-text' },
      ],
    });

    expect(filters).toEqual([
      expect.objectContaining({ name: 'frame', kind: 'range', options: [] }),
    ]);
  });
});

describe(matchesFilters, () => {
  const loft = {
    price: { amount: 900, currency: 'EUR' },
    extras: ['lift', 'garden'],
    balcony: false,
  };

  it('looks for a number within the range', () => {
    expect(matchesFilters(loft, { price: { max: 1000 } })).toBe(true);
    expect(matchesFilters(loft, { price: { min: 1000 } })).toBe(false);
  });

  it('is happy with one of the chosen options', () => {
    expect(matchesFilters(loft, { extras: ['garden', 'pool'] })).toBe(true);
    expect(matchesFilters(loft, { extras: ['pool'] })).toBe(false);
  });

  it('treats nothing chosen as anything goes', () => {
    expect(matchesFilters(loft, { extras: [], price: {} })).toBe(true);
  });

  it('leaves out listings that do not say', () => {
    expect(matchesFilters(loft, { rooms: { min: 1 } })).toBe(false);
  });
});
