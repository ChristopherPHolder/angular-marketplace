import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * People and companies who bring buyers.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('marketing/partners'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Partner program',
        resolve: { page: pageLayout('marketing/partners/partner-program') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/partners/feature-partner-program'
            )
          ).PartnerProgramPage,
      },
      {
        path: 'partners',
        title: 'Partners',
        resolve: { page: pageLayout('marketing/partners/partners') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/partners/feature-partners'))
            .PartnersPage,
      },
      {
        path: 'partner/:id',
        title: 'Partner',
        resolve: { page: pageLayout('marketing/partners/partner') },
        loadComponent: async () =>
          (await import('@marketplace/marketing/partners/feature-partner'))
            .PartnerPage,
      },
      {
        path: 'become-a-partner',
        title: 'Become a partner',
        resolve: { page: pageLayout('marketing/partners/become-a-partner') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/partners/feature-become-a-partner'
            )
          ).BecomeAPartnerPage,
      },
    ],
  },
];
