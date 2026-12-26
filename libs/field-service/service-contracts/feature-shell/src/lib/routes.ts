import { pagesOf } from '@marketplace/core/kinds/feature';
import { ServiceContractsStore } from '@marketplace/field-service/service-contracts/data-access';
import { CONTRACT_VIEWS } from '@marketplace/entities/contract/ui';

/** Ongoing care for a yearly fee. */
export const routes = pagesOf(
  {
    domain: 'field-service/service-contracts',
    access: 'signed-in',
    store: ServiceContractsStore,
    views: CONTRACT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'service-contracts',
      title: 'Service contracts',
      intro: 'Contracts running and ending.',
    },
    {
      page: 'detail',
      name: 'service-contract',
      title: 'Service contract',
    },
    {
      page: 'create',
      name: 'sell-a-service-contract',
      title: 'Sell a service contract',
      intro: 'Offer regular care for a customer’s installation.',
      submit: 'Save the contract',
      done: 'The contract is saved.',
    },
    {
      page: 'overview',
      name: 'contract-renewals',
      title: 'Contract renewals',
      intro: 'Which contracts end soon.',
      notes: [
        {
          heading: 'Early offer',
          text: 'Write two months ahead, with the visits they actually used.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'log-an-entitlement-visit',
      title: 'Log an entitlement visit',
      intro: 'Count a visit the contract covers.',
      submit: 'Log it',
      done: 'The visit is counted.',
      steps: [
        {
          name: 'Entitlement',
          schema: {
            fields: [
              {
                name: 'contractNumber',
                label: 'Contract number',
                type: 'text',
                required: true,
              },
              {
                name: 'visitDate',
                label: 'Visit date',
                type: 'date',
                required: true,
              },
              { name: 'workDone', label: 'Work done', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
