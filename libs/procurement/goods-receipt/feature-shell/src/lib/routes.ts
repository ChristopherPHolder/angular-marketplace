import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { GoodsReceiptStore } from '@marketplace/procurement/goods-receipt/data-access';
import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';

/** Recording what actually arrived. */
export const routes = pagesOf(
  {
    domain: 'procurement/goods-receipt',
    access: 'signed-in',
    store: GoodsReceiptStore,
    views: SHIPMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'expected-receipts',
      title: 'Expected receipts',
      intro: 'Deliveries on their way, soonest first.',
    },
    {
      page: 'detail',
      name: 'goods-receipt',
      title: 'Goods receipt',
    },
    {
      page: 'ask',
      name: 'record-a-receipt',
      title: 'Record a receipt',
      intro: 'Count what came and note anything wrong.',
      submit: 'Record it',
      done: 'Recorded. Invoice matching can use it now.',
      steps: [
        {
          name: 'Delivery',
          schema: {
            fields: [
              {
                name: 'deliveryNoteNumber',
                label: 'Delivery note number',
                type: 'text',
                required: true,
              },
              {
                name: 'received',
                label: 'Received on',
                type: 'date',
                required: true,
              },
              { name: 'complete', label: 'Complete?', type: 'yes-no' },
            ],
          },
        },
        {
          name: 'Condition',
          schema: {
            fields: [
              {
                name: 'damagedItems',
                label: 'Damaged items',
                type: 'number',
                min: 0,
                max: 100000,
              },
              { name: 'wrong', label: 'What is wrong?', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'receiving-accuracy',
      title: 'Receiving accuracy',
      intro: 'How often deliveries match the order.',
      notes: [
        {
          heading: 'Count at the door',
          text: 'Differences noted on the day are far easier to settle.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'report-a-short-delivery',
      title: 'Report a short delivery',
      intro: 'Fewer arrived than you ordered? Say how many.',
      submit: 'Report it',
      done: 'The supplier is told what is missing.',
      steps: [
        {
          name: 'Missing',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'missing',
                label: 'What is missing',
                type: 'text',
                required: true,
              },
              {
                name: 'many',
                label: 'How many?',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
              {
                name: 'stillNeeded',
                label: 'Still needed?',
                type: 'choice',
                options: toOptions(['Send the rest', 'Cancel the rest']),
              },
            ],
          },
        },
      ],
    },
  ],
);
