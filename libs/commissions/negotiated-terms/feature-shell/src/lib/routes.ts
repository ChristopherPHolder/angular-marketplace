import { pagesOf } from '@marketplace/core/kinds/feature';
import { NegotiatedTermsStore } from '@marketplace/commissions/negotiated-terms/data-access';
import { CONTRACT_VIEWS } from '@marketplace/entities/contract/ui';

/** Special agreements with single sellers. */
export const routes = pagesOf(
  {
    domain: 'commissions/negotiated-terms',
    access: 'permission',
    store: NegotiatedTermsStore,
    views: CONTRACT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'seller-agreements',
      title: 'Seller agreements',
      intro: 'Contracts with their own rates.',
    },
    {
      page: 'detail',
      name: 'seller-agreement',
      title: 'Seller agreement',
    },
    {
      page: 'ask',
      name: 'negotiate-seller-terms',
      title: 'Negotiate seller terms',
      intro: 'Offer a rate that fits a seller’s volume.',
      submit: 'Send the proposal',
      done: 'The proposal is with the seller.',
      steps: [
        {
          name: 'Seller',
          schema: {
            fields: [
              {
                name: 'sellerNumber',
                label: 'Seller number',
                type: 'text',
                required: true,
              },
              {
                name: 'expectedYearlySales',
                label: 'Expected yearly sales in euro',
                type: 'number',
                required: true,
                min: 0,
                max: 100000000,
              },
            ],
          },
        },
        {
          name: 'Proposal',
          schema: {
            fields: [
              {
                name: 'commissionPercent',
                label: 'Commission in percent',
                type: 'number',
                required: true,
                min: 0,
                max: 50,
              },
              {
                name: 'runsManyMonths',
                label: 'Runs for how many months',
                type: 'number',
                required: true,
                min: 1,
                max: 60,
              },
              { name: 'conditions', label: 'Conditions', type: 'long-text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'special-rate-impact',
      title: 'Special rate impact',
      intro: 'What special rates cost compared with the standard.',
    },
    {
      page: 'ask',
      name: 'renew-seller-terms',
      title: 'Renew seller terms',
      intro: 'Look at what the seller did before you extend.',
      submit: 'Renew',
      done: 'The renewal is prepared for signature.',
      steps: [
        {
          name: 'Agreement',
          schema: {
            fields: [
              {
                name: 'contractNumber',
                label: 'Contract number',
                type: 'text',
                required: true,
              },
              {
                name: 'newEndDate',
                label: 'New end date',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Changes',
          schema: {
            fields: [
              {
                name: 'keepRateAs',
                label: 'Keep the rate as it is',
                type: 'yes-no',
              },
              {
                name: 'elseChanges',
                label: 'What else changes',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
