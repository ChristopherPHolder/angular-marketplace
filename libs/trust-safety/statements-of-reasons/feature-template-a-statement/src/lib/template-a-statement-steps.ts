import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Template a statement” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Template',
    schema: {
      fields: [
        {
          name: 'nameTemplate',
          label: 'Name of the template',
          type: 'text',
          required: true,
        },
        {
          name: 'whichRestriction',
          label: 'For which restriction',
          type: 'choice',
          required: true,
          options: toOptions([
            'Removal',
            'Lower ranking',
            'Payout hold',
            'Suspension',
          ]),
        },
      ],
    },
  },
  {
    name: 'Text',
    schema: {
      fields: [
        {
          name: 'standardWording',
          label: 'Standard wording',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];
