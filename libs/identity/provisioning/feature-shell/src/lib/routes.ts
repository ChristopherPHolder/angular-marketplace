import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProvisioningStore } from '@marketplace/identity/provisioning/data-access';
import { SYNC_RUN_VIEWS } from '@marketplace/entities/sync-run/ui';

/** Accounts created and removed automatically. */
export const routes = pagesOf(
  {
    domain: 'identity/provisioning',
    access: 'permission',
    store: ProvisioningStore,
    views: SYNC_RUN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'provisioning-runs',
      title: 'Provisioning runs',
      intro: 'Each exchange with a directory.',
    },
    {
      page: 'detail',
      name: 'provisioning-run',
      title: 'Provisioning run',
    },
    {
      page: 'settings',
      name: 'set-up-provisioning',
      title: 'Set up provisioning',
      intro: 'People join and leave, and their access follows.',
      submit: 'Save provisioning',
      done: 'Accounts follow the directory from the next run.',
      steps: [
        {
          name: 'Source',
          schema: {
            fields: [
              {
                name: 'directoryAddress',
                label: 'Directory address',
                type: 'link',
              },
              { name: 'accessToken', label: 'Access token', type: 'password' },
            ],
          },
        },
        {
          name: 'Behaviour',
          schema: {
            fields: [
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
      ],
    },
    {
      page: 'overview',
      name: 'provisioning-coverage',
      title: 'Provisioning coverage',
      intro: 'Accounts the directory knows, and orphans.',
    },
    {
      page: 'ask',
      name: 'map-a-group-to-a-role',
      title: 'Map a group to a role',
      intro: 'Decide access by team, not one by one.',
      submit: 'Map it',
      done: 'Members of the group get the role at the next run.',
      about: 'user',
      steps: [
        {
          name: 'Mapping',
          schema: {
            fields: [
              {
                name: 'directoryGroup',
                label: 'Directory group',
                type: 'text',
                required: true,
              },
              { name: 'role', label: 'Role', type: 'text', required: true },
            ],
          },
        },
        {
          name: 'Scope',
          schema: {
            fields: [
              {
                name: 'applyExistingMembers',
                label: 'Apply to existing members',
                type: 'yes-no',
              },
              { name: 'note', label: 'Note', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
