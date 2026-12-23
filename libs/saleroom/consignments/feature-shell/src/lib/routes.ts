import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Things people bring to be sold.
 * Only for people with `saleroom.consignments.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('saleroom/consignments'),
      permissionGuard('saleroom.consignments.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Consignments',
        resolve: { page: pageLayout('saleroom/consignments/consignments') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/saleroom/consignments/feature-consignments'
            )
          ).ConsignmentsPage,
      },
      {
        path: 'consignment/:id',
        title: 'Consignment',
        resolve: { page: pageLayout('saleroom/consignments/consignment') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/saleroom/consignments/feature-consignment'
            )
          ).ConsignmentPage,
      },
      {
        path: 'take-in-a-consignment',
        title: 'Take in a consignment',
        resolve: {
          page: pageLayout('saleroom/consignments/take-in-a-consignment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/saleroom/consignments/feature-take-in-a-consignment'
            )
          ).TakeInAConsignmentPage,
      },
    ],
  },
];
