import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { QualificationStore } from '@marketplace/sourcing/qualification/data-access';
import { SUPPLIER_VIEWS } from '@marketplace/entities/supplier/ui';

/** Checking suppliers before money goes to them. */
export const routes = pagesOf(
  {
    domain: 'sourcing/qualification',
    access: 'permission',
    store: QualificationStore,
    views: SUPPLIER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'qualification-queue',
      title: 'Qualification queue',
      intro: 'Suppliers waiting to be checked, longest waiting first.',
    },
    {
      page: 'detail',
      name: 'qualification-file',
      title: 'Qualification file',
    },
    {
      page: 'ask',
      name: 'send-a-qualification-questionnaire',
      title: 'Send a qualification questionnaire',
      intro: 'Collect what you need to know before trusting them.',
      submit: 'Send it',
      done: 'Sent. We remind them after a week.',
      steps: [
        {
          name: 'Questionnaire',
          schema: {
            fields: [
              {
                name: 'supplier',
                label: 'Supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'template',
                label: 'Template',
                type: 'choice',
                required: true,
                options: toOptions([
                  'General',
                  'Food safety',
                  'Information security',
                ]),
              },
              {
                name: 'answerBy',
                label: 'Answer by',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'qualification-status',
      title: 'Qualification status',
      intro: 'How much spend is with checked suppliers.',
      notes: [
        {
          heading: 'Expiry',
          text: 'Certificates lapse quietly. Set reminders two months ahead.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'approve-a-supplier-for-spend',
      title: 'Approve a supplier for spend',
      intro: 'Say what may be bought from them, and how much.',
      submit: 'Record the decision',
      done: 'Recorded. Buyers see it at once.',
      steps: [
        {
          name: 'Approval',
          schema: {
            fields: [
              {
                name: 'supplier',
                label: 'Supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'decision',
                label: 'Decision',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Approved',
                  'Approved with limits',
                  'Not approved',
                ]),
              },
              {
                name: 'yearlyLimit',
                label: 'Yearly limit',
                type: 'number',
                min: 0,
                max: 100000000,
              },
              {
                name: 'review',
                label: 'Review on',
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
