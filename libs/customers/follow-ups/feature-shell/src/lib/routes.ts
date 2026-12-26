import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FollowUpsStore } from '@marketplace/customers/follow-ups/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Promises to get back to somebody. */
export const routes = pagesOf(
  {
    domain: 'customers/follow-ups',
    access: 'permission',
    store: FollowUpsStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'follow-ups',
      title: 'Follow-ups',
      intro: 'Who waits to hear from you, and by when.',
      always: { kind: 'follow-up' },
    },
    {
      page: 'ask',
      name: 'plan-a-follow-up',
      title: 'Plan a follow-up',
      intro: 'Write down what you promised.',
      submit: 'Plan it',
      done: 'Planned. We remind you that morning.',
      about: 'user',
      steps: [
        {
          name: 'Who',
          schema: {
            fields: [
              {
                name: 'customer',
                label: 'Customer',
                type: 'text',
                required: true,
              },
              { name: 'due', label: 'Due on', type: 'date', required: true },
            ],
          },
        },
        {
          name: 'What',
          schema: {
            fields: [
              {
                name: 'didPromise',
                label: 'What did you promise?',
                type: 'long-text',
                required: true,
              },
              {
                name: 'important',
                label: 'How important?',
                type: 'choice',
                options: toOptions(['Low', 'Normal', 'High']),
              },
            ],
          },
        },
      ],
    },
  ],
);
