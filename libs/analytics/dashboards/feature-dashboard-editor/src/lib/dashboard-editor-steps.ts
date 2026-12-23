import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Dashboard editor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Dashboard editor',
    schema: {
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'numbers',
          label: 'Numbers',
          type: 'choices',
          required: true,
          options: toOptions([
            'Sales',
            'Visitors',
            'New sellers',
            'Open claims',
            'Answer time',
          ]),
        },
        {
          name: 'compare',
          label: 'Compare with',
          type: 'choice',
          options: toOptions(['The time before', 'Last year', 'Nothing']),
        },
        {
          name: 'share',
          label: 'Share with',
          type: 'choice',
          options: toOptions(['Only me', 'The team', 'Everyone']),
        },
      ],
    },
  },
];
