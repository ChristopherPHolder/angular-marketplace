import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ContractorsStore } from '@marketplace/facilities/contractors/data-access';
import { SUPPLIER_VIEWS } from '@marketplace/entities/supplier/ui';

/** Outside tradespeople we call. */
export const routes = pagesOf(
  {
    domain: 'facilities/contractors',
    access: 'permission',
    store: ContractorsStore,
    views: SUPPLIER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'contractors',
      title: 'Contractors',
      intro: 'Who we can call, and for what.',
    },
    {
      page: 'detail',
      name: 'contractor-profile',
      title: 'Contractor profile',
    },
    {
      page: 'ask',
      name: 'approve-a-contractor',
      title: 'Approve a contractor',
      intro: 'Check insurance and papers before the first job.',
      submit: 'Approve',
      done: 'The contractor may be booked.',
      steps: [
        {
          name: 'Check',
          schema: {
            fields: [
              {
                name: 'contractorName',
                label: 'Contractor name',
                type: 'text',
                required: true,
              },
              {
                name: 'insuranceValidUntil',
                label: 'Insurance valid until',
                type: 'date',
                required: true,
              },
              {
                name: 'trade',
                label: 'Trade',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Electrical',
                  'Plumbing',
                  'Heating',
                  'Cleaning',
                  'Building',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'contractor-performance',
      title: 'Contractor performance',
      intro: 'Who comes on time and fixes it first.',
      notes: [
        {
          heading: 'Ask the team',
          text: 'The people who let them in know the most.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'book-a-contractor',
      title: 'Book a contractor',
      intro: 'Ask a firm to come for a job.',
      submit: 'Book the visit',
      done: 'The request is sent.',
      steps: [
        {
          name: 'Visit',
          schema: {
            fields: [
              { name: 'firm', label: 'Firm', type: 'text', required: true },
              {
                name: 'jobDescription',
                label: 'Job description',
                type: 'long-text',
                required: true,
              },
              { name: 'preferredDate', label: 'Preferred date', type: 'date' },
              { name: 'urgent', label: 'Urgent', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);
