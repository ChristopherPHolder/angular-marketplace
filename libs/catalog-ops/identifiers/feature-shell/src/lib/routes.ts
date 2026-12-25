import { CERTIFICATE_VIEWS } from '@marketplace/entities/certificate/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { IdentifiersStore } from '@marketplace/catalog-ops/identifiers/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Barcodes and numbers that name products. */
export const routes = pagesOf(
  {
    domain: 'catalog-ops/identifiers',
    access: 'permission',
    store: IdentifiersStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'product-identifiers',
      title: 'Product identifiers',
      intro: 'Products and their codes.',
    },
    {
      page: 'detail',
      name: 'identifier-record',
      title: 'Identifier record',
    },
    {
      page: 'ask',
      name: 'claim-an-identifier-range',
      title: 'Claim an identifier range',
      intro: 'Register the block of numbers you own.',
      submit: 'Claim it',
      done: 'Your range is recorded.',
      steps: [
        {
          name: 'Range',
          schema: {
            fields: [
              {
                name: 'companyPrefix',
                label: 'Company prefix',
                type: 'text',
                required: true,
              },
              {
                name: 'firstNumber',
                label: 'First number',
                type: 'text',
                required: true,
              },
              {
                name: 'lastNumber',
                label: 'Last number',
                type: 'text',
                required: true,
              },
              { name: 'proofLink', label: 'Proof link', type: 'link' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'identifier-conflicts',
      title: 'Identifier conflicts',
      intro: 'Codes used by more than one product.',
      views: CERTIFICATE_VIEWS,
      all: 'certificates',
      notes: [
        {
          heading: 'Never reuse',
          text: 'A retired code can still be on shelves.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'request-an-exemption',
      title: 'Request an exemption',
      intro: 'Sell something that has no barcode.',
      submit: 'Request',
      done: 'The request is with our team.',
      steps: [
        {
          name: 'Exemption',
          schema: {
            fields: [
              { name: 'brand', label: 'Brand', type: 'text', required: true },
              {
                name: 'productType',
                label: 'Product type',
                type: 'text',
                required: true,
              },
              {
                name: 'whyThereNo',
                label: 'Why is there no barcode?',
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
