import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Advanced search” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'What',
    schema: {
      fields: [
        { name: 'allTheseWords', label: 'All of these words', type: 'text' },
        { name: 'noneTheseWords', label: 'None of these words', type: 'text' },
        { name: 'exactPhrase', label: 'Exact phrase', type: 'text' },
      ],
    },
  },
  {
    name: 'Where and how much',
    schema: {
      fields: [
        { name: 'place', label: 'Place', type: 'text' },
        {
          name: 'withinManyKilometres',
          label: 'Within how many kilometres',
          type: 'number',
          min: 1,
          max: 500,
        },
        {
          name: 'lowestPrice',
          label: 'Lowest price',
          type: 'number',
          min: 0,
          max: 1000000,
        },
        {
          name: 'highestPrice',
          label: 'Highest price',
          type: 'number',
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
  {
    name: 'Details',
    schema: {
      fields: [
        { name: 'onlyPictures', label: 'Only with pictures', type: 'yes-no' },
        {
          name: 'addedWithin',
          label: 'Added within',
          type: 'choice',
          options: toOptions(['Today', 'This week', 'This month', 'Any time']),
        },
      ],
    },
  },
];
