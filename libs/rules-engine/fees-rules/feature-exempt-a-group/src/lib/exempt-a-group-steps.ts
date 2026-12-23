import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Exempt a group” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Exemption',
    schema: {
      fields: [
        { name: 'surcharge', label: 'Surcharge', type: 'text', required: true },
        {
          name: 'group',
          label: 'Group',
          type: 'choice',
          required: true,
          options: toOptions([
            'Business accounts',
            'Loyalty members',
            'Charities',
            'Staff',
          ]),
        },
      ],
    },
  },
  {
    name: 'Term',
    schema: {
      fields: [
        { name: 'until', label: 'Until', type: 'date' },
        { name: 'why', label: 'Why', type: 'long-text' },
      ],
    },
  },
];
