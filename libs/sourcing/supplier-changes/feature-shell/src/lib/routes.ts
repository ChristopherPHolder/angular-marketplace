import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Changes to supplier records that need checking.
 * Only for people with `sourcing.supplier-changes.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('sourcing/supplier-changes'),
      permissionGuard('sourcing.supplier-changes.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Change requests',
        resolve: {
          page: pageLayout('sourcing/supplier-changes/change-requests'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-changes/feature-change-requests'
            )
          ).ChangeRequestsPage,
      },
      {
        path: 'change-request/:id',
        title: 'Change request',
        resolve: {
          page: pageLayout('sourcing/supplier-changes/change-request'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-changes/feature-change-request'
            )
          ).ChangeRequestPage,
      },
      {
        path: 'request-a-data-change',
        title: 'Request a data change',
        resolve: {
          page: pageLayout('sourcing/supplier-changes/request-a-data-change'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-changes/feature-request-a-data-change'
            )
          ).RequestADataChangePage,
      },
      {
        path: 'change-volume',
        title: 'Change volume',
        resolve: {
          page: pageLayout('sourcing/supplier-changes/change-volume'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-changes/feature-change-volume'
            )
          ).ChangeVolumePage,
      },
      {
        path: 'verify-a-bank-change',
        title: 'Verify a bank change',
        resolve: {
          page: pageLayout('sourcing/supplier-changes/verify-a-bank-change'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/sourcing/supplier-changes/feature-verify-a-bank-change'
            )
          ).VerifyABankChangePage,
      },
    ],
  },
];
