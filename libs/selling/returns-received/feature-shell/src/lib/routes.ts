import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What comes back to a seller.
 * Only for people with `selling.returns-received.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('selling/returns-received'),
      permissionGuard('selling.returns-received.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Returns to handle',
        resolve: {
          page: pageLayout('selling/returns-received/returns-to-handle'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/returns-received/feature-returns-to-handle'
            )
          ).ReturnsToHandlePage,
      },
      {
        path: 'return-decision/:id',
        title: 'Return decision',
        resolve: {
          page: pageLayout('selling/returns-received/return-decision'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/selling/returns-received/feature-return-decision'
            )
          ).ReturnDecisionPage,
      },
    ],
  },
];
