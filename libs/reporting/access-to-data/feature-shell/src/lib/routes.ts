import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AccessToDataStore } from '@marketplace/reporting/access-to-data/data-access';
import { ROLE_VIEWS } from '@marketplace/entities/role/ui';

/** Who may see which figures. */
export const routes = pagesOf(
  {
    domain: 'reporting/access-to-data',
    access: 'permission',
    store: AccessToDataStore,
    views: ROLE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'report-permissions',
      title: 'Report permissions',
      intro: 'Roles and the data they can see.',
    },
    {
      page: 'detail',
      name: 'report-permission',
      title: 'Report permission',
    },
    {
      page: 'ask',
      name: 'grant-report-access',
      title: 'Grant report access',
      intro: 'Open a report to someone who needs it.',
      submit: 'Grant it',
      done: 'Access is granted and logged.',
      steps: [
        {
          name: 'Access',
          schema: {
            fields: [
              {
                name: 'roleEMail',
                label: 'Role or e-mail',
                type: 'text',
                required: true,
              },
              {
                name: 'reportFolder',
                label: 'Report or folder',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Limits',
          schema: {
            fields: [
              {
                name: 'level',
                label: 'Level',
                type: 'choice',
                required: true,
                options: toOptions(['View', 'Export', 'Edit']),
              },
              { name: 'until', label: 'Until', type: 'date' },
              {
                name: 'reason',
                label: 'Reason',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'sensitive-data-reach',
      title: 'Sensitive data reach',
      intro: 'How many people can see personal or financial data.',
    },
    {
      page: 'ask',
      name: 'mask-a-column',
      title: 'Mask a column',
      intro: 'Show the total without showing the person.',
      submit: 'Mask it',
      done: 'The column is hidden from those without clearance.',
      steps: [
        {
          name: 'Column',
          schema: {
            fields: [
              {
                name: 'dataset',
                label: 'Dataset',
                type: 'text',
                required: true,
              },
              {
                name: 'columnName',
                label: 'Column name',
                type: 'text',
                required: true,
              },
              {
                name: 'maskAs',
                label: 'Mask as',
                type: 'choice',
                required: true,
                options: toOptions(['Hidden', 'Shortened', 'Scrambled']),
              },
              {
                name: 'whoMayStill',
                label: 'Who may still see it',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
  ],
);
