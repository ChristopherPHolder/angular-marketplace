import { pagesOf } from '@marketplace/core/kinds/feature';
import { AuditStore } from '@marketplace/operations/audit/data-access';

/** Who did what. */
export const routes = pagesOf(
  {
    domain: 'operations/audit',
    access: 'permission',
    isAlwaysOn: true,
    store: AuditStore,
  },
  [
    {
      page: 'own-list',
      name: 'audit-log',
      title: 'Audit log',
      intro: 'Nothing here can be changed or removed.',
      columns: [
        { name: 'who', label: 'Who', type: 'text' },
        { name: 'did', label: 'Did what', type: 'text' },
        { name: 'toWhat', label: 'To what', type: 'text' },
        { name: 'when', label: 'When', type: 'date' },
      ],
    },
  ],
);
