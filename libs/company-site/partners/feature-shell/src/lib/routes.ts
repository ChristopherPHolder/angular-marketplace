import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';

/**
 * Companies that help you sell.
 * Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('company-site/partners')],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Find a partner',
        resolve: { page: pageLayout('company-site/partners/find-a-partner') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/partners/feature-find-a-partner'
            )
          ).FindAPartnerPage,
      },
      {
        path: 'partner-profile/:id',
        title: 'Partner profile',
        resolve: { page: pageLayout('company-site/partners/partner-profile') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/company-site/partners/feature-partner-profile'
            )
          ).PartnerProfilePage,
      },
    ],
  },
];
