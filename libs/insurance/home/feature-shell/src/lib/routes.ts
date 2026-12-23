import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Policies sold, and what they protect.
 * Only for people with `insurance.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('insurance/home'),
      permissionGuard('insurance.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Policies sold',
        resolve: { page: pageLayout('insurance/home/policies-sold') },
        loadComponent: async () =>
          (await import('@marketplace/insurance/home/feature-policies-sold'))
            .PoliciesSoldPage,
      },
      {
        path: 'cover-record/:id',
        title: 'Cover record',
        resolve: { page: pageLayout('insurance/home/cover-record') },
        loadComponent: async () =>
          (await import('@marketplace/insurance/home/feature-cover-record'))
            .CoverRecordPage,
      },
      {
        path: 'issue-a-cover',
        title: 'Issue a cover',
        resolve: { page: pageLayout('insurance/home/issue-a-cover') },
        loadComponent: async () =>
          (await import('@marketplace/insurance/home/feature-issue-a-cover'))
            .IssueACoverPage,
      },
      {
        path: 'insurance-overview',
        title: 'Insurance overview',
        resolve: { page: pageLayout('insurance/home/insurance-overview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/home/feature-insurance-overview'
            )
          ).InsuranceOverviewPage,
      },
      {
        path: 'cancel-covers-in-bulk',
        title: 'Cancel covers in bulk',
        resolve: { page: pageLayout('insurance/home/cancel-covers-in-bulk') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/insurance/home/feature-cancel-covers-in-bulk'
            )
          ).CancelCoversInBulkPage,
      },
    ],
  },
];
