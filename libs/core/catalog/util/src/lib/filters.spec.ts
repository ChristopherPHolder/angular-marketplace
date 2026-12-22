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

  it('looks for a day within the range', () => {
    const wanted = { min: Date.parse('2026-03-01') };

    expect(matchesFilters({ free: '2026-03-09' }, { free: wanted })).toBe(true);
    expect(matchesFilters({ free: '2026-02-09' }, { free: wanted })).toBe(
      false,
    );
  });

  it('looks for a time of day within the range', () => {
    const evening = { starts: { min: 18 * 60 } };

    expect(matchesFilters({ starts: '19:30' }, evening)).toBe(true);
    expect(matchesFilters({ starts: '09:30' }, evening)).toBe(false);
  });

  it('starts a range without a beginning at zero', () => {
    expect(matchesFilters({ ages: { to: 12 } }, { ages: { max: 3 } })).toBe(
      true,
    );
  });

  it('compares the width of something with dimensions', () => {
    const shelf = { size: { width: 80, height: 200, unit: 'cm' } };

    expect(matchesFilters(shelf, { size: { max: 60 } })).toBe(false);
  });

  it('finds things by their name, their town or the day they are open', () => {
    const studio = {
      brand: { name: 'Aldern' },
      address: { street: 'Mill Lane 4', town: 'Westbrook' },
      open: [{ weekday: 6, opens: '09:00', closes: '14:00' }],
    };

    expect(matchesFilters(studio, { brand: ['Aldern'] })).toBe(true);
    expect(matchesFilters(studio, { address: ['Westbrook'] })).toBe(true);
    expect(matchesFilters(studio, { open: ['6'] })).toBe(true);
    expect(matchesFilters(studio, { open: ['7'] })).toBe(false);
  });

  it('treats nothing chosen as anything goes', () => {
    expect(matchesFilters(loft, { extras: [], price: {} })).toBe(true);
  });

  it('leaves out listings that do not say', () => {
    expect(matchesFilters(loft, { rooms: { min: 1 } })).toBe(false);
  });
});
