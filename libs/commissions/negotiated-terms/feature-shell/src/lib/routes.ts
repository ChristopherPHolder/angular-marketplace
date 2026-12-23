import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Special agreements with single sellers.
 * Only for people with `commissions.negotiated-terms.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('commissions/negotiated-terms'),
      permissionGuard('commissions.negotiated-terms.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller agreements',
        resolve: {
          page: pageLayout('commissions/negotiated-terms/seller-agreements'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/negotiated-terms/feature-seller-agreements'
            )
          ).SellerAgreementsPage,
      },
      {
        path: 'seller-agreement/:id',
        title: 'Seller agreement',
        resolve: {
          page: pageLayout('commissions/negotiated-terms/seller-agreement'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/negotiated-terms/feature-seller-agreement'
            )
          ).SellerAgreementPage,
      },
      {
        path: 'negotiate-seller-terms',
        title: 'Negotiate seller terms',
        resolve: {
          page: pageLayout(
            'commissions/negotiated-terms/negotiate-seller-terms',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/negotiated-terms/feature-negotiate-seller-terms'
            )
          ).NegotiateSellerTermsPage,
      },
      {
        path: 'special-rate-impact',
        title: 'Special rate impact',
        resolve: {
          page: pageLayout('commissions/negotiated-terms/special-rate-impact'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/negotiated-terms/feature-special-rate-impact'
            )
          ).SpecialRateImpactPage,
      },
      {
        path: 'renew-seller-terms',
        title: 'Renew seller terms',
        resolve: {
          page: pageLayout('commissions/negotiated-terms/renew-seller-terms'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/commissions/negotiated-terms/feature-renew-seller-terms'
            )
          ).RenewSellerTermsPage,
      },
    ],
  },
];
