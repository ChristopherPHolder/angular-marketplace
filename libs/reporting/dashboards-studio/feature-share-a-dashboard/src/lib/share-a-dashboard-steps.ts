import { FormStep } from '@marketplace/core/forms/util';

/** What “Share a dashboard” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Share a dashboard',
    schema: {
      fields: [
        {
          name: 'dashboardTitle',
          label: 'Dashboard title',
          type: 'text',
          required: true,
        },
        {
          name: 'eMailAddresses',
          label: 'With e-mail addresses',
          type: 'long-text',
          required: true,
        },
        { name: 'theyMayChange', label: 'They may change it', type: 'yes-no' },
      ],
    },
  },
];
