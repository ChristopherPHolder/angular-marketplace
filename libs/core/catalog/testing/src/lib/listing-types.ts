import { AttributeValues, ListingType } from '@marketplace/core/catalog/util';

/** A listing type that uses every part of the catalog. */
export const apartment: ListingType = {
  label: 'Apartment',
  attributes: [
    {
      name: 'rooms',
      label: 'Rooms',
      type: 'number',
      onCard: true,
      required: true,
      filter: 'range',
    },
    {
      name: 'floor-area',
      label: 'Floor area',
      type: 'number',
      unit: 'm²',
      onCard: true,
    },
    {
      name: 'heating',
      label: 'Heating',
      type: 'single-choice',
      options: ['Gas', 'Heat pump'],
      group: 'Energy',
      filter: 'list',
    },
    {
      name: 'balcony',
      label: 'Balcony',
      type: 'yes-or-no',
      filter: 'yes-no',
    },
    { name: 'rent', label: 'Rent', type: 'price', onCard: true },
  ],
};

/** What is said about one apartment, to change for a test. */
export function createApartmentValues(
  changes: AttributeValues = {},
): AttributeValues {
  return {
    rooms: 3,
    'floor-area': 82,
    heating: 'Gas',
    balcony: true,
    rent: { amount: 1200, currency: 'EUR' },
    ...changes,
  };
}
