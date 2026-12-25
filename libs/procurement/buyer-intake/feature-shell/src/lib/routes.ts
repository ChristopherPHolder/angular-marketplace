import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BuyerIntakeStore } from '@marketplace/procurement/buyer-intake/data-access';
import { REQUISITION_VIEWS } from '@marketplace/entities/requisition/ui';

/** The first stop for requests that need a buyer. */
export const routes = pagesOf(
  {
    domain: 'procurement/buyer-intake',
    access: 'signed-in',
    store: BuyerIntakeStore,
    views: REQUISITION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'intake-requests',
      title: 'Intake requests',
      intro: 'New wishes waiting to be sorted and handled.',
    },
    {
      page: 'detail',
      name: 'intake-request',
      title: 'Intake request',
    },
    {
      page: 'ask',
      name: 'new-intake-request',
      title: 'New intake request',
      intro: 'For anything that needs advice, a contract or a new supplier.',
      submit: 'Send it',
      done: 'It is in the queue. A buyer picks it up soon.',
      steps: [
        {
          name: 'Request',
          schema: {
            fields: [
              {
                name: 'shortTitle',
                label: 'Short title',
                type: 'text',
                required: true,
              },
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                options: toOptions(['Goods', 'Service', 'Software', 'Other']),
              },
              {
                name: 'describeNeed',
                label: 'Describe the need',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Frame',
          schema: {
            fields: [
              {
                name: 'estimatedSpend',
                label: 'Estimated spend',
                type: 'number',
                min: 0,
                max: 10000000,
              },
              { name: 'neededBy', label: 'Needed by', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'intake-turnaround',
      title: 'Intake turnaround',
      intro: 'How long requests take from asking to answer.',
      notes: [
        {
          heading: 'Speed it up',
          text: 'Requests with a budget and a date are handled faster.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'route-an-intake-request',
      title: 'Route an intake request',
      intro: 'Pick who is best placed to handle it.',
      submit: 'Route it',
      done: 'Sent on to the right team.',
      steps: [
        {
          name: 'Route',
          schema: {
            fields: [
              {
                name: 'requestNumber',
                label: 'Request number',
                type: 'text',
                required: true,
              },
              {
                name: 'send',
                label: 'Send to',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Category buyer',
                  'Legal',
                  'IT',
                  'Finance',
                ]),
              },
              { name: 'urgent', label: 'Urgent', type: 'yes-no' },
              { name: 'note', label: 'Note', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
