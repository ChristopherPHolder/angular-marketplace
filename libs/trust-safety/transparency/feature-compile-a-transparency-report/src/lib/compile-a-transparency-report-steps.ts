import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Compile a transparency report” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Period',
    schema: {
      fields: [
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'to', label: 'To', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Contents',
    schema: {
      fields: [
        {
          name: 'sections',
          label: 'Sections',
          type: 'choices',
          required: true,
          options: toOptions([
            'Notices',
            'Own measures',
            'Appeals',
            'Automated tools',
            'Authority orders',
          ]),
        },
        {
          name: 'languages',
          label: 'Languages',
          type: 'choices',
          required: true,
          options: toOptions(['German', 'English', 'French']),
        },
      ],
    },
  },
];
