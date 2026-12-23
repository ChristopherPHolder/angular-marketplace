import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Pause placements” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Pause',
    schema: {
      fields: [
        {
          name: 'which',
          label: 'Which',
          type: 'choice',
          required: true,
          options: toOptions(['All', 'One page', 'One audience']),
        },
        {
          name: 'pageAudienceName',
          label: 'Page or audience name',
          type: 'text',
        },
      ],
    },
  },
  {
    name: 'Until',
    schema: {
      fields: [
        { name: 'resume', label: 'Resume on', type: 'date' },
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
      ],
    },
  },
];
