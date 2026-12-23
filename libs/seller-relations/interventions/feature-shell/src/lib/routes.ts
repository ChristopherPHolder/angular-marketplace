import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Sellers who need a serious word.
 * Only for people with `seller-relations.interventions.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('seller-relations/interventions'),
      permissionGuard('seller-relations.interventions.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller warnings',
        resolve: {
          page: pageLayout('seller-relations/interventions/seller-warnings'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/interventions/feature-seller-warnings'
            )
          ).SellerWarningsPage,
      },
      {
        path: 'seller-warning/:id',
        title: 'Seller warning',
        resolve: {
          page: pageLayout('seller-relations/interventions/seller-warning'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/interventions/feature-seller-warning'
            )
          ).SellerWarningPage,
      },
      {
        path: 'warn-a-seller',
        title: 'Warn a seller',
        resolve: {
          page: pageLayout('seller-relations/interventions/warn-a-seller'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/interventions/feature-warn-a-seller'
            )
          ).WarnASellerPage,
      },
      {
        path: 'intervention-results',
        title: 'Intervention results',
        resolve: {
          page: pageLayout(
            'seller-relations/interventions/intervention-results',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/interventions/feature-intervention-results'
            )
          ).InterventionResultsPage,
      },
      {
        path: 'lift-a-suspension',
        title: 'Lift a suspension',
        resolve: {
          page: pageLayout('seller-relations/interventions/lift-a-suspension'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/interventions/feature-lift-a-suspension'
            )
          ).LiftASuspensionPage,
      },
    ],
  },
];
