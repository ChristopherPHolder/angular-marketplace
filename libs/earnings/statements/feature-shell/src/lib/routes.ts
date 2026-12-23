import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What the bookkeeper needs.
 * Only for people with `earnings.statements.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('earnings/statements'),
      permissionGuard('earnings.statements.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Statements',
        resolve: { page: pageLayout('earnings/statements/statements') },
        loadComponent: async () =>
          (await import('@marketplace/earnings/statements/feature-statements'))
            .StatementsPage,
      },
      {
        path: 'statement/:id',
        title: 'Statement',
        resolve: { page: pageLayout('earnings/statements/statement') },
        loadComponent: async () =>
          (await import('@marketplace/earnings/statements/feature-statement'))
            .StatementPage,
      },
    ],
  },
];
