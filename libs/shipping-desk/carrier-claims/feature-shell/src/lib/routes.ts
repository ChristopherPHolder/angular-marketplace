import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Getting money back for lost or broken parcels.
 * Only for people with `shipping-desk.carrier-claims.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('shipping-desk/carrier-claims'),
      permissionGuard('shipping-desk.carrier-claims.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Carrier claims',
        resolve: {
          page: pageLayout('shipping-desk/carrier-claims/carrier-claims'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/carrier-claims/feature-carrier-claims'
            )
          ).CarrierClaimsPage,
      },
      {
        path: 'carrier-claim/:id',
        title: 'Carrier claim',
        resolve: {
          page: pageLayout('shipping-desk/carrier-claims/carrier-claim'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/carrier-claims/feature-carrier-claim'
            )
          ).CarrierClaimPage,
      },
      {
        path: 'file-a-carrier-claim',
        title: 'File a carrier claim',
        resolve: {
          page: pageLayout('shipping-desk/carrier-claims/file-a-carrier-claim'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/carrier-claims/feature-file-a-carrier-claim'
            )
          ).FileACarrierClaimPage,
      },
      {
        path: 'claim-recovery',
        title: 'Claim recovery',
        resolve: {
          page: pageLayout('shipping-desk/carrier-claims/claim-recovery'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/carrier-claims/feature-claim-recovery'
            )
          ).ClaimRecoveryPage,
      },
      {
        path: 'add-claim-evidence',
        title: 'Add claim evidence',
        resolve: {
          page: pageLayout('shipping-desk/carrier-claims/add-claim-evidence'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/carrier-claims/feature-add-claim-evidence'
            )
          ).AddClaimEvidencePage,
      },
    ],
  },
];
