import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Buyers and sellers who don't agree.
 * Whoever may look reads what both say. Only those who decide change the rules.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.disputes.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Disputes',
        resolve: { page: pageLayout('operations/disputes/disputes') },
        loadComponent: async () =>
          (await import('@marketplace/operations/disputes/feature-disputes'))
            .DisputesPage,
      },
      {
        path: 'dispute-rules',
        title: 'Rules for disputes',
        canMatch: [permissionGuard('operations.disputes.manage')],
        resolve: { page: pageLayout('operations/disputes/dispute-rules') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/disputes/feature-dispute-rules'
            )
          ).DisputeRulesPage,
      },
      {
        path: 'dispute/:id',
        title: 'Dispute',
        resolve: { page: pageLayout('operations/disputes/dispute') },
        loadComponent: async () =>
          (await import('@marketplace/operations/disputes/feature-dispute'))
            .DisputePage,
      },
    ],
  },
];
