import { toOptions } from '@marketplace/core/forms/util';
import { CARRIER_VIEWS } from '@marketplace/entities/carrier/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CarrierClaimsStore } from '@marketplace/shipping-desk/carrier-claims/data-access';
import { CLAIM_VIEWS } from '@marketplace/entities/claim/ui';

/** Getting money back for lost or broken parcels. */
export const routes = pagesOf(
  {
    domain: 'shipping-desk/carrier-claims',
    access: 'permission',
    store: CarrierClaimsStore,
    views: CLAIM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'carrier-claims',
      title: 'Carrier claims',
      intro: 'Claims filed with carriers.',
    },
    {
      page: 'detail',
      name: 'carrier-claim',
      title: 'Carrier claim',
    },
    {
      page: 'ask',
      name: 'file-a-carrier-claim',
      title: 'File a carrier claim',
      intro: 'Claim before the deadline passes.',
      submit: 'File it',
      done: 'The carrier has the claim.',
      steps: [
        {
          name: 'Claim',
          schema: {
            fields: [
              {
                name: 'trackingNumber',
                label: 'Tracking number',
                type: 'text',
                required: true,
              },
              {
                name: 'happened',
                label: 'What happened',
                type: 'choice',
                required: true,
                options: toOptions(['Lost', 'Damaged', 'Late', 'Stolen']),
              },
            ],
          },
        },
        {
          name: 'Value',
          schema: {
            fields: [
              {
                name: 'valueClaimed',
                label: 'Value claimed',
                type: 'number',
                required: true,
                min: 1,
                max: 100000,
              },
              { name: 'description', label: 'Description', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'claim-recovery',
      title: 'Claim recovery',
      intro: 'How much carriers pay back, and how slowly.',
      views: CARRIER_VIEWS,
      all: 'carriers',
    },
    {
      page: 'ask',
      name: 'add-claim-evidence',
      title: 'Add claim evidence',
      intro: 'Pictures and receipts make the difference.',
      submit: 'Attach it',
      done: 'The evidence is with the claim.',
      steps: [
        {
          name: 'Evidence',
          schema: {
            fields: [
              {
                name: 'claimNumber',
                label: 'Claim number',
                type: 'text',
                required: true,
              },
              {
                name: 'linkFiles',
                label: 'Link to the files',
                type: 'link',
                required: true,
              },
              { name: 'theyShow', label: 'What they show', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
