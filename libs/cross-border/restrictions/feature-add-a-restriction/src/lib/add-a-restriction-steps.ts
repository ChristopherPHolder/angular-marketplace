import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Add a restriction” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Restriction',
    schema: {
      fields: [
        { name: 'country', label: 'Country', type: 'text', required: true },
        {
          name: 'restricted',
          label: 'What is restricted',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Legal',
    schema: {
      fields: [
        {
          name: 'kind',
          label: 'Kind',
          type: 'choice',
          required: true,
          options: toOptions([
            'Banned',
            'Needs a licence',
            'Age limit',
            'Special labelling',
          ]),
        },
        { name: 'source', label: 'Source', type: 'link' },
        { name: 'from', label: 'From', type: 'date' },
      ],
    },
  },
];
