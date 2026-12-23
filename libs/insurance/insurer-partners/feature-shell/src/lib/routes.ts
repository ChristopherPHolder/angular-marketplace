import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the insurer partners of a page show.
 * Only for people with `insurance.insurer-partners.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insurance/insurer-partners'),
      permissionGuard('insurance.insurer-partners.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Insurers',
        resolve: { page: pageLayout('insurance/insurer-partners/insurers') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/insurer-partners/feature-insurers'
            )
          ).InsurersPage,
      },
      {
        path: 'insurer/:id',
        title: 'Insurer',
        resolve: { page: pageLayout('insurance/insurer-partners/insurer') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/insurer-partners/feature-insurer'
            )
          ).InsurerPage,
      },
      {
        path: 'add-an-insurer',
        title: 'Add an insurer',
        resolve: {
          page: pageLayout('insurance/insurer-partners/add-an-insurer'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/insurer-partners/feature-add-an-insurer'
            )
          ).AddAnInsurerPage,
      },
      {
        path: 'insurer-comparison',
        title: 'Insurer comparison',
        resolve: {
          page: pageLayout('insurance/insurer-partners/insurer-comparison'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/insurer-partners/feature-insurer-comparison'
            )
          ).InsurerComparisonPage,
      },
      {
        path: 'agree-a-commission',
        title: 'Agree a commission',
        resolve: {
          page: pageLayout('insurance/insurer-partners/agree-a-commission'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/insurer-partners/feature-agree-a-commission'
            )
          ).AgreeACommissionPage,
      },
    ],
  },
];
