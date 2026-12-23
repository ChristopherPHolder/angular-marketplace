import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Arrange brand modules” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Store',
    schema: {
      fields: [
        {
          name: 'brandName',
          label: 'Brand name',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Modules',
    schema: {
      fields: [
        {
          name: 'firstModule',
          label: 'First module',
          type: 'choice',
          required: true,
          options: toOptions([
            'Story',
            'New arrivals',
            'Bestsellers',
            'Offers',
          ]),
        },
        {
          name: 'secondModule',
          label: 'Second module',
          type: 'choice',
          options: toOptions([
            'Story',
            'New arrivals',
            'Bestsellers',
            'Offers',
          ]),
        },
        {
          name: 'thirdModule',
          label: 'Third module',
          type: 'choice',
          options: toOptions([
            'Story',
            'New arrivals',
            'Bestsellers',
            'Offers',
          ]),
        },
      ],
    },
  },
];
