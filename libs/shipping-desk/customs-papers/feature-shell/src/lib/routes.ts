import { toOptions } from '@marketplace/core/forms/util';
import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CustomsPapersStore } from '@marketplace/shipping-desk/customs-papers/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Papers that let parcels cross borders. */
export const routes = pagesOf(
  {
    domain: 'shipping-desk/customs-papers',
    access: 'permission',
    store: CustomsPapersStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'customs-documents',
      title: 'Customs documents',
      intro: 'Declarations and invoices for the border.',
      always: { kind: 'record' },
    },
    {
      page: 'detail',
      name: 'customs-declaration',
      title: 'Customs declaration',
    },
    {
      page: 'ask',
      name: 'prepare-a-declaration',
      title: 'Prepare a declaration',
      intro: 'Fill in once what the border will ask.',
      submit: 'Prepare it',
      done: 'The declaration is drafted for checking.',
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
                name: 'destinationCountry',
                label: 'Destination country',
                type: 'text',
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
                name: 'inside',
                label: 'What is inside',
                type: 'long-text',
                required: true,
              },
              {
                name: 'value',
                label: 'Value',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
              {
                name: 'purpose',
                label: 'Purpose',
                type: 'choice',
                required: true,
                options: toOptions(['Sale', 'Gift', 'Return', 'Sample']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'clearance-time',
      title: 'Clearance time',
      intro: 'Days at the border by country.',
      views: SHIPMENT_VIEWS,
      all: 'shipments',
    },
    {
      page: 'ask',
      name: 'add-commodity-codes',
      title: 'Add commodity codes',
      intro: 'The right code now saves a held parcel later.',
      submit: 'Add the codes',
      done: 'The codes are saved for these goods.',
      steps: [
        {
          name: 'Code',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'commodityCode',
                label: 'Commodity code',
                type: 'text',
                required: true,
              },
              {
                name: 'countryOrigin',
                label: 'Country of origin',
                type: 'text',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
