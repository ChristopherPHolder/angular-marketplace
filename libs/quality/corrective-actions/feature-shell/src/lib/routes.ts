import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CorrectiveActionsStore } from '@marketplace/quality/corrective-actions/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Fixing the cause so it does not return. */
export const routes = pagesOf(
  {
    domain: 'quality/corrective-actions',
    access: 'permission',
    store: CorrectiveActionsStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'corrective-actions',
      title: 'Corrective actions',
      intro: 'Actions underway and overdue.',
    },
    {
      page: 'detail',
      name: 'corrective-action',
      title: 'Corrective action',
    },
    {
      page: 'create',
      name: 'open-a-corrective-action',
      title: 'Open a corrective action',
      intro: 'Name the cause and what will change.',
      submit: 'Open it',
      done: 'The action is open.',
    },
    {
      page: 'overview',
      name: 'action-effectiveness',
      title: 'Action effectiveness',
      intro: 'Whether fixed faults stayed fixed.',
      notes: [
        {
          heading: 'Wait before praise',
          text: 'Check again after three deliveries, not after one.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'verify-an-action',
      title: 'Verify an action',
      intro: 'Look for proof that the change works.',
      submit: 'Verify',
      done: 'The verification is recorded.',
      steps: [
        {
          name: 'Proof',
          schema: {
            fields: [
              {
                name: 'actionTitle',
                label: 'Action title',
                type: 'text',
                required: true,
              },
              {
                name: 'didFaultReturn',
                label: 'Did the fault return?',
                type: 'choice',
                required: true,
                options: toOptions(['No', 'Once', 'Often']),
              },
              { name: 'evidence', label: 'Evidence', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
