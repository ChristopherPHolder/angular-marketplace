import { pagesOf } from '@marketplace/core/kinds/feature';
import { RoleCatalogStore } from '@marketplace/identity/role-catalog/data-access';
import { ROLE_VIEWS } from '@marketplace/entities/role/ui';

/** The roles and what they allow. */
export const routes = pagesOf(
  {
    domain: 'identity/role-catalog',
    access: 'permission',
    store: RoleCatalogStore,
    views: ROLE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'platform-roles',
      title: 'Platform roles',
      intro: 'Every role and who holds it.',
    },
    {
      page: 'detail',
      name: 'platform-role',
      title: 'Platform role',
    },
    {
      page: 'create',
      name: 'create-a-platform-role',
      title: 'Create a platform role',
      intro: 'Give a job just what it needs.',
      submit: 'Create the role',
      done: 'The role is saved. Assign it when you have checked it.',
    },
    {
      page: 'overview',
      name: 'permission-matrix',
      title: 'Permission matrix',
      intro: 'Roles against permissions, side by side.',
    },
    {
      page: 'ask',
      name: 'compare-two-roles',
      title: 'Compare two roles',
      intro: 'See what differs before you merge or delete.',
      submit: 'Compare',
      done: 'The comparison is being prepared and will reach you.',
      steps: [
        {
          name: 'Roles',
          schema: {
            fields: [
              {
                name: 'firstRole',
                label: 'First role',
                type: 'text',
                required: true,
              },
              {
                name: 'secondRole',
                label: 'Second role',
                type: 'text',
                required: true,
              },
              {
                name: 'onlyShowDifferences',
                label: 'Only show differences',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
