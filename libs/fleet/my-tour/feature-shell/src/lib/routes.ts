import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MyTourStore } from '@marketplace/fleet/my-tour/data-access';
import { ROUTE_VIEWS } from '@marketplace/entities/route/ui';

/** The round of whoever drives it. */
export const routes = pagesOf(
  {
    domain: 'fleet/my-tour',
    access: 'permission',
    store: MyTourStore,
    views: ROUTE_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'my-tour',
      title: 'My tour',
      intro: 'Your stops for today, in the order you drive them.',
      notes: [
        {
          heading: 'On the road',
          text: 'Don’t tap while you drive. Stop first, then mark the delivery.',
        },
      ],
    },
    {
      page: 'detail',
      name: 'stop',
      title: 'Stop',
      views: SHIPMENT_VIEWS,
      one: 'shipment',
      all: 'shipments',
    },
    {
      page: 'ask',
      name: 'proof-of-delivery',
      title: 'Proof of delivery',
      intro: 'Say who took it, or where you left it.',
      submit: 'Confirm the delivery',
      done: 'Delivered. The buyer has been told.',
      steps: [
        {
          name: 'Who',
          schema: {
            fields: [
              {
                name: 'nameWhoTook',
                label: 'Name of who took it',
                type: 'text',
                required: true,
              },
              {
                name: 'leftWhere',
                label: 'Left where',
                type: 'choice',
                options: toOptions([
                  'In person',
                  'With a neighbour',
                  'At the door',
                  'In a safe place',
                ]),
              },
            ],
          },
        },
        {
          name: 'Proof',
          schema: {
            fields: [
              {
                name: 'signatureTaken',
                label: 'Signature taken',
                type: 'yes-no',
              },
              { name: 'note', label: 'A note', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
