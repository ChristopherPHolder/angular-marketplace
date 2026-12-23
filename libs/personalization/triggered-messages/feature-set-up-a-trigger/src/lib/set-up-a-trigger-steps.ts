import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set up a trigger” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'When',
    schema: {
      fields: [
        {
          name: 'event',
          label: 'Event',
          type: 'choice',
          required: true,
          options: toOptions([
            'Basket left',
            'Price dropped',
            'Back in stock',
            'No visit in a month',
          ]),
        },
        {
          name: 'waitHours',
          label: 'Wait hours',
          type: 'number',
          min: 0,
          max: 720,
        },
      ],
    },
  },
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'templateName',
          label: 'Template name',
          type: 'text',
          required: true,
        },
        {
          name: 'channel',
          label: 'Channel',
          type: 'choice',
          required: true,
          options: toOptions(['E-mail', 'Push', 'Text message']),
        },
      ],
    },
  },
];
