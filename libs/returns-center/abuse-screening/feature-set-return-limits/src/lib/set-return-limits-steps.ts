import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Set return limits” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set return limits',
    schema: {
      fields: [
        {
          name: 'returnsAllowedNinety',
          label: 'Returns allowed in ninety days',
          type: 'number',
          required: true,
          min: 1,
          max: 100,
        },
        {
          name: 'shareOrdersReturned',
          label: 'Share of orders returned in percent',
          type: 'number',
          min: 1,
          max: 100,
        },
        {
          name: 'aboveLimit',
          label: 'Above the limit',
          type: 'choice',
          required: true,
          options: toOptions([
            'Check by hand',
            'No free label',
            'Block new returns',
          ]),
        },
      ],
    },
  },
];
