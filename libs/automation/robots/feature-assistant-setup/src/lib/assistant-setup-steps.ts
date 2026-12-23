import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Assistant setup” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Job',
    schema: {
      fields: [
        {
          name: 'nameAssistant',
          label: 'Name of the assistant',
          type: 'text',
          required: true,
        },
        {
          name: 'should',
          label: 'What should it do?',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Limits',
    schema: {
      fields: [
        {
          name: 'mayAnswerBuyers',
          label: 'May answer buyers on its own',
          type: 'yes-no',
        },
        {
          name: 'mostMoneyMay',
          label: 'Most money it may give back',
          type: 'number',
          min: 0,
          max: 500,
        },
        {
          name: 'handOverWhen',
          label: 'Hand over when',
          type: 'choice',
          required: true,
          options: toOptions([
            'It is unsure',
            'Somebody is upset',
            'Money is involved',
          ]),
        },
      ],
    },
  },
];
