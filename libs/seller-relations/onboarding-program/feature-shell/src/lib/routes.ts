import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * New sellers on the way to their first sale.
 * Only for people with `seller-relations.onboarding-program.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('seller-relations/onboarding-program'),
      permissionGuard('seller-relations.onboarding-program.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Sellers onboarding',
        resolve: {
          page: pageLayout(
            'seller-relations/onboarding-program/sellers-onboarding',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/onboarding-program/feature-sellers-onboarding'
            )
          ).SellersOnboardingPage,
      },
      {
        path: 'onboarding-file/:id',
        title: 'Onboarding file',
        resolve: {
          page: pageLayout(
            'seller-relations/onboarding-program/onboarding-file',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/onboarding-program/feature-onboarding-file'
            )
          ).OnboardingFilePage,
      },
      {
        path: 'build-an-onboarding-checklist',
        title: 'Build an onboarding checklist',
        resolve: {
          page: pageLayout(
            'seller-relations/onboarding-program/build-an-onboarding-checklist',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/onboarding-program/feature-build-an-onboarding-checklist'
            )
          ).BuildAnOnboardingChecklistPage,
      },
      {
        path: 'onboarding-speed',
        title: 'Onboarding speed',
        resolve: {
          page: pageLayout(
            'seller-relations/onboarding-program/onboarding-speed',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/onboarding-program/feature-onboarding-speed'
            )
          ).OnboardingSpeedPage,
      },
      {
        path: 'unblock-a-seller',
        title: 'Unblock a seller',
        resolve: {
          page: pageLayout(
            'seller-relations/onboarding-program/unblock-a-seller',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/onboarding-program/feature-unblock-a-seller'
            )
          ).UnblockASellerPage,
      },
    ],
  },
];
