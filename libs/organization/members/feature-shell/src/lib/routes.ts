import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { MembersStore } from '@marketplace/organization/members/data-access';
import { USER_VIEWS } from '@marketplace/entities/user/ui';

/** People who may act for the company. */
export const routes = pagesOf(
  {
    domain: 'organization/members',
    access: 'signed-in',
    store: MembersStore,
    views: USER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'company-members',
      title: 'Company members',
      intro: 'Everybody with access, and when they were last here.',
    },
    {
      page: 'detail',
      name: 'company-member',
      title: 'Company member',
    },
    {
      page: 'ask',
      name: 'invite-a-member',
      title: 'Invite a member',
      intro: 'Bring a colleague on board.',
      submit: 'Send the invitation',
      done: 'Invited. The link works for seven days.',
      about: 'user',
      steps: [
        {
          name: 'Person',
          schema: {
            fields: [
              {
                name: 'eMail',
                label: 'E-mail',
                type: 'email',
                required: true,
                autocomplete: 'email',
              },
              {
                name: 'fullName',
                label: 'Full name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'role',
                label: 'Role',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Requester',
                  'Buyer',
                  'Approver',
                  'Finance',
                  'Administrator',
                ]),
              },
              { name: 'unit', label: 'Unit', type: 'text' },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'member-activity',
      title: 'Member activity',
      intro: 'Who is active and who has not signed in for months.',
      notes: [
        { heading: 'Leavers', text: 'Remove access the day somebody leaves.' },
      ],
    },
    {
      page: 'ask',
      name: 'change-member-access',
      title: 'Change member access',
      intro: 'Change what one colleague may do.',
      submit: 'Save access',
      done: 'Access changed. It applies the next time they sign in.',
      about: 'user',
      steps: [
        {
          name: 'Access',
          schema: {
            fields: [
              {
                name: 'memberEMail',
                label: 'Member e-mail',
                type: 'email',
                required: true,
              },
              {
                name: 'newRole',
                label: 'New role',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Requester',
                  'Buyer',
                  'Approver',
                  'Finance',
                  'Administrator',
                  'No access',
                ]),
              },
              { name: 'reason', label: 'Reason', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
