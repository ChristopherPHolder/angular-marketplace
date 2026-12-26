import { toOptions } from '@marketplace/core/forms/util';
import { SUPPLIER_VIEWS } from '@marketplace/entities/supplier/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SupplierPortalStore } from '@marketplace/sourcing/supplier-portal/data-access';
import { PURCHASE_ORDER_VIEWS } from '@marketplace/entities/purchase-order/ui';

/** What a supplier sees about its buyers. */
export const routes = pagesOf(
  {
    domain: 'sourcing/supplier-portal',
    access: 'permission',
    store: SupplierPortalStore,
    views: PURCHASE_ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'orders-from-buyers',
      title: 'Orders from buyers',
      intro: 'Purchase orders sent to you, newest first.',
    },
    {
      page: 'detail',
      name: 'buyer-order',
      title: 'Buyer order',
    },
    {
      page: 'ask',
      name: 'confirm-a-buyer-order',
      title: 'Confirm a buyer order',
      intro: 'Accept the order, or say what you can change.',
      submit: 'Confirm it',
      done: 'Confirmed. The buyer is told.',
      steps: [
        {
          name: 'Answer',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'canDeliverAll',
                label: 'Can you deliver it all?',
                type: 'choice',
                required: true,
                options: toOptions(['Yes', 'In part', 'No']),
              },
              {
                name: 'deliveryDate',
                label: 'Delivery date',
                type: 'date',
                required: true,
              },
              { name: 'comment', label: 'Comment', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'supplier-overview',
      title: 'Supplier overview',
      intro: 'Your open orders, payments and requests.',
      views: SUPPLIER_VIEWS,
      all: 'suppliers',
      notes: [
        {
          heading: 'Stay on time',
          text: 'Confirm within two days so the buyer can plan.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'announce-a-shipment',
      title: 'Announce a shipment',
      intro: 'Say what you sent and when it arrives.',
      submit: 'Announce it',
      done: 'The buyer knows it is on the way.',
      steps: [
        {
          name: 'Shipment',
          schema: {
            fields: [
              {
                name: 'orderNumber',
                label: 'Order number',
                type: 'text',
                required: true,
              },
              {
                name: 'carrier',
                label: 'Carrier',
                type: 'text',
                required: true,
              },
              {
                name: 'trackingNumber',
                label: 'Tracking number',
                type: 'text',
              },
              {
                name: 'arrives',
                label: 'Arrives on',
                type: 'date',
                required: true,
              },
              {
                name: 'parcels',
                label: 'Parcels',
                type: 'number',
                min: 1,
                max: 500,
              },
            ],
          },
        },
      ],
    },
  ],
);
