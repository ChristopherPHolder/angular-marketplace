import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the underwriting of a page show.
 * Only for people with `insurance.underwriting.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insurance/underwriting'),
      permissionGuard('insurance.underwriting.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Referred risks',
        resolve: { page: pageLayout('insurance/underwriting/referred-risks') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/underwriting/feature-referred-risks'
            )
          ).ReferredRisksPage,
      },
      {
        path: 'referred-risk/:id',
        title: 'Referred risk',
        resolve: { page: pageLayout('insurance/underwriting/referred-risk') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/underwriting/feature-referred-risk'
            )
          ).ReferredRiskPage,
      },
      {
        path: 'decide-on-a-risk',
        title: 'Decide on a risk',
        resolve: {
          page: pageLayout('insurance/underwriting/decide-on-a-risk'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/underwriting/feature-decide-on-a-risk'
            )
          ).DecideOnARiskPage,
      },
      {
        path: 'underwriting-load',
        title: 'Underwriting load',
        resolve: {
          page: pageLayout('insurance/underwriting/underwriting-load'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/underwriting/feature-underwriting-load'
            )
          ).UnderwritingLoadPage,
      },
      {
        path: 'write-an-underwriting-rule',
        title: 'Write an underwriting rule',
        resolve: {
          page: pageLayout('insurance/underwriting/write-an-underwriting-rule'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/underwriting/feature-write-an-underwriting-rule'
            )
          ).WriteAnUnderwritingRulePage,
      },
    ],
  },
];
