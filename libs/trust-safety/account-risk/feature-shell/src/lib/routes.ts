import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Accounts that behave like trouble.
 * Only for people with `trust-safety.account-risk.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('trust-safety/account-risk'),
      permissionGuard('trust-safety.account-risk.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Risky accounts',
        resolve: {
          page: pageLayout('trust-safety/account-risk/risky-accounts'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/account-risk/feature-risky-accounts'
            )
          ).RiskyAccountsPage,
      },
      {
        path: 'account-risk-file/:id',
        title: 'Account risk file',
        resolve: {
          page: pageLayout('trust-safety/account-risk/account-risk-file'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/account-risk/feature-account-risk-file'
            )
          ).AccountRiskFilePage,
      },
      {
        path: 'restrict-an-account',
        title: 'Restrict an account',
        resolve: {
          page: pageLayout('trust-safety/account-risk/restrict-an-account'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/account-risk/feature-restrict-an-account'
            )
          ).RestrictAnAccountPage,
      },
      {
        path: 'risk-signals',
        title: 'Risk signals',
        resolve: { page: pageLayout('trust-safety/account-risk/risk-signals') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/account-risk/feature-risk-signals'
            )
          ).RiskSignalsPage,
      },
      {
        path: 'set-a-risk-rule',
        title: 'Set a risk rule',
        resolve: {
          page: pageLayout('trust-safety/account-risk/set-a-risk-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/account-risk/feature-set-a-risk-rule'
            )
          ).SetARiskRulePage,
      },
    ],
  },
];
