import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Fakes, and the brands they copy.
 * Only for people with `trust-safety.counterfeits.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('trust-safety/counterfeits'),
      permissionGuard('trust-safety.counterfeits.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Counterfeit reports',
        resolve: {
          page: pageLayout('trust-safety/counterfeits/counterfeit-reports'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/counterfeits/feature-counterfeit-reports'
            )
          ).CounterfeitReportsPage,
      },
      {
        path: 'counterfeit-case/:id',
        title: 'Counterfeit case',
        resolve: {
          page: pageLayout('trust-safety/counterfeits/counterfeit-case'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/counterfeits/feature-counterfeit-case'
            )
          ).CounterfeitCasePage,
      },
      {
        path: 'report-a-fake',
        title: 'Report a fake',
        resolve: {
          page: pageLayout('trust-safety/counterfeits/report-a-fake'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/counterfeits/feature-report-a-fake'
            )
          ).ReportAFakePage,
      },
      {
        path: 'brand-protection',
        title: 'Brand protection',
        resolve: {
          page: pageLayout('trust-safety/counterfeits/brand-protection'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/counterfeits/feature-brand-protection'
            )
          ).BrandProtectionPage,
      },
      {
        path: 'submit-rights-proof',
        title: 'Submit rights proof',
        resolve: {
          page: pageLayout('trust-safety/counterfeits/submit-rights-proof'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/counterfeits/feature-submit-rights-proof'
            )
          ).SubmitRightsProofPage,
      },
    ],
  },
];
