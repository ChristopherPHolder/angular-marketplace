import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/seller-relations/home/data-access';
import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';

/** The sellers each manager looks after. */
export const routes = pagesOf(
  {
    domain: 'seller-relations/home',
    access: 'permission',
    store: HomeStore,
    views: SELLER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'seller-portfolio',
      title: 'Seller portfolio',
      intro: 'Your sellers, those at risk first.',
    },
    {
      page: 'detail',
      name: 'seller-account-file',
      title: 'Seller account file',
    },
    {
      page: 'ask',
      name: 'add-a-seller-lead',
      title: 'Add a seller lead',
      intro: 'Somebody worth winning? Write it down before you forget.',
      submit: 'Add the lead',
      done: 'The lead is noted and assigned.',
      steps: [
        {
          name: 'Lead',
          schema: {
            fields: [
              {
                name: 'businessName',
                label: 'Business name',
                type: 'text',
                required: true,
              },
              {
                name: 'theySell',
                label: 'What they sell',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Contact',
          schema: {
            fields: [
              { name: 'contactPerson', label: 'Contact person', type: 'text' },
              {
                name: 'eMail',
                label: 'E-mail',
                type: 'email',
                autocomplete: 'email',
              },
              {
                name: 'met',
                label: 'How you met',
                type: 'choice',
                options: toOptions([
                  'Fair',
                  'Referral',
                  'Search',
                  'They asked',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'seller-base',
      title: 'Seller base',
      intro: 'How many sellers we have, how active and how concentrated.',
    },
    {
      page: 'ask',
      name: 'assign-account-managers',
      title: 'Assign account managers',
      intro: 'Give every important seller one name to call.',
      submit: 'Assign',
      done: 'The sellers have their manager and are told.',
      steps: [
        {
          name: 'Assignment',
          schema: {
            fields: [
              {
                name: 'sellerNumbers',
                label: 'Seller numbers',
                type: 'long-text',
                required: true,
              },
              {
                name: 'managerEMail',
                label: 'Manager e-mail',
                type: 'email',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Handover',
          schema: {
            fields: [
              {
                name: 'starting',
                label: 'Starting',
                type: 'date',
                required: true,
              },
              {
                name: 'notesHandover',
                label: 'Notes for the handover',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
