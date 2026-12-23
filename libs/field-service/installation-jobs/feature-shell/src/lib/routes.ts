import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Setting things up at the customer.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('field-service/installation-jobs'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Installations',
        resolve: {
          page: pageLayout('field-service/installation-jobs/installations'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/installation-jobs/feature-installations'
            )
          ).InstallationsPage,
      },
      {
        path: 'installation-job/:id',
        title: 'Installation job',
        resolve: {
          page: pageLayout('field-service/installation-jobs/installation-job'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/installation-jobs/feature-installation-job'
            )
          ).InstallationJobPage,
      },
      {
        path: 'plan-an-installation',
        title: 'Plan an installation',
        resolve: {
          page: pageLayout(
            'field-service/installation-jobs/plan-an-installation',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/installation-jobs/feature-plan-an-installation'
            )
          ).PlanAnInstallationPage,
      },
      {
        path: 'first-time-fix-rate',
        title: 'First-time fix rate',
        resolve: {
          page: pageLayout(
            'field-service/installation-jobs/first-time-fix-rate',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/installation-jobs/feature-first-time-fix-rate'
            )
          ).FirstTimeFixRatePage,
      },
      {
        path: 'sign-off-an-installation',
        title: 'Sign off an installation',
        resolve: {
          page: pageLayout(
            'field-service/installation-jobs/sign-off-an-installation',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/installation-jobs/feature-sign-off-an-installation'
            )
          ).SignOffAnInstallationPage,
      },
    ],
  },
];
