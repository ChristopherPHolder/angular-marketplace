import { TASK_VIEWS } from '@marketplace/entities/task/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { SupplierChangesStore } from '@marketplace/sourcing/supplier-changes/data-access';
import { SUPPLIER_VIEWS } from '@marketplace/entities/supplier/ui';

/** Changes to supplier records that need checking. */
export const routes = pagesOf(
  {
    domain: 'sourcing/supplier-changes',
    access: 'permission',
    store: SupplierChangesStore,
    views: SUPPLIER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'change-requests',
      title: 'Change requests',
      intro: 'Changes suppliers asked for, waiting to be checked.',
      views: TASK_VIEWS,
      all: 'tasks',
    },
    {
      page: 'detail',
      name: 'change-request',
      title: 'Change request',
      views: TASK_VIEWS,
      one: 'task',
      all: 'tasks',
    },
    {
      page: 'ask',
      name: 'request-a-data-change',
      title: 'Request a data change',
      intro: 'Change an address, contact or bank detail.',
      submit: 'Send the request',
      done: 'Received. Somebody checks it before it applies.',
      steps: [
        {
          name: 'Change',
          schema: {
            fields: [
              {
                name: 'supplier',
                label: 'Supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'changes',
                label: 'What changes?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Address',
                  'Contact',
                  'Bank details',
                  'Tax number',
                ]),
              },
              {
                name: 'newValue',
                label: 'New value',
                type: 'long-text',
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
      name: 'change-volume',
      title: 'Change volume',
      intro: 'How many changes come in, and how long they take.',
      notes: [
        {
          heading: 'Bank changes',
          text: 'Fraud often starts here. Never accept one from an e-mail alone.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'verify-a-bank-change',
      title: 'Verify a bank change',
      intro: 'Call a known contact and confirm the new account.',
      submit: 'Save the check',
      done: 'Saved. The new account applies only if it passed.',
      steps: [
        {
          name: 'Check',
          schema: {
            fields: [
              {
                name: 'supplier',
                label: 'Supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'whoDidCall',
                label: 'Who did you call?',
                type: 'text',
                required: true,
              },
              {
                name: 'called',
                label: 'Called on',
                type: 'date',
                required: true,
              },
              {
                name: 'result',
                label: 'Result',
                type: 'choice',
                required: true,
                options: toOptions(['Confirmed', 'Not confirmed']),
              },
              { name: 'notes', label: 'Notes', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
