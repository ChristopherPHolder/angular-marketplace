import { FormStep } from '@marketplace/core/forms/util';

/** What “Set up provisioning” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set up provisioning',
    schema: {
      fields: [
        { name: 'directoryAddress', label: 'Directory address', type: 'link' },
        { name: 'accessToken', label: 'Access token', type: 'password' },
        {
          name: 'createMissingAccounts',
          label: 'Create missing accounts',
          type: 'yes-no',
        },
        {
          name: 'disableAccountsRemoved',
          label: 'Disable accounts removed there',
          type: 'yes-no',
        },
      ],
    },
  },
];
