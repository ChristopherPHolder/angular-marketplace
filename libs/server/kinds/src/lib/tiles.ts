import { ListingType } from '@marketplace/core/configuration/util';
import { attribute, below, shown } from './parts';

/** For floors and walls: sold by the box, and needed by the square meter. */
export const tiles: ListingType = {
  label: 'Tiles',
  attributes: [
    attribute('material', 'Material', 'single-choice', {
      options: ['Porcelain', 'Ceramic', 'Natural stone', 'Cement'],
      filter: 'list',
      onCard: true,
      required: true,
    }),
    attribute('covers', 'One box covers', 'measurement', {
      unit: 'm²',
      onCard: true,
      required: true,
    }),
    attribute('size', 'Size of one', 'dimensions', { unit: 'cm' }),
    attribute('thickness', 'Thickness', 'measurement', { unit: 'mm' }),
    attribute('colour', 'Colour', 'colour', { filter: 'list' }),
    attribute('slip', 'Grip', 'single-choice', {
      options: ['R9', 'R10', 'R11', 'R12'],
      filter: 'list',
    }),
    attribute('hardness', 'Wear', 'single-choice', {
      options: ['Class 2', 'Class 3', 'Class 4', 'Class 5'],
      filter: 'list',
    }),
    attribute('outdoors', 'Can stay outdoors', 'yes-or-no', {
      filter: 'yes-no',
    }),
    attribute('heating', 'Fine on underfloor heating', 'yes-or-no', {
      filter: 'yes-no',
    }),
    attribute('box-weight', 'Weight of a box', 'measurement', {
      unit: 'kg',
      settings: {
        note: 'Takes two people to carry',
        noteFrom: 25,
        noteTo: 100,
      },
    }),
    attribute('price-steps', 'Cheaper from', 'table', {
      settings: {
        columns: [
          { name: 'from', label: 'Boxes', type: 'number', required: true },
          {
            name: 'price',
            label: 'Price of each',
            type: 'number',
            required: true,
          },
        ],
      },
    }),
  ],
  slots: {
    main: [
      below(
        shown('calculators/quantity-needed', {
          title: 'How many boxes do you need?',
          field: 'covers',
          unit: 'm²',
          needed: 'To cover',
          one: 'Boxes',
          asks: [
            {
              name: 'length',
              label: 'Length',
              unit: 'm',
              standard: 4,
              min: 0.5,
              max: 30,
              step: 0.1,
            },
            {
              name: 'width',
              label: 'Width or height',
              unit: 'm',
              standard: 2.5,
              min: 0.5,
              max: 30,
              step: 0.1,
            },
            {
              name: 'openings',
              label: 'Doors and windows',
              unit: 'm²',
              standard: 0,
              max: 40,
              step: 0.5,
            },
            {
              name: 'cutting',
              label: 'More for cutting',
              unit: '%',
              standard: 10,
              max: 25,
            },
          ],
          multiplies: ['length', 'width'],
          subtracts: 'openings',
          spare: 'cutting',
          note: 'Keep one box for later. The next batch never has quite the same color.',
        }),
        shown('calculators/bulk-price', {
          one: 'Boxes',
          note: 'Up to 40 boxes fit on one pallet.',
        }),
        shown('scales/class-label', {
          title: 'Where they can go',
          fields: ['slip'],
          classes: [
            { name: 'R9', means: 'Dry rooms' },
            { name: 'R10', means: 'Kitchens and bathrooms' },
            { name: 'R11', means: 'Terraces and entrances' },
            { name: 'R12', means: 'Ramps and workshops' },
          ],
        }),
      ),
    ],
  },
};
