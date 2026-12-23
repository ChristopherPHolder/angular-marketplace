import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Contracts with suppliers.
 * Only for people with `purchasing.agreements.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('purchasing/agreements'),
      permissionGuard('purchasing.agreements.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Supply agreements',
        resolve: {
          page: pageLayout('purchasing/agreements/supply-agreements'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/agreements/feature-supply-agreements'
            )
          ).SupplyAgreementsPage,
      },
      {
        path: 'supply-agreement/:id',
        title: 'Supply agreement',
        resolve: { page: pageLayout('purchasing/agreements/supply-agreement') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/agreements/feature-supply-agreement'
            )
          ).SupplyAgreementPage,
      },
      {
        path: 'add-an-agreement',
        title: 'Add an agreement',
        resolve: { page: pageLayout('purchasing/agreements/add-an-agreement') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/purchasing/agreements/feature-add-an-agreement'
            )
          ).AddAnAgreementPage,
      },
    ],
  },
];
