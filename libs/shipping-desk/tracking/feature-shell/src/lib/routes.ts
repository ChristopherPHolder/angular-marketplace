import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TrackingStore } from '@marketplace/shipping-desk/tracking/data-access';
import { NOTIFICATION_VIEWS } from '@marketplace/entities/notification/ui';

/** Following parcels and telling people. */
export const routes = pagesOf(
  {
    domain: 'shipping-desk/tracking',
    access: 'permission',
    store: TrackingStore,
    views: NOTIFICATION_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'tracking-events',
      title: 'Tracking events',
      intro: 'Scans and messages from carriers.',
    },
    {
      page: 'detail',
      name: 'tracking-timeline',
      title: 'Tracking timeline',
      views: SHIPMENT_VIEWS,
      one: 'shipment',
      all: 'shipments',
    },
    {
      page: 'ask',
      name: 'report-a-tracking-fault',
      title: 'Report a tracking fault',
      intro: 'When the scan says one thing and the doorstep another.',
      submit: 'Report it',
      done: 'We ask the carrier.',
      steps: [
        {
          name: 'Fault',
          schema: {
            fields: [
              {
                name: 'trackingNumber',
                label: 'Tracking number',
                type: 'text',
                required: true,
              },
              {
                name: 'problem',
                label: 'Problem',
                type: 'choice',
                required: true,
                options: toOptions([
                  'No scans',
                  'Wrong status',
                  'Marked delivered but missing',
                  'Wrong address',
                ]),
              },
            ],
          },
        },
        {
          name: 'Detail',
          schema: {
            fields: [
              {
                name: 'buyerSays',
                label: 'What the buyer says',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'tracking-coverage',
      title: 'Tracking coverage',
      intro: 'Parcels with scans against parcels gone quiet.',
      views: SHIPMENT_VIEWS,
      all: 'shipments',
    },
    {
      page: 'ask',
      name: 'design-tracking-messages',
      title: 'Design tracking messages',
      intro: 'Say where the parcel is, in our voice.',
      submit: 'Save the message',
      done: 'Buyers get this text from now.',
      steps: [
        {
          name: 'Message',
          schema: {
            fields: [
              {
                name: 'moment',
                label: 'Moment',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Sent',
                  'Out for delivery',
                  'Delayed',
                  'Delivered',
                ]),
              },
              {
                name: 'subjectLine',
                label: 'Subject line',
                type: 'text',
                required: true,
              },
              {
                name: 'text',
                label: 'Text',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
