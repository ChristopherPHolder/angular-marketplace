import { pagesOf } from '@marketplace/core/kinds/feature';
import { ExportsStore } from '@marketplace/insights/exports/data-access';

/** Numbers to take away. */
export const routes = pagesOf(
  { domain: 'insights/exports', access: 'permission', store: ExportsStore },
  [
    {
      page: 'own-list',
      name: 'exports',
      title: 'Exports',
      intro: 'Files you made. We keep them for thirty days.',
      columns: [
        { name: 'file', label: 'File', type: 'text' },
        { name: 'made', label: 'Made', type: 'date' },
        { name: 'rows', label: 'Rows', type: 'number' },
        { name: 'size', label: 'Size', type: 'text' },
      ],
    },
    {
      page: 'own-list',
      name: 'scheduled-exports',
      title: 'Scheduled exports',
      intro: 'Files that come by themselves.',
      columns: [
        { name: 'name', label: 'Name', type: 'text' },
        { name: 'every', label: 'Every', type: 'text' },
        { name: 'next', label: 'Next', type: 'date' },
        { name: 'goes', label: 'Goes to', type: 'text' },
      ],
    },
  ],
);
