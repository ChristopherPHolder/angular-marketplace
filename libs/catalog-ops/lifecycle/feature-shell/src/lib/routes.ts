import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * From launch to the last sale.
 * Only for people with `catalog-ops.lifecycle.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('catalog-ops/lifecycle'),
      permissionGuard('catalog-ops.lifecycle.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Product lifecycle',
        resolve: {
          page: pageLayout('catalog-ops/lifecycle/product-lifecycle'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/lifecycle/feature-product-lifecycle'
            )
          ).ProductLifecyclePage,
      },
      {
        path: 'product-record/:id',
        title: 'Product record',
        resolve: { page: pageLayout('catalog-ops/lifecycle/product-record') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/lifecycle/feature-product-record'
            )
          ).ProductRecordPage,
      },
      {
        path: 'retire-a-product',
        title: 'Retire a product',
        resolve: { page: pageLayout('catalog-ops/lifecycle/retire-a-product') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/lifecycle/feature-retire-a-product'
            )
          ).RetireAProductPage,
      },
      {
        path: 'lifecycle-stages',
        title: 'Lifecycle stages',
        resolve: { page: pageLayout('catalog-ops/lifecycle/lifecycle-stages') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/lifecycle/feature-lifecycle-stages'
            )
          ).LifecycleStagesPage,
      },
      {
        path: 'announce-a-successor',
        title: 'Announce a successor',
        resolve: {
          page: pageLayout('catalog-ops/lifecycle/announce-a-successor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/catalog-ops/lifecycle/feature-announce-a-successor'
            )
          ).AnnounceASuccessorPage,
      },
    ],
  },
];
