import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Logos, colours and pictures everyone should use.
 * Only for people with `marketing.brand-kit.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/brand-kit'),
      permissionGuard('marketing.brand-kit.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Brand kit',
        resolve: { page: pageLayout('marketing/brand-kit/brand-kit') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/brand-kit/feature-brand-kit'))
            .BrandKitPage,
      },
      {
        path: 'brand-guidelines/:id',
        title: 'Brand guidelines',
        resolve: { page: pageLayout('marketing/brand-kit/brand-guidelines') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/brand-kit/feature-brand-guidelines'
            )
          ).BrandGuidelinesPage,
      },
    ],
  },
];
