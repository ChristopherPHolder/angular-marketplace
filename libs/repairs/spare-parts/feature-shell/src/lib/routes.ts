import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Parts for the workshop.
 * Only for people with `repairs.spare-parts.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('repairs/spare-parts'),
      permissionGuard('repairs.spare-parts.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Spare parts',
        resolve: { page: pageLayout('repairs/spare-parts/spare-parts') },
        loadComponent: async () =>
          (await import('@marketplace/repairs/spare-parts/feature-spare-parts'))
            .SparePartsPage,
      },
      {
        path: 'order-a-spare-part',
        title: 'Order a spare part',
        resolve: { page: pageLayout('repairs/spare-parts/order-a-spare-part') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/repairs/spare-parts/feature-order-a-spare-part'
            )
          ).OrderASparePartPage,
      },
    ],
  },
];
