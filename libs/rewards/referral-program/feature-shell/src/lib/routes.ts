import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the referral program of a page show.
 * Only for people with `rewards.referral-program.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('rewards/referral-program'),
      permissionGuard('rewards.referral-program.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Referrals',
        resolve: { page: pageLayout('rewards/referral-program/referrals') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/referral-program/feature-referrals'
            )
          ).ReferralsPage,
      },
      {
        path: 'referral/:id',
        title: 'Referral',
        resolve: { page: pageLayout('rewards/referral-program/referral') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/referral-program/feature-referral'
            )
          ).ReferralPage,
      },
      {
        path: 'set-referral-terms',
        title: 'Set referral terms',
        resolve: {
          page: pageLayout('rewards/referral-program/set-referral-terms'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/referral-program/feature-set-referral-terms'
            )
          ).SetReferralTermsPage,
      },
      {
        path: 'referral-growth',
        title: 'Referral growth',
        resolve: {
          page: pageLayout('rewards/referral-program/referral-growth'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/referral-program/feature-referral-growth'
            )
          ).ReferralGrowthPage,
      },
      {
        path: 'reject-a-referral',
        title: 'Reject a referral',
        resolve: {
          page: pageLayout('rewards/referral-program/reject-a-referral'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/rewards/referral-program/feature-reject-a-referral'
            )
          ).RejectAReferralPage,
      },
    ],
  },
];
