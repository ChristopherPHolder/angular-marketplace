import { toOptions } from '@marketplace/core/forms/util';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ApprovalsStore } from '@marketplace/automation/approvals/data-access';
import { WORKFLOW_VIEWS } from '@marketplace/entities/workflow/ui';

/** Who has to say yes. */
export const routes = pagesOf(
  {
    domain: 'automation/approvals',
    access: 'permission',
    store: ApprovalsStore,
    views: WORKFLOW_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'approval-chains',
      title: 'Approval chains',
      intro: 'Which things need a yes, and from whom.',
    },
    {
      page: 'ask',
      name: 'approval-chain-editor',
      title: 'Approval chain editor',
      intro: 'Say who decides, and what happens when nobody answers.',
      submit: 'Save the chain',
      done: 'The chain is saved. It applies from the next request on.',
      steps: [
        {
          name: 'When',
          schema: {
            fields: [
              {
                name: 'needsYes',
                label: 'What needs a yes?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'A purchase',
                  'A refund',
                  'A new listing',
                  'A price change',
                ]),
              },
              {
                name: 'fromWhichAmount',
                label: 'From which amount',
                type: 'number',
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
        {
          name: 'Who',
          schema: {
            fields: [
              {
                name: 'firstDecide',
                label: 'First to decide',
                type: 'text',
                required: true,
              },
              { name: 'secondDecide', label: 'Second to decide', type: 'text' },
              {
                name: 'afterManyDays',
                label: 'After how many days it moves on',
                type: 'number',
                required: true,
                min: 1,
                max: 30,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'list',
      name: 'my-approvals',
      title: 'My approvals',
      intro: 'What waits for your yes, the most urgent first.',
      views: TASK_VIEWS,
      all: 'tasks',
    },
  ],
);
