import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { VendorsOnProjectsStore } from '@marketplace/projects/vendors-on-projects/data-access';
import { SUPPLIER_VIEWS } from '@marketplace/entities/supplier/ui';

/** Outside firms working on projects. */
export const routes = pagesOf(
  {
    domain: 'projects/vendors-on-projects',
    access: 'permission',
    store: VendorsOnProjectsStore,
    views: SUPPLIER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'project-vendors',
      title: 'Project vendors',
      intro: 'Vendors engaged, and on which work.',
    },
    {
      page: 'detail',
      name: 'project-vendor',
      title: 'Project vendor',
    },
    {
      page: 'ask',
      name: 'engage-a-vendor',
      title: 'Engage a vendor',
      intro: 'Bring in a firm for a piece of a project.',
      submit: 'Send the engagement',
      done: 'The vendor is asked.',
      steps: [
        {
          name: 'Engagement',
          schema: {
            fields: [
              {
                name: 'vendorName',
                label: 'Vendor name',
                type: 'text',
                required: true,
              },
              {
                name: 'workBeDone',
                label: 'Work to be done',
                type: 'long-text',
                required: true,
              },
              {
                name: 'budgetAgreed',
                label: 'Budget agreed',
                type: 'number',
                min: 0,
                max: 10000000,
              },
              { name: 'wantedBy', label: 'Wanted by', type: 'date' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'vendor-spend',
      title: 'Vendor spend',
      intro: 'What goes to outside firms, by project.',
      notes: [
        {
          heading: 'One basket',
          text: 'A single vendor on every project is a risk of its own.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'accept-a-deliverable',
      title: 'Accept a deliverable',
      intro: 'Confirm that what you ordered has arrived and works.',
      submit: 'Accept it',
      done: 'The acceptance is recorded.',
      steps: [
        {
          name: 'Acceptance',
          schema: {
            fields: [
              {
                name: 'deliverable',
                label: 'Deliverable',
                type: 'text',
                required: true,
              },
              {
                name: 'deliveringVendor',
                label: 'Delivering vendor',
                type: 'text',
                required: true,
              },
              {
                name: 'verdict',
                label: 'Verdict',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Accepted',
                  'Accepted with notes',
                  'Sent back',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
