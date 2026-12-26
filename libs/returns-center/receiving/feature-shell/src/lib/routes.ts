import { toOptions } from '@marketplace/core/forms/util';
import { TASK_VIEWS } from '@marketplace/entities/task/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReceivingStore } from '@marketplace/returns-center/receiving/data-access';
import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';

/** Parcels arriving at the returns dock. */
export const routes = pagesOf(
  {
    domain: 'returns-center/receiving',
    access: 'permission',
    store: ReceivingStore,
    views: SHIPMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'inbound-returns',
      title: 'Inbound returns',
      intro: 'What is on the way back, and due when.',
      always: { direction: 'return' },
    },
    {
      page: 'detail',
      name: 'inbound-return',
      title: 'Inbound return',
    },
    {
      page: 'ask',
      name: 'receive-a-return',
      title: 'Receive a return',
      intro: 'Scan it, look once, move on.',
      submit: 'Book it in',
      done: 'The parcel is booked in and waits for inspection.',
      steps: [
        {
          name: 'Parcel',
          schema: {
            fields: [
              {
                name: 'trackingNumber',
                label: 'Tracking number',
                type: 'text',
                required: true,
              },
              {
                name: 'conditionBox',
                label: 'Condition of the box',
                type: 'choice',
                required: true,
                options: toOptions(['Intact', 'Damaged', 'Opened']),
              },
            ],
          },
        },
        {
          name: 'Contents',
          schema: {
            fields: [
              {
                name: 'piecesCounted',
                label: 'Pieces counted',
                type: 'number',
                required: true,
                min: 0,
                max: 1000,
              },
              {
                name: 'putWhere',
                label: 'Put it where',
                type: 'choice',
                options: toOptions([
                  'Inspection shelf',
                  'Quarantine',
                  'Straight back to stock',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'inbound-volume',
      title: 'Inbound volume',
      intro: 'Parcels expected this week against the hands available.',
      views: TASK_VIEWS,
      all: 'tasks',
    },
    {
      page: 'ask',
      name: 'flag-a-wrong-item',
      title: 'Flag a wrong item',
      intro: 'When the box holds something else.',
      submit: 'Flag it',
      done: 'The case goes to refunds with your note.',
      steps: [
        {
          name: 'Item',
          schema: {
            fields: [
              {
                name: 'trackingNumber',
                label: 'Tracking number',
                type: 'text',
                required: true,
              },
              {
                name: 'wasInside',
                label: 'What was inside',
                type: 'long-text',
                required: true,
              },
              {
                name: 'picturesTaken',
                label: 'Pictures taken',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
