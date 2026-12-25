import { pagesOf } from '@marketplace/core/kinds/feature';
import { SupplierDiscoveryStore } from '@marketplace/sourcing/supplier-discovery/data-access';
import { SUPPLIER_VIEWS } from '@marketplace/entities/supplier/ui';

/** Finding companies you do not buy from yet. */
export const routes = pagesOf(
  {
    domain: 'sourcing/supplier-discovery',
    access: 'permission',
    store: SupplierDiscoveryStore,
    views: SUPPLIER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'supplier-search-results',
      title: 'Supplier search results',
      intro: 'Companies that might deliver what you need.',
    },
    {
      page: 'detail',
      name: 'supplier-candidate',
      title: 'Supplier candidate',
    },
    {
      page: 'ask',
      name: 'describe-what-you-need',
      title: 'Describe what you need',
      intro: 'Tell us what you want made or delivered.',
      submit: 'Search',
      done: 'These companies come closest.',
      steps: [
        {
          name: 'Need',
          schema: {
            fields: [
              {
                name: 'need',
                label: 'What do you need?',
                type: 'long-text',
                required: true,
              },
              { name: 'region', label: 'Region', type: 'text' },
              {
                name: 'yearlyVolume',
                label: 'Yearly volume',
                type: 'number',
                min: 0,
                max: 100000000,
              },
            ],
          },
        },
        {
          name: 'Demands',
          schema: {
            fields: [
              {
                name: 'certificationsRequired',
                label: 'Certifications required',
                type: 'text',
              },
              {
                name: 'deliveryWithinDays',
                label: 'Delivery within days',
                type: 'number',
                min: 1,
                max: 365,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'market-coverage',
      title: 'Market coverage',
      intro: 'Where you have choice and where you depend on one.',
      notes: [
        {
          heading: 'Single source',
          text: 'One supplier for a critical item is a risk worth naming.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'invite-a-candidate',
      title: 'Invite a candidate',
      intro: 'Ask a company to join and be assessed.',
      submit: 'Send the invitation',
      done: 'Invited. You will see when they register.',
      steps: [
        {
          name: 'Company',
          schema: {
            fields: [
              {
                name: 'companyName',
                label: 'Company name',
                type: 'text',
                required: true,
              },
              {
                name: 'contactPerson',
                label: 'Contact person',
                type: 'text',
                required: true,
              },
              {
                name: 'eMail',
                label: 'E-mail',
                type: 'email',
                required: true,
                autocomplete: 'email',
              },
              { name: 'whyThem', label: 'Why them?', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
