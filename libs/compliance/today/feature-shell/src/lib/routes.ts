import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * The duties of today.
 * Only for people with `compliance.today.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('compliance/today'),
      permissionGuard('compliance.today.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Compliance today',
        resolve: { page: pageLayout('compliance/today/compliance-today') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/compliance/today/feature-compliance-today'
            )
          ).ComplianceTodayPage,
      },
    ],
  },
];
