import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Who did what.
 * Only for people with `operations.audit.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.audit.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Audit log',
        resolve: { page: pageLayout('operations/audit/audit-log') },
        loadComponent: async () =>
          (await import('@marketplace/operations/audit/feature-audit-log'))
            .AuditLogPage,
      },
    ],
  },
];
