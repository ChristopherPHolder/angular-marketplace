import { FormStep } from '@marketplace/core/forms/util';

/** What “Build an onboarding checklist” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Build an onboarding checklist',
    schema: {
      fields: [
        { name: 'verifyIdentity', label: 'Verify identity', type: 'yes-no' },
        { name: 'addBankDetails', label: 'Add bank details', type: 'yes-no' },
        {
          name: 'publishFirstListing',
          label: 'Publish a first listing',
          type: 'yes-no',
        },
        { name: 'setUpDelivery', label: 'Set up delivery', type: 'yes-no' },
        {
          name: 'daysUntilReminder',
          label: 'Days until a reminder',
          type: 'number',
          min: 1,
          max: 30,
        },
        {
          name: 'extraStepWords',
          label: 'Extra step in your words',
          type: 'long-text',
        },
      ],
    },
  },
];
