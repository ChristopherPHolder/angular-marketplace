import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Approve a contractor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Approve a contractor',
    schema: {
      fields: [
        {
          name: 'contractorName',
          label: 'Contractor name',
          type: 'text',
          required: true,
        },
        {
          name: 'insuranceValidUntil',
          label: 'Insurance valid until',
          type: 'date',
          required: true,
        },
        {
          name: 'trade',
          label: 'Trade',
          type: 'choice',
          required: true,
          options: toOptions([
            'Electrical',
            'Plumbing',
            'Heating',
            'Cleaning',
            'Building',
          ]),
        },
      ],
    },
  },
];
