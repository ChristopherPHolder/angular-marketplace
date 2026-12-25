import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { IncomingStore } from '@marketplace/quality/incoming/data-access';
import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';

/** Checking goods as they arrive. */
export const routes = pagesOf(
  {
    domain: 'quality/incoming',
    access: 'permission',
    store: IncomingStore,
    views: SHIPMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'incoming-inspections',
      title: 'Incoming inspections',
      intro: 'Deliveries waiting to be checked.',
    },
    {
      page: 'detail',
      name: 'incoming-inspection',
      title: 'Incoming inspection',
    },
    {
      page: 'ask',
      name: 'inspect-a-delivery',
      title: 'Inspect a delivery',
      intro: 'Check a sample before goods go on the shelf.',
      submit: 'Save the result',
      done: 'The result is recorded.',
      steps: [
        {
          name: 'Delivery',
          schema: {
            fields: [
              {
                name: 'deliveryNumber',
                label: 'Delivery number',
                type: 'text',
                required: true,
              },
              {
                name: 'piecesChecked',
                label: 'Pieces checked',
                type: 'number',
                required: true,
                min: 1,
                max: 10000,
              },
              {
                name: 'piecesFaulty',
                label: 'Pieces faulty',
                type: 'number',
                required: true,
                min: 0,
                max: 10000,
              },
              {
                name: 'verdict',
                label: 'Verdict',
                type: 'choice',
                required: true,
                options: toOptions(['Accept', 'Accept with notes', 'Reject']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'acceptance-rate',
      title: 'Acceptance rate',
      intro: 'How much passes on first check.',
      notes: [
        {
          heading: 'By supplier',
          text: 'One weak supplier can hide in a good average.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'reject-a-batch',
      title: 'Reject a batch',
      intro: 'Send back goods that fail.',
      submit: 'Reject it',
      done: 'The supplier will be told.',
      steps: [
        {
          name: 'Rejection',
          schema: {
            fields: [
              {
                name: 'rejectedDelivery',
                label: 'Rejected delivery',
                type: 'text',
                required: true,
              },
              {
                name: 'faultFound',
                label: 'Fault found',
                type: 'long-text',
                required: true,
              },
              {
                name: 'wantReplacement',
                label: 'Want replacement',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
