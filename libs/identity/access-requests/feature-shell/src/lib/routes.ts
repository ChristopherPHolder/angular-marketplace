import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AccessRequestsStore } from '@marketplace/identity/access-requests/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Asking for more rights. */
export const routes = pagesOf(
  {
    domain: 'identity/access-requests',
    access: 'permission',
    store: AccessRequestsStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'access-requests',
      title: 'Access requests',
      intro: 'Requests waiting and decided.',
    },
    {
      page: 'detail',
      name: 'access-request',
      title: 'Access request',
    },
    {
      page: 'ask',
      name: 'ask-for-access',
      title: 'Ask for access',
      intro: 'Say what you need and for how long.',
      submit: 'Ask for access',
      done: 'Your request is with the owner of the role.',
      steps: [
        {
          name: 'Access',
          schema: {
            fields: [
              {
                name: 'roleSystem',
                label: 'Role or system',
                type: 'text',
                required: true,
              },
              { name: 'neededUntil', label: 'Needed until', type: 'date' },
            ],
          },
        },
        {
          name: 'Reason',
          schema: {
            fields: [
              {
                name: 'need',
                label: 'What you need it for',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'request-turnaround',
      title: 'Request turnaround',
      intro: 'How long people wait for access.',
    },
    {
      page: 'ask',
      name: 'approve-access',
      title: 'Approve access',
      intro: 'Grant the least that does the job.',
      submit: 'Decide',
      done: 'The decision is recorded and the person is told.',
      steps: [
        {
          name: 'Request',
          schema: {
            fields: [
              {
                name: 'requestNumber',
                label: 'Request number',
                type: 'text',
                required: true,
              },
              {
                name: 'decision',
                label: 'Decision',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Approve',
                  'Approve for less time',
                  'Refuse',
                ]),
              },
            ],
          },
        },
        {
          name: 'Note',
          schema: {
            fields: [
              {
                name: 'reason',
                label: 'Reason',
                type: 'long-text',
                required: true,
              },
              { name: 'ends', label: 'Ends on', type: 'date' },
            ],
          },
        },
      ],
    },
  ],
);
