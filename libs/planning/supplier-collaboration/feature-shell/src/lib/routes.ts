import { pagesOf } from '@marketplace/core/kinds/feature';
import { SupplierCollaborationStore } from '@marketplace/planning/supplier-collaboration/data-access';
import { SUPPLIER_VIEWS } from '@marketplace/entities/supplier/ui';

/** Telling suppliers what is coming, and hearing what they can do. */
export const routes = pagesOf(
  {
    domain: 'planning/supplier-collaboration',
    access: 'permission',
    store: SupplierCollaborationStore,
    views: SUPPLIER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'shared-forecasts',
      title: 'Shared forecasts',
      intro: 'Suppliers and what we have shared.',
    },
    {
      page: 'detail',
      name: 'shared-forecast',
      title: 'Shared forecast',
    },
    {
      page: 'ask',
      name: 'share-a-forecast',
      title: 'Share a forecast',
      intro: 'Give a supplier a look ahead.',
      submit: 'Share it',
      done: 'The supplier can see it now.',
      steps: [
        {
          name: 'Share',
          schema: {
            fields: [
              {
                name: 'supplierShare',
                label: 'Supplier to share with',
                type: 'text',
                required: true,
              },
              {
                name: 'monthsAhead',
                label: 'Months ahead',
                type: 'number',
                required: true,
                min: 1,
                max: 24,
              },
              {
                name: 'includePrices',
                label: 'Include prices',
                type: 'yes-no',
              },
              { name: 'coverNote', label: 'Cover note', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'commitment-coverage',
      title: 'Commitment coverage',
      intro: 'How much of the need suppliers have promised.',
      notes: [
        {
          heading: 'Say when unsure',
          text: 'An honest range helps a supplier more than a precise wrong figure.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'record-a-supplier-commitment',
      title: 'Record a supplier commitment',
      intro: 'Note what a supplier agreed to deliver.',
      submit: 'Record it',
      done: 'The commitment is on record.',
      steps: [
        {
          name: 'Commitment',
          schema: {
            fields: [
              {
                name: 'committingSupplier',
                label: 'Committing supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'itemPromised',
                label: 'Item promised',
                type: 'text',
                required: true,
              },
              {
                name: 'unitsPromised',
                label: 'Units promised',
                type: 'number',
                required: true,
                min: 1,
                max: 10000000,
              },
              {
                name: 'byWhichDate',
                label: 'By which date',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
