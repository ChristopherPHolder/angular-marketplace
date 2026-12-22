import { compareListings } from './compare-listings';

describe(compareListings, () => {
  const bicycle = {
    label: 'Bicycle',
    attributes: [
      { name: 'gears', label: 'Gears', type: 'number' },
      { name: 'extras', label: 'Extras', type: 'multiple-choice' },
      { name: 'weight', label: 'Weight', type: 'measurement' },
    ],
  };

  it('points out what differs', () => {
    const rows = compareListings(bicycle, [
      { gears: 7, extras: ['lights', 'rack'] },
      { gears: 21, extras: ['rack', 'lights'] },
    ]);

    expect(rows).toEqual([
      expect.objectContaining({ values: [7, 21], differs: true }),
      expect.objectContaining({ differs: false }),
    ]);
  });

  it('shows a gap where only one listing says something', () => {
    const rows = compareListings(bicycle, [{}, { gears: 7 }]);

    expect(rows).toEqual([
      expect.objectContaining({ values: [undefined, 7], differs: true }),
    ]);
  });
});
