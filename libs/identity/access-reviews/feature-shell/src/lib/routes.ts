import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AccessReviewsStore } from '@marketplace/identity/access-reviews/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** Checking now and then who still needs what. */
export const routes = pagesOf(
  {
    domain: 'identity/access-reviews',
    access: 'permission',
    store: AccessReviewsStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'review-campaigns',
      title: 'Review campaigns',
      intro: 'Reviews running and finished.',
    },
    {
      page: 'detail',
      name: 'review-campaign',
      title: 'Review campaign',
    },
    {
      page: 'ask',
      name: 'start-an-access-review',
      title: 'Start an access review',
      intro: 'Ask owners to confirm or remove every right.',
      submit: 'Start the review',
      done: 'Reviewers have their lists.',
      steps: [
        {
          name: 'Campaign',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'scope',
                label: 'Scope',
                type: 'choice',
                required: true,
                options: toOptions(['All roles', 'Admin roles', 'One system']),
              },
            ],
          },
        },
        {
          name: 'Schedule',
          schema: {
            fields: [
              { name: 'dueBy', label: 'Due by', type: 'date', required: true },
              {
                name: 'removeUnconfirmedRights',
                label: 'Remove unconfirmed rights',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'certification-progress',
      title: 'Certification progress',
      intro: 'Who has reviewed and who is late.',
    },
    {
      page: 'ask',
      name: 'revoke-in-a-review',
      title: 'Revoke in a review',
      intro: 'Take away what nobody can justify.',
      submit: 'Revoke',
      done: 'The right is removed and logged.',
      steps: [
        {
          name: 'Right',
          schema: {
            fields: [
              {
                name: 'accountEMail',
                label: 'Account e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'roleRemove',
                label: 'Role to remove',
                type: 'text',
                required: true,
              },
              { name: 'why', label: 'Why', type: 'long-text', required: true },
            ],
          },
        },
      ],
    },
  ],
);
