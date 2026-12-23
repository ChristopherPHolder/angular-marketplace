import { FormStep } from '@marketplace/core/forms/util';

/** What “Register a visitor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Register a visitor',
    schema: {
      fields: [
        {
          name: 'guestName',
          label: 'Guest name',
          type: 'text',
          required: true,
        },
        { name: 'companyGuest', label: 'Company of the guest', type: 'text' },
        {
          name: 'dayVisit',
          label: 'Day of visit',
          type: 'date',
          required: true,
        },
        { name: 'host', label: 'Host', type: 'text', required: true },
      ],
    },
  },
];
