import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ChargebacksStore } from '@marketplace/treasury/chargebacks/data-access';
import { CLAIM_VIEWS } from '@marketplace/entities/claim/ui';

/** Card payments taken back. */
export const routes = pagesOf(
  {
    domain: 'treasury/chargebacks',
    access: 'permission',
    store: ChargebacksStore,
    views: CLAIM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'chargebacks',
      title: 'Chargebacks',
      intro: 'Disputes from banks and card networks.',
    },
    {
      page: 'detail',
      name: 'chargeback-file',
      title: 'Chargeback file',
    },
    {
      page: 'ask',
      name: 'answer-a-chargeback',
      title: 'Answer a chargeback',
      intro: 'Contest or accept, before the deadline.',
      submit: 'Send the answer',
      done: 'The answer goes to the bank.',
      steps: [
        {
          name: 'Answer',
          schema: {
            fields: [
              {
                name: 'chargebackNumber',
                label: 'Chargeback number',
                type: 'text',
                required: true,
              },
              {
                name: 'position',
                label: 'Position',
                type: 'choice',
                required: true,
                options: toOptions(['Contest', 'Accept']),
              },
              {
                name: 'ourAccount',
                label: 'Our account of it',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'chargeback-ratio',
      title: 'Chargeback ratio',
      intro: 'Disputes per hundred payments.',
      notes: [
        {
          heading: 'Stay low',
          text: 'Card networks fine shops whose ratio climbs.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'add-evidence',
      title: 'Add evidence',
      intro: 'A delivery note, a message or a signature helps.',
      submit: 'Attach it',
      done: 'The evidence is added.',
      steps: [
        {
          name: 'Evidence',
          schema: {
            fields: [
              {
                name: 'disputeNumber',
                label: 'Dispute number',
                type: 'text',
                required: true,
              },
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Proof of delivery',
                  'Messages',
                  'Signature',
                  'Refund record',
                ]),
              },
              {
                name: 'linkFile',
                label: 'Link to the file',
                type: 'link',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);
