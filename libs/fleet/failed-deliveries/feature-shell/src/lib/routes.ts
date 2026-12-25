import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { FailedDeliveriesStore } from '@marketplace/fleet/failed-deliveries/data-access';
import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';

/** What did not reach anybody. */
export const routes = pagesOf(
  {
    domain: 'fleet/failed-deliveries',
    access: 'permission',
    store: FailedDeliveriesStore,
    views: SHIPMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'failed-deliveries',
      title: 'Failed deliveries',
      intro: 'Stops where nobody opened, or the address was wrong.',
      always: { status: 'delayed' },
    },
    {
      page: 'ask',
      name: 'try-again',
      title: 'Try again',
      intro: 'Ask the buyer what would work before you pick a day.',
      submit: 'Plan another try',
      done: 'Planned. We tell the buyer the new day.',
      steps: [
        {
          name: 'When',
          schema: {
            fields: [
              {
                name: 'newDay',
                label: 'New day',
                type: 'date',
                required: true,
              },
              {
                name: 'timeDay',
                label: 'Time of day',
                type: 'choice',
                options: toOptions(['Morning', 'Afternoon', 'Evening']),
              },
            ],
          },
        },
        {
          name: 'Instructions',
          schema: {
            fields: [
              {
                name: 'whereMayWe',
                label: 'Where may we leave it?',
                type: 'text',
              },
              {
                name: 'messageDriver',
                label: 'Message to the driver',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
