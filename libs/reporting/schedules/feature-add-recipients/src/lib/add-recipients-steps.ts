import { FormStep } from '@marketplace/core/forms/util';

/** What “Add recipients” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Add recipients',
    schema: {
      fields: [
        {
          name: 'scheduleName',
          label: 'Schedule name',
          type: 'text',
          required: true,
        },
        {
          name: 'eMailAddresses',
          label: 'E-mail addresses',
          type: 'long-text',
          required: true,
        },
        {
          name: 'sendLatestOne',
          label: 'Send the latest one now',
          type: 'yes-no',
        },
      ],
    },
  },
];
