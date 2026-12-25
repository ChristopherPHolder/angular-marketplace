import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { VendorReturnsStore } from '@marketplace/returns-center/vendor-returns/data-access';
import { SUPPLIER_VIEWS } from '@marketplace/entities/supplier/ui';

/** Sending faulty goods back to who made them. */
export const routes = pagesOf(
  {
    domain: 'returns-center/vendor-returns',
    access: 'permission',
    store: VendorReturnsStore,
    views: SUPPLIER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'vendor-returns',
      title: 'Vendor returns',
      intro: 'Goods on their way back to suppliers.',
      views: SHIPMENT_VIEWS,
      all: 'shipments',
    },
    {
      page: 'detail',
      name: 'vendor-return',
      title: 'Vendor return',
    },
    {
      page: 'ask',
      name: 'request-a-vendor-return',
      title: 'Request a vendor return',
      intro: 'Claim for what they shouldn’t have sent.',
      submit: 'Ask the supplier',
      done: 'The request is with the supplier.',
      steps: [
        {
          name: 'Request',
          schema: {
            fields: [
              {
                name: 'supplierName',
                label: 'Supplier name',
                type: 'text',
                required: true,
              },
              {
                name: 'itemNumbersQuantities',
                label: 'Item numbers and quantities',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Ground',
          schema: {
            fields: [
              {
                name: 'reason',
                label: 'Reason',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Faulty',
                  'Wrong delivery',
                  'Overstock agreement',
                  'Recall',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'vendor-credits',
      title: 'Vendor credits',
      intro: 'Credit owed, credit received and what is overdue.',
    },
    {
      page: 'ask',
      name: 'record-a-credit-note',
      title: 'Record a credit note',
      intro: 'Tick off what a supplier has paid back.',
      submit: 'Record it',
      done: 'The credit is booked against the return.',
      steps: [
        {
          name: 'Credit',
          schema: {
            fields: [
              {
                name: 'creditNoteNumber',
                label: 'Credit note number',
                type: 'text',
                required: true,
              },
              {
                name: 'amount',
                label: 'Amount',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
              { name: 'dated', label: 'Dated', type: 'date', required: true },
              {
                name: 'vendorReturnNumber',
                label: 'Vendor return number',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
  ],
);
