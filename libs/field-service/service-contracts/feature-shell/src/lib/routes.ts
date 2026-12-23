import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Ongoing care for a yearly fee.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('field-service/service-contracts'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Service contracts',
        resolve: {
          page: pageLayout('field-service/service-contracts/service-contracts'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/service-contracts/feature-service-contracts'
            )
          ).ServiceContractsPage,
      },
      {
        path: 'service-contract/:id',
        title: 'Service contract',
        resolve: {
          page: pageLayout('field-service/service-contracts/service-contract'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/service-contracts/feature-service-contract'
            )
          ).ServiceContractPage,
      },
      {
        path: 'sell-a-service-contract',
        title: 'Sell a service contract',
        resolve: {
          page: pageLayout(
            'field-service/service-contracts/sell-a-service-contract',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/service-contracts/feature-sell-a-service-contract'
            )
          ).SellAServiceContractPage,
      },
      {
        path: 'contract-renewals',
        title: 'Contract renewals',
        resolve: {
          page: pageLayout('field-service/service-contracts/contract-renewals'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/service-contracts/feature-contract-renewals'
            )
          ).ContractRenewalsPage,
      },
      {
        path: 'log-an-entitlement-visit',
        title: 'Log an entitlement visit',
        resolve: {
          page: pageLayout(
            'field-service/service-contracts/log-an-entitlement-visit',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/service-contracts/feature-log-an-entitlement-visit'
            )
          ).LogAnEntitlementVisitPage,
      },
    ],
  },
];
