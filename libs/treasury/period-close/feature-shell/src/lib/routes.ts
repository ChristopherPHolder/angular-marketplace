import { pagesOf } from '@marketplace/core/kinds/feature';
import { PeriodCloseStore } from '@marketplace/treasury/period-close/data-access';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';

/** Closing the books at the end of a month. */
export const routes = pagesOf(
  {
    domain: 'treasury/period-close',
    access: 'permission',
    store: PeriodCloseStore,
    views: TASK_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'close-checklists',
      title: 'Close checklists',
      intro: 'Close tasks and their state.',
    },
    {
      page: 'detail',
      name: 'close-task',
      title: 'Close task',
    },
    {
      page: 'create',
      name: 'add-a-close-task',
      title: 'Add a close task',
      intro: 'Put a step on the month-end list.',
      submit: 'Add it',
      done: 'The task is on the list.',
    },
    {
      page: 'overview',
      name: 'close-progress',
      title: 'Close progress',
      intro: 'How far the close has come.',
      notes: [
        {
          heading: 'Same order',
          text: 'A fixed sequence stops people waiting for each other.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'sign-off-a-period',
      title: 'Sign off a period',
      intro: 'Confirm that the month is complete.',
      submit: 'Sign off',
      done: 'The period is closed.',
      steps: [
        {
          name: 'Sign-off',
          schema: {
            fields: [
              {
                name: 'periodEnding',
                label: 'Period ending on',
                type: 'date',
                required: true,
              },
              {
                name: 'allAccountsAre',
                label: 'All accounts are reconciled',
                type: 'yes-no',
                required: true,
              },
              { name: 'remarks', label: 'Remarks', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
