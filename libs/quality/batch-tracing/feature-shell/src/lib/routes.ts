import { pagesOf } from '@marketplace/core/kinds/feature';
import { BatchTracingStore } from '@marketplace/quality/batch-tracing/data-access';
import { STOCK_MOVEMENT_VIEWS } from '@marketplace/entities/stock-movement/ui';

/** Where each batch came from and went. */
export const routes = pagesOf(
  {
    domain: 'quality/batch-tracing',
    access: 'permission',
    store: BatchTracingStore,
    views: STOCK_MOVEMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'batches',
      title: 'Batches',
      intro: 'Movements of batches in and out.',
    },
    {
      page: 'detail',
      name: 'batch-record',
      title: 'Batch record',
    },
    {
      page: 'ask',
      name: 'register-a-batch',
      title: 'Register a batch',
      intro: 'Give incoming goods a number you can follow.',
      submit: 'Register it',
      done: 'The batch is registered.',
      steps: [
        {
          name: 'Batch',
          schema: {
            fields: [
              {
                name: 'batchNumber',
                label: 'Batch number',
                type: 'text',
                required: true,
              },
              {
                name: 'itemHolds',
                label: 'Item it holds',
                type: 'text',
                required: true,
              },
              {
                name: 'quantityReceived',
                label: 'Quantity received',
                type: 'number',
                required: true,
                min: 1,
                max: 1000000,
              },
              { name: 'bestBefore', label: 'Best before', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'batch-spread',
      title: 'Batch spread',
      intro: 'Which shops and buyers a batch reached.',
      notes: [
        {
          heading: 'Practice',
          text: 'Trace one batch a month, before you have to do it in a hurry.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'quarantine-a-batch',
      title: 'Quarantine a batch',
      intro: 'Stop every piece of a batch from being sold.',
      submit: 'Quarantine',
      done: 'The batch is blocked everywhere.',
      steps: [
        {
          name: 'Quarantine',
          schema: {
            fields: [
              {
                name: 'batchBlock',
                label: 'Batch to block',
                type: 'text',
                required: true,
              },
              {
                name: 'reasonBlocking',
                label: 'Reason for blocking',
                type: 'long-text',
                required: true,
              },
              {
                name: 'tellShopsNow',
                label: 'Tell the shops now',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
