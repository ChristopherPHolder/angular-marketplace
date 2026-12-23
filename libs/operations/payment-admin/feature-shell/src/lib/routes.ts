import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Looking into payments.
 * Only for people with `operations.payment-admin.view`.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [permissionGuard('operations.payment-admin.view')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Payment lookup',
        resolve: {
          page: pageLayout('operations/payment-admin/payment-lookup'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/operations/payment-admin/feature-payment-lookup'
            )
          ).PaymentLookupPage,
      },
    ],
  },
];
