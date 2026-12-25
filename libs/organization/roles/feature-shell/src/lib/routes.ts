import { pagesOf } from '@marketplace/core/kinds/feature';
import { RolesStore } from '@marketplace/organization/roles/data-access';
import { ROLE_VIEWS } from '@marketplace/entities/role/ui';

/** Bundles of rights people are given. */
export const routes = pagesOf(
  {
    domain: 'organization/roles',
    access: 'signed-in',
    store: RolesStore,
    views: ROLE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'company-roles',
      title: 'Company roles',
      intro: 'Every role and how many people have it.',
    },
    {
      page: 'detail',
      name: 'company-role',
      title: 'Company role',
    },
    {
      page: 'create',
      name: 'create-a-company-role',
      title: 'Create a company role',
      intro: 'Combine rights into one name that fits your company.',
      submit: 'Create it',
      done: 'The role is ready to assign.',
    },
    {
      page: 'overview',
      name: 'permission-coverage',
      title: 'Permission coverage',
      intro: 'Which rights are held by nobody or by too many.',
      notes: [
        {
          heading: 'Separate duties',
          text: 'Whoever orders should not also approve.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'assign-a-role-in-bulk',
      title: 'Assign a role in bulk',
      intro: 'Give many people the same role in one go.',
      submit: 'Assign the role',
      done: 'Assigned. They see the change at once.',
      about: 'user',
      steps: [
        {
          name: 'Assignment',
          schema: {
            fields: [
              {
                name: 'roleName',
                label: 'Role name',
                type: 'text',
                required: true,
              },
              {
                name: 'eMailAddresses',
                label: 'E-mail addresses, one per line',
                type: 'long-text',
                required: true,
              },
              {
                name: 'replaceTheirOld',
                label: 'Replace their old roles',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
