import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Start an access review” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Campaign',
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
          name: 'scope',
          label: 'Scope',
          type: 'choice',
          required: true,
          options: toOptions(['All roles', 'Admin roles', 'One system']),
        },
      ],
    },
  },
  {
    name: 'Schedule',
    schema: {
      fields: [
        { name: 'dueBy', label: 'Due by', type: 'date', required: true },
        {
          name: 'removeUnconfirmedRights',
          label: 'Remove unconfirmed rights',
          type: 'yes-no',
        },
      ],
    },
  },
];
