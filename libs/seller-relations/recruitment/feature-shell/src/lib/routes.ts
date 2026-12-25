import { pagesOf } from '@marketplace/core/kinds/feature';
import { RecruitmentStore } from '@marketplace/seller-relations/recruitment/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** Businesses we want to sell here. */
export const routes = pagesOf(
  {
    domain: 'seller-relations/recruitment',
    access: 'permission',
    store: RecruitmentStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'seller-prospects',
      title: 'Seller prospects',
      intro: 'Companies we are talking to.',
    },
    {
      page: 'detail',
      name: 'seller-prospect',
      title: 'Seller prospect',
    },
    {
      page: 'create',
      name: 'record-a-prospect',
      title: 'Record a prospect',
      intro: 'Note a company before someone else calls them.',
      submit: 'Record it',
      done: 'The prospect is on the list.',
    },
    {
      page: 'overview',
      name: 'recruitment-funnel',
      title: 'Recruitment funnel',
      intro: 'How many prospects become sellers, and where they stall.',
    },
    {
      page: 'ask',
      name: 'send-an-invitation-batch',
      title: 'Send an invitation batch',
      intro: 'Write once to many, but make it sound meant.',
      submit: 'Send the invitations',
      done: 'The invitations go out tonight.',
      steps: [
        {
          name: 'Who',
          schema: {
            fields: [
              {
                name: 'prospectListNumbers',
                label: 'Prospect list or numbers',
                type: 'long-text',
                required: true,
              },
              { name: 'categoryFocus', label: 'Category focus', type: 'text' },
            ],
          },
        },
        {
          name: 'Message',
          schema: {
            fields: [
              {
                name: 'subject',
                label: 'Subject',
                type: 'text',
                required: true,
              },
              {
                name: 'textInvitation',
                label: 'Text of the invitation',
                type: 'long-text',
                required: true,
              },
              {
                name: 'offerFeeWaiver',
                label: 'Offer a fee waiver',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
