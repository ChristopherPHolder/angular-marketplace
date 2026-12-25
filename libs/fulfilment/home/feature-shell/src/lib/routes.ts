import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/fulfilment/home/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Orders waiting to leave, and the trouble in their way. */
export const routes = pagesOf(
  {
    domain: 'fulfilment/home',
    access: 'permission',
    store: HomeStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'orders-to-fulfil',
      title: 'Orders to fulfil',
      intro: 'Paid and not yet sent, oldest first.',
      always: { status: 'paid' },
    },
    {
      page: 'detail',
      name: 'fulfilment-order',
      title: 'Fulfilment order',
    },
    {
      page: 'ask',
      name: 'create-a-manual-order',
      title: 'Create a manual order',
      intro: 'For a phone call or a replacement that skipped checkout.',
      submit: 'Create it',
      done: 'The order is queued for picking.',
      about: 'order',
      steps: [
        {
          name: 'Customer',
          schema: {
            fields: [
              {
                name: 'customerEMail',
                label: 'Customer e-mail',
                type: 'text',
                required: true,
              },
              {
                name: 'deliveryAddress',
                label: 'Delivery address',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Goods',
          schema: {
            fields: [
              {
                name: 'itemNumbersQuantities',
                label: 'Item numbers and quantities',
                type: 'long-text',
                required: true,
              },
              { name: 'shipBy', label: 'Ship by', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'fulfilment-control',
      title: 'Fulfilment control',
      intro: 'Backlog, late orders and today’s cut-offs.',
      views: SHIPMENT_VIEWS,
      all: 'shipments',
    },
    {
      page: 'ask',
      name: 'reassign-orders-in-bulk',
      title: 'Reassign orders in bulk',
      intro: 'Shift work when one place is snowed under.',
      submit: 'Move them',
      done: 'The orders are with their new location.',
      about: 'order',
      steps: [
        {
          name: 'Move',
          schema: {
            fields: [
              {
                name: 'fromLocation',
                label: 'From location',
                type: 'text',
                required: true,
              },
              {
                name: 'location',
                label: 'To location',
                type: 'text',
                required: true,
              },
              {
                name: 'ordersDueBefore',
                label: 'Orders due before',
                type: 'date',
              },
            ],
          },
        },
        {
          name: 'Care',
          schema: {
            fields: [
              {
                name: 'onlyOrdersNot',
                label: 'Only orders not yet picked',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
