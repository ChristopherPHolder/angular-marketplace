import { ListingType } from '@marketplace/core/configuration/util';
import { attribute, below, beside, shown } from './parts';

/** Furniture somebody lived with, and that has to get into another home. */
export const furniture: ListingType = {
  label: 'Furniture',
  attributes: [
    attribute('kind', 'Kind', 'single-choice', {
      options: ['Seating', 'Tables', 'Storage', 'Beds', 'Desks', 'Outdoor'],
      filter: 'list',
      required: true,
    }),
    attribute('condition', 'Condition', 'grade', {
      options: ['Like new', 'Good', 'Marks of use', 'For repair'],
      filter: 'list',
      onCard: true,
      required: true,
    }),
    attribute('dimensions', 'Dimensions', 'dimensions', {
      unit: 'cm',
      onCard: true,
    }),
    attribute('weight', 'Weight', 'measurement', {
      unit: 'kg',
      settings: {
        note: 'Takes two people to carry',
        noteFrom: 25,
        noteTo: 100,
      },
    }),
    attribute('material', 'Material', 'multiple-choice', {
      options: ['Oak', 'Walnut', 'Pine', 'Steel', 'Leather', 'Wool'],
      filter: 'list',
    }),
    attribute('colour', 'Colour', 'colour', { filter: 'list' }),
    attribute('made', 'Made around', 'number', {
      settings: { format: 'year' },
      filter: 'range',
    }),
    attribute('maker', 'Maker', 'person-or-company', {
      settings: { who: 'brand' },
      filter: 'list',
    }),
    attribute('included', 'What comes with it', 'multiple-choice', {
      options: [
        'Cushions',
        'Screws and tools',
        'Spare fabric',
        'Assembly guide',
      ],
    }),
    attribute('apart', 'Comes apart', 'yes-or-no', {
      filter: 'yes-no',
      group: 'Moving it',
    }),
    attribute('carry', 'People to carry it', 'number', {
      group: 'Moving it',
    }),
    attribute('pickup', 'Pick up in', 'place', {
      group: 'Moving it',
      onCard: true,
    }),
    attribute('pickup-times', 'When to pick it up', 'schedule', {
      group: 'Moving it',
    }),
    attribute('new-price', 'Price when new', 'price'),
    attribute('smoke-free', 'From a smoke-free home', 'yes-or-no', {
      filter: 'yes-no',
    }),
  ],
  slots: {
    main: [
      beside(
        shown('compatibility/space-check', {
          title: 'Will it stand there?',
          place: 'The spot at home',
        }),
        shown('compatibility/space-check', {
          title: 'Will it get in?',
          place: 'Your narrowest door',
          goes: 'through',
          turns: true,
          gap: 1,
        }),
      ),
      below(
        shown('checklists/what-is-included', {
          title: 'What comes with it',
          expected: ['Screws and tools', 'Assembly guide'],
        }),
      ),
    ],
  },
};
