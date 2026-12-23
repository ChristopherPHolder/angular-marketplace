import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set a purchase limit” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'itemCategory',
          label: 'Item or category',
          type: 'text',
          required: true,
        },
        {
          name: 'mostPerShopper',
          label: 'Most per shopper',
          type: 'number',
          required: true,
          min: 1,
          max: 1000,
        },
      ],
    },
  },
  {
    name: 'Window',
    schema: {
      fields: [
        {
          name: 'countedOver',
          label: 'Counted over',
          type: 'choice',
          required: true,
          options: toOptions([
            'One order',
            'One day',
            'One week',
            'The whole campaign',
          ]),
        },
        {
          name: 'messageShownShopper',
          label: 'Message shown to the shopper',
          type: 'text',
        },
      ],
    },
  },
];
