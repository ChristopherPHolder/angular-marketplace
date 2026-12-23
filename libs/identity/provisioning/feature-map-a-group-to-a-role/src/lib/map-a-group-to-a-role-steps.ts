import { FormStep } from '@marketplace/core/forms/util';

/** What “Map a group to a role” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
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
];
