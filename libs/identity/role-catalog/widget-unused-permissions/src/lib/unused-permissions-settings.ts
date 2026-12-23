import { widgetSettings } from '@marketplace/core/widgets/util';
import { readUnusedPermissionsOptions } from './unused-permissions-options';

/** What the studio asks about “Unused permissions”. */
export const unusedpermissionsSettings = widgetSettings(
  readUnusedPermissionsOptions,
  [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'What is on the list',
      type: 'rows',
      columns: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'there', label: 'There', type: 'yes-no', required: true },
      ],
    },
  ],
);
