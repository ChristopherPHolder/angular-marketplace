import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Projects that lower what the company pays.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('procurement/savings'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Savings projects',
        resolve: { page: pageLayout('procurement/savings/savings-projects') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/savings/feature-savings-projects'
            )
          ).SavingsProjectsPage,
      },
      {
        path: 'savings-project/:id',
        title: 'Savings project',
        resolve: { page: pageLayout('procurement/savings/savings-project') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/savings/feature-savings-project'
            )
          ).SavingsProjectPage,
      },
      {
        path: 'log-a-saving',
        title: 'Log a saving',
        resolve: { page: pageLayout('procurement/savings/log-a-saving') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/savings/feature-log-a-saving'
            )
          ).LogASavingPage,
      },
      {
        path: 'savings-pipeline',
        title: 'Savings pipeline',
        resolve: { page: pageLayout('procurement/savings/savings-pipeline') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/savings/feature-savings-pipeline'
            )
          ).SavingsPipelinePage,
      },
      {
        path: 'validate-a-saving',
        title: 'Validate a saving',
        resolve: { page: pageLayout('procurement/savings/validate-a-saving') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/savings/feature-validate-a-saving'
            )
          ).ValidateASavingPage,
      },
    ],
  },
];
