import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Create a rule set” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set',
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
          name: 'decides',
          label: 'What it decides',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Start',
    schema: {
      fields: [
        {
          name: 'whenRulesDisagree',
          label: 'When rules disagree',
          type: 'choice',
          required: true,
          options: toOptions([
            'First match wins',
            'Strictest wins',
            'All apply',
          ]),
        },
        { name: 'owner', label: 'Owner', type: 'text' },
      ],
    },
  },
];
