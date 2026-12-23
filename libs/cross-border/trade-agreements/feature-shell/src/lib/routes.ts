import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the trade agreements of a page show.
 * Only for people with `cross-border.trade-agreements.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('cross-border/trade-agreements'),
      permissionGuard('cross-border.trade-agreements.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Origin declarations',
        resolve: {
          page: pageLayout('cross-border/trade-agreements/origin-declarations'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/trade-agreements/feature-origin-declarations'
            )
          ).OriginDeclarationsPage,
      },
      {
        path: 'origin-declaration/:id',
        title: 'Origin declaration',
        resolve: {
          page: pageLayout('cross-border/trade-agreements/origin-declaration'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/trade-agreements/feature-origin-declaration'
            )
          ).OriginDeclarationPage,
      },
      {
        path: 'request-an-origin-proof',
        title: 'Request an origin proof',
        resolve: {
          page: pageLayout(
            'cross-border/trade-agreements/request-an-origin-proof',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/trade-agreements/feature-request-an-origin-proof'
            )
          ).RequestAnOriginProofPage,
      },
      {
        path: 'preference-usage',
        title: 'Preference usage',
        resolve: {
          page: pageLayout('cross-border/trade-agreements/preference-usage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/trade-agreements/feature-preference-usage'
            )
          ).PreferenceUsagePage,
      },
      {
        path: 'upload-an-agreement',
        title: 'Upload an agreement',
        resolve: {
          page: pageLayout('cross-border/trade-agreements/upload-an-agreement'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/cross-border/trade-agreements/feature-upload-an-agreement'
            )
          ).UploadAnAgreementPage,
      },
    ],
  },
];
