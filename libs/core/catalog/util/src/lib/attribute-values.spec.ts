import { ListingType } from '@marketplace/core/configuration/util';
import { cardAttributes, groupAttributes, numberIn } from './attribute-values';

const apartment: ListingType = {
  label: 'Apartment',
  attributes: [
    { name: 'rooms', label: 'Rooms', type: 'number', onCard: true },
    { name: 'heating', label: 'Heating', type: 'text', group: 'Energy' },
    { name: 'balcony', label: 'Balcony', type: 'yes-or-no', onCard: true },
    { name: 'energy', label: 'Class', type: 'text', group: 'Energy' },
    { name: 'area', label: 'Area', type: 'number', onCard: true },
  ],
};

describe(groupAttributes, () => {
  it('puts attributes of the same group together', () => {
    const values = { rooms: 3, heating: 'Gas', energy: 'B' };

    expect(groupAttributes(apartment, values)).toEqual([
      { label: undefined, attributes: [expect.objectContaining({ value: 3 })] },
      {
        label: 'Energy',
        attributes: [
          expect.objectContaining({ value: 'Gas' }),
          expect.objectContaining({ value: 'B' }),
        ],
      },
    ]);
  });

  it('leaves out a group without values', () => {
    expect(groupAttributes(apartment, { rooms: 0, heating: '' })).toEqual([
      expect.objectContaining({ label: undefined }),
    ]);
  });
});

describe(cardAttributes, () => {
  it('takes the first ones that say something', () => {
    const values = { balcony: false, area: 82, heating: 'Gas' };

    const names = cardAttributes(apartment, values, 1).map(
      ({ attribute }) => attribute.name,
    );

    expect(names).toEqual(['balcony']);
  });
});

describe(numberIn, () => {
  it('finds the amount of a price', () => {
    expect(numberIn({ amount: 12.5, currency: 'EUR' })).toBe(12.5);
  });
});
