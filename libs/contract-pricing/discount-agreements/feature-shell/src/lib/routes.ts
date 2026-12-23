import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Discounts promised in writing.
 * Only for people with `contract-pricing.discount-agreements.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('contract-pricing/discount-agreements'),
      permissionGuard('contract-pricing.discount-agreements.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Discount agreements',
        resolve: {
          page: pageLayout(
            'contract-pricing/discount-agreements/discount-agreements',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/discount-agreements/feature-discount-agreements'
            )
          ).DiscountAgreementsPage,
      },
      {
        path: 'discount-agreement/:id',
        title: 'Discount agreement',
        resolve: {
          page: pageLayout(
            'contract-pricing/discount-agreements/discount-agreement',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/discount-agreements/feature-discount-agreement'
            )
          ).DiscountAgreementPage,
      },
      {
        path: 'draft-a-discount-agreement',
        title: 'Draft a discount agreement',
        resolve: {
          page: pageLayout(
            'contract-pricing/discount-agreements/draft-a-discount-agreement',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/discount-agreements/feature-draft-a-discount-agreement'
            )
          ).DraftADiscountAgreementPage,
      },
      {
        path: 'discount-leakage',
        title: 'Discount leakage',
        resolve: {
          page: pageLayout(
            'contract-pricing/discount-agreements/discount-leakage',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/discount-agreements/feature-discount-leakage'
            )
          ).DiscountLeakagePage,
      },
      {
        path: 'amend-a-discount/:id',
        title: 'Amend a discount',
        resolve: {
          page: pageLayout(
            'contract-pricing/discount-agreements/amend-a-discount',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/contract-pricing/discount-agreements/feature-amend-a-discount'
            )
          ).AmendADiscountPage,
      },
    ],
  },
];
