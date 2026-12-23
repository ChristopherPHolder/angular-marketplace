import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the customs papers of a page show.
 * Only for people with `shipping-desk.customs-papers.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('shipping-desk/customs-papers'),
      permissionGuard('shipping-desk.customs-papers.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Customs documents',
        resolve: {
          page: pageLayout('shipping-desk/customs-papers/customs-documents'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/customs-papers/feature-customs-documents'
            )
          ).CustomsDocumentsPage,
      },
      {
        path: 'customs-declaration/:id',
        title: 'Customs declaration',
        resolve: {
          page: pageLayout('shipping-desk/customs-papers/customs-declaration'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/customs-papers/feature-customs-declaration'
            )
          ).CustomsDeclarationPage,
      },
      {
        path: 'prepare-a-declaration',
        title: 'Prepare a declaration',
        resolve: {
          page: pageLayout(
            'shipping-desk/customs-papers/prepare-a-declaration',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/customs-papers/feature-prepare-a-declaration'
            )
          ).PrepareADeclarationPage,
      },
      {
        path: 'clearance-time',
        title: 'Clearance time',
        resolve: {
          page: pageLayout('shipping-desk/customs-papers/clearance-time'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/customs-papers/feature-clearance-time'
            )
          ).ClearanceTimePage,
      },
      {
        path: 'add-commodity-codes',
        title: 'Add commodity codes',
        resolve: {
          page: pageLayout('shipping-desk/customs-papers/add-commodity-codes'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/customs-papers/feature-add-commodity-codes'
            )
          ).AddCommodityCodesPage,
      },
    ],
  },
];
