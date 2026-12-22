import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Everything around what you buy.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('services/overview')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My services',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('services/overview/my-services') },
        loadComponent: async () =>
          (await import('@marketplace/services/overview/feature-my-services'))
            .MyServicesPage,
      },
      {
        path: 'service-offer/:id',
        title: 'Service offer',
        canMatch: [signedInGuard],
        resolve: { page: pageLayout('services/overview/service-offer') },
        loadComponent: async () =>
          (await import('@marketplace/services/overview/feature-service-offer'))
            .ServiceOfferPage,
      },
    ],
  },
];
