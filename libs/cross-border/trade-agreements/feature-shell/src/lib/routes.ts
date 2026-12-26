import { SUPPLIER_VIEWS } from '@marketplace/entities/supplier/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { TradeAgreementsStore } from '@marketplace/cross-border/trade-agreements/data-access';
import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';

/** Proof of origin, and the lower duty it earns. */
export const routes = pagesOf(
  {
    domain: 'cross-border/trade-agreements',
    access: 'permission',
    store: TradeAgreementsStore,
    views: DOCUMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'origin-declarations',
      title: 'Origin declarations',
      intro: 'Declarations on file, and when they lapse.',
      always: { kind: 'certificate' },
    },
    {
      page: 'detail',
      name: 'origin-declaration',
      title: 'Origin declaration',
    },
    {
      page: 'ask',
      name: 'request-an-origin-proof',
      title: 'Request an origin proof',
      intro: 'Without proof the full duty applies.',
      submit: 'Ask the supplier',
      done: 'The request is sent.',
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
                name: 'goodsCovered',
                label: 'Goods covered',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Agreement',
          schema: {
            fields: [
              {
                name: 'agreement',
                label: 'Agreement',
                type: 'text',
                required: true,
              },
              { name: 'neededBy', label: 'Needed by', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'preference-usage',
      title: 'Preference usage',
      intro: 'Duty saved, and duty lost for missing proof.',
      views: SUPPLIER_VIEWS,
      all: 'suppliers',
    },
    {
      page: 'ask',
      name: 'upload-an-agreement',
      title: 'Upload an agreement',
      intro: 'Keep the text where people look.',
      submit: 'Upload',
      done: 'The agreement is filed for review.',
      steps: [
        {
          name: 'Agreement',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'linkFile',
                label: 'Link to the file',
                type: 'link',
                required: true,
              },
              {
                name: 'forceFrom',
                label: 'In force from',
                type: 'date',
                required: true,
              },
              { name: 'countries', label: 'Countries', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
