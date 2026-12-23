import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set a tax responsibility” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Where',
    schema: {
      fields: [
        {
          name: 'country',
          label: 'Country',
          type: 'choice',
          required: true,
          options: toOptions(['Austria', 'Germany', 'France', 'Italy']),
        },
        {
          name: 'appliesFrom',
          label: 'Applies from',
          type: 'date',
          required: true,
        },
      ],
    },
  },
  {
    name: 'When',
    schema: {
      fields: [
        {
          name: 'weCollect',
          label: 'We collect for',
          type: 'choices',
          required: true,
          options: toOptions([
            'Imports from outside the union',
            'Sellers abroad',
            'Digital goods',
          ]),
        },
        { name: 'legalBasis', label: 'Legal basis', type: 'long-text' },
      ],
    },
  },
];
