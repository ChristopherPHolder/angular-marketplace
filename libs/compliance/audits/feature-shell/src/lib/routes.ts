import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Being checked, and being ready for it.
 * Only for people with `compliance.audits.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('compliance/audits'),
      permissionGuard('compliance.audits.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Audits',
        resolve: { page: pageLayout('compliance/audits/audits') },
        loadComponent: async () =>
          (await import('@marketplace/compliance/audits/feature-audits'))
            .AuditsPage,
      },
      {
        path: 'audit/:id',
        title: 'Audit',
        resolve: { page: pageLayout('compliance/audits/audit') },
        loadComponent: async () =>
          (await import('@marketplace/compliance/audits/feature-audit'))
            .AuditPage,
      },
      {
        path: 'prepare-an-audit',
        title: 'Prepare an audit',
        resolve: { page: pageLayout('compliance/audits/prepare-an-audit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/audits/feature-prepare-an-audit'
            )
          ).PrepareAnAuditPage,
      },
    ],
  },
];
