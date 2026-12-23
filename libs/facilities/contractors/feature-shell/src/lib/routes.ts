import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Outside tradespeople we call.
 * Only for people with `facilities.contractors.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('facilities/contractors'),
      permissionGuard('facilities.contractors.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Contractors',
        resolve: { page: pageLayout('facilities/contractors/contractors') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/contractors/feature-contractors'
            )
          ).ContractorsPage,
      },
      {
        path: 'contractor-profile/:id',
        title: 'Contractor profile',
        resolve: {
          page: pageLayout('facilities/contractors/contractor-profile'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/contractors/feature-contractor-profile'
            )
          ).ContractorProfilePage,
      },
      {
        path: 'approve-a-contractor',
        title: 'Approve a contractor',
        resolve: {
          page: pageLayout('facilities/contractors/approve-a-contractor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/contractors/feature-approve-a-contractor'
            )
          ).ApproveAContractorPage,
      },
      {
        path: 'contractor-performance',
        title: 'Contractor performance',
        resolve: {
          page: pageLayout('facilities/contractors/contractor-performance'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/contractors/feature-contractor-performance'
            )
          ).ContractorPerformancePage,
      },
      {
        path: 'book-a-contractor',
        title: 'Book a contractor',
        resolve: {
          page: pageLayout('facilities/contractors/book-a-contractor'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/facilities/contractors/feature-book-a-contractor'
            )
          ).BookAContractorPage,
      },
    ],
  },
];
