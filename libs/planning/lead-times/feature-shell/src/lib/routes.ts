import { pagesOf } from '@marketplace/core/kinds/feature';
import { LeadTimesStore } from '@marketplace/planning/lead-times/data-access';
import { METRIC_VIEWS } from '@marketplace/entities/metric/ui';

/** How long goods take to arrive. */
export const routes = pagesOf(
  {
    domain: 'planning/lead-times',
    access: 'permission',
    store: LeadTimesStore,
    views: METRIC_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'lead-times',
      title: 'Lead times',
      intro: 'Measured lead times by supplier.',
    },
    {
      page: 'detail',
      name: 'lead-time-record',
      title: 'Lead time record',
    },
    {
      page: 'ask',
      name: 'adjust-a-lead-time',
      title: 'Adjust a lead time',
      intro: 'Set what planners should count on.',
      submit: 'Adjust',
      done: 'Planning uses the new time.',
      steps: [
        {
          name: 'Lead time',
          schema: {
            fields: [
              {
                name: 'supplierConcerned',
                label: 'Supplier concerned',
                type: 'text',
                required: true,
              },
              { name: 'itemGroup', label: 'Item group', type: 'text' },
              {
                name: 'daysFromOrder',
                label: 'Days from order to door',
                type: 'number',
                required: true,
                min: 1,
                max: 400,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'lead-time-trends',
      title: 'Lead time trends',
      intro: 'Whether deliveries get slower.',
      notes: [
        {
          heading: 'Creeping delays',
          text: 'Two days more each quarter goes unnoticed until the shelf is empty.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'flag-a-disruption',
      title: 'Flag a disruption',
      intro: 'A strike, a storm or a closed port.',
      submit: 'Flag it',
      done: 'The planners are warned.',
      steps: [
        {
          name: 'Disruption',
          schema: {
            fields: [
              {
                name: 'happened',
                label: 'What happened?',
                type: 'text',
                required: true,
              },
              {
                name: 'whoAffected',
                label: 'Who is affected',
                type: 'long-text',
                required: true,
              },
              {
                name: 'expectedExtraDays',
                label: 'Expected extra days',
                type: 'number',
                min: 0,
                max: 365,
              },
            ],
          },
        },
      ],
    },
  ],
);
