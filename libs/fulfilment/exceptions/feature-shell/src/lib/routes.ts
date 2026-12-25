import { ORDER_VIEWS } from '@marketplace/entities/order/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ExceptionsStore } from '@marketplace/fulfilment/exceptions/data-access';
import { CASE_VIEWS } from '@marketplace/entities/case/ui';

/** Orders that fell off the normal path. */
export const routes = pagesOf(
  {
    domain: 'fulfilment/exceptions',
    access: 'permission',
    store: ExceptionsStore,
    views: CASE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'order-exceptions',
      title: 'Order exceptions',
      intro: 'What is stuck, and why.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'detail',
      name: 'order-exception',
      title: 'Order exception',
    },
    {
      page: 'ask',
      name: 'resolve-an-exception',
      title: 'Resolve an exception',
      intro: 'Say what you did, so it happens less.',
      submit: 'Resolve',
      done: 'The order is moving again.',
      about: 'case',
      steps: [
        {
          name: 'Fix',
          schema: {
            fields: [
              {
                name: 'caseNumber',
                label: 'Case number',
                type: 'text',
                required: true,
              },
              {
                name: 'did',
                label: 'What you did',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Reshipped',
                  'Refunded',
                  'Address corrected',
                  'Cancelled the order',
                ]),
              },
            ],
          },
        },
        {
          name: 'Note',
          schema: {
            fields: [
              { name: 'caused', label: 'What caused it', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'exception-causes',
      title: 'Exception causes',
      intro: 'The reasons orders get stuck, most frequent first.',
      views: ORDER_VIEWS,
      all: 'orders',
    },
    {
      page: 'ask',
      name: 'reassign-exceptions',
      title: 'Reassign exceptions',
      intro: 'Share the pile when somebody is away.',
      submit: 'Reassign',
      done: 'The cases have a new owner.',
      about: 'case',
      steps: [
        {
          name: 'Move',
          schema: {
            fields: [
              {
                name: 'fromPerson',
                label: 'From person',
                type: 'text',
                required: true,
              },
              {
                name: 'person',
                label: 'To person',
                type: 'text',
                required: true,
              },
              {
                name: 'onlyUrgentOnes',
                label: 'Only urgent ones',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
