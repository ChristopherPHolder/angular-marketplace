import { TASK_VIEWS } from '@marketplace/entities/task/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PeakReadinessStore } from '@marketplace/fulfilment/peak-readiness/data-access';
import { PLAN_VIEWS } from '@marketplace/entities/plan/ui';

/** Getting ready for the busiest weeks. */
export const routes = pagesOf(
  {
    domain: 'fulfilment/peak-readiness',
    access: 'permission',
    store: PeakReadinessStore,
    views: PLAN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'peak-plans',
      title: 'Peak plans',
      intro: 'What is prepared for each peak.',
    },
    {
      page: 'detail',
      name: 'peak-plan',
      title: 'Peak plan',
      views: TASK_VIEWS,
      one: 'task',
      all: 'tasks',
    },
    {
      page: 'ask',
      name: 'draft-a-peak-plan',
      title: 'Draft a peak plan',
      intro: 'Start before the rush starts.',
      submit: 'Save the draft',
      done: 'The plan is ready to be worked on.',
      steps: [
        {
          name: 'Peak',
          schema: {
            fields: [
              {
                name: 'namePeak',
                label: 'Name of the peak',
                type: 'text',
                required: true,
              },
              { name: 'starts', label: 'Starts', type: 'date', required: true },
              { name: 'ends', label: 'Ends', type: 'date', required: true },
            ],
          },
        },
        {
          name: 'Volume',
          schema: {
            fields: [
              {
                name: 'ordersExpectedPer',
                label: 'Orders expected per day',
                type: 'number',
                required: true,
                min: 10,
                max: 1000000,
              },
              {
                name: 'extraStaffNeeded',
                label: 'Extra staff needed',
                type: 'number',
                min: 0,
                max: 1000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'peak-readiness',
      title: 'Peak readiness',
      intro: 'What is done and what is still open before the peak.',
      views: TASK_VIEWS,
      all: 'tasks',
    },
    {
      page: 'ask',
      name: 'book-extra-capacity',
      title: 'Book extra capacity',
      intro: 'More hands, more space or a late truck.',
      submit: 'Request it',
      done: 'The request has gone to the location.',
      steps: [
        {
          name: 'Capacity',
          schema: {
            fields: [
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Staff',
                  'Storage space',
                  'Carrier collection',
                  'Packing station',
                ]),
              },
              {
                name: 'location',
                label: 'Location',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'When',
          schema: {
            fields: [
              { name: 'from', label: 'From', type: 'date', required: true },
              { name: 'until', label: 'Until', type: 'date', required: true },
              {
                name: 'much',
                label: 'How much',
                type: 'number',
                min: 1,
                max: 10000,
              },
            ],
          },
        },
      ],
    },
  ],
);
