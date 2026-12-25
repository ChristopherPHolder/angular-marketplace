import { pagesOf } from '@marketplace/core/kinds/feature';
import { OrganizationsStore } from '@marketplace/account/organizations/data-access';

/** Buying for a company. */
export const routes = pagesOf(
  {
    domain: 'account/organizations',
    access: 'signed-in',
    store: OrganizationsStore,
  },
  [
    {
      page: 'ask',
      name: 'company-account',
      title: 'Company account',
      intro: 'One account for the whole company, with one invoice.',
      submit: 'Open the account',
      done: 'The company account is open. Invite your people next.',
      about: 'order',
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
              { name: 'taxNumber', label: 'Tax number', type: 'text' },
              {
                name: 'manyPeopleWill',
                label: 'How many people will buy?',
                type: 'number',
                min: 1,
                max: 10000,
              },
            ],
          },
        },
        {
          name: 'Invoices',
          schema: {
            fields: [
              {
                name: 'eMailInvoices',
                label: 'E-mail for invoices',
                type: 'email',
                required: true,
              },
              {
                name: 'streetNumber',
                label: 'Street and number',
                type: 'text',
                required: true,
                autocomplete: 'street-address',
              },
              {
                name: 'postalCode',
                label: 'Postal code',
                type: 'text',
                required: true,
                autocomplete: 'postal-code',
              },
              {
                name: 'city',
                label: 'City',
                type: 'text',
                required: true,
                autocomplete: 'address-level2',
              },
            ],
          },
        },
        {
          name: 'Rules',
          schema: {
            fields: [
              {
                name: 'approveOrdersAbove',
                label: 'Approve orders above',
                type: 'number',
                min: 0,
                max: 1000000,
              },
              { name: 'whoApproves', label: 'Who approves?', type: 'email' },
            ],
          },
        },
      ],
    },
    {
      page: 'own-list',
      name: 'company-members',
      title: 'Company members',
      intro: 'Who buys for the company, and up to how much.',
      columns: [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'role', label: 'Role', type: 'text' },
        { name: 'spendingLimit', label: 'Spending limit', type: 'number' },
        { name: 'mayApprove', label: 'May approve', type: 'yes' },
      ],
    },
    {
      page: 'own-list',
      name: 'approvals',
      title: 'Approvals',
      intro: 'Orders of your people that wait for a yes.',
      columns: [
        { name: 'what', label: 'What', type: 'text' },
        { name: 'askedBy', label: 'Asked by', type: 'text' },
        { name: 'amount', label: 'Amount', type: 'number' },
        { name: 'neededBy', label: 'Needed by', type: 'text' },
        { name: 'approved', label: 'Approved', type: 'yes' },
      ],
    },
  ],
);
