import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { DataFlowsStore } from '@marketplace/automation/data-flows/data-access';
import { WORKFLOW_VIEWS } from '@marketplace/entities/workflow/ui';

/** Moving data from one place to another. */
export const routes = pagesOf(
  {
    domain: 'automation/data-flows',
    access: 'permission',
    store: DataFlowsStore,
    views: WORKFLOW_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'data-flows',
      title: 'Data flows',
      intro: 'What comes from where, goes where, and how often.',
    },
    {
      page: 'ask',
      name: 'data-flow-editor',
      title: 'Data flow editor',
      intro: 'From one system to another, with what to change on the way.',
      submit: 'Save the flow',
      done: 'The flow is saved. It runs for the first time tonight.',
      steps: [
        {
          name: 'From',
          schema: {
            fields: [
              { name: 'source', label: 'Source', type: 'text', required: true },
              {
                name: 'take',
                label: 'What to take',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Listings',
                  'Orders',
                  'People',
                  'Invoices',
                ]),
              },
            ],
          },
        },
        {
          name: 'On the way',
          schema: {
            fields: [
              {
                name: 'leaveOutRows',
                label: 'Leave out rows without a price',
                type: 'yes-no',
              },
              {
                name: 'turnPricesInto',
                label: 'Turn prices into our currency',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'To',
          schema: {
            fields: [
              { name: 'target', label: 'Target', type: 'text', required: true },
              {
                name: 'often',
                label: 'How often',
                type: 'choice',
                required: true,
                options: toOptions(['Every hour', 'Every night', 'Every week']),
              },
            ],
          },
        },
      ],
    },
  ],
);
