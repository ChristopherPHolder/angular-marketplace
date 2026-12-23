import { FormStep } from '@marketplace/core/forms/util';

/** What “Schedule a rule release” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Release',
    schema: {
      fields: [
        { name: 'ruleSet', label: 'Rule set', type: 'text', required: true },
        { name: 'day', label: 'Day', type: 'date', required: true },
        { name: 'timeDay', label: 'Time of day', type: 'text', required: true },
      ],
    },
  },
  {
    name: 'Rollout',
    schema: {
      fields: [
        {
          name: 'startSharePercent',
          label: 'Start with share in percent',
          type: 'number',
          min: 1,
          max: 100,
        },
        {
          name: 'rollBackBy',
          label: 'Roll back by itself if errors rise',
          type: 'yes-no',
        },
      ],
    },
  },
];
