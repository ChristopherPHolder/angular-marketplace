import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * What we offer to do, and for how much.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('field-service/service-catalog'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Service packages',
        resolve: {
          page: pageLayout('field-service/service-catalog/service-packages'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/service-catalog/feature-service-packages'
            )
          ).ServicePackagesPage,
      },
      {
        path: 'service-package/:id',
        title: 'Service package',
        resolve: {
          page: pageLayout('field-service/service-catalog/service-package'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/service-catalog/feature-service-package'
            )
          ).ServicePackagePage,
      },
      {
        path: 'create-a-service-package',
        title: 'Create a service package',
        resolve: {
          page: pageLayout(
            'field-service/service-catalog/create-a-service-package',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/service-catalog/feature-create-a-service-package'
            )
          ).CreateAServicePackagePage,
      },
      {
        path: 'package-sales',
        title: 'Package sales',
        resolve: {
          page: pageLayout('field-service/service-catalog/package-sales'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/service-catalog/feature-package-sales'
            )
          ).PackageSalesPage,
      },
      {
        path: 'set-visit-durations',
        title: 'Set visit durations',
        resolve: {
          page: pageLayout('field-service/service-catalog/set-visit-durations'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/service-catalog/feature-set-visit-durations'
            )
          ).SetVisitDurationsPage,
      },
    ],
  },
];
