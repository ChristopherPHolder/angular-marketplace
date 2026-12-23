import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What customers say is wrong with products.
 * Only for people with `quality.complaint-analysis.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quality/complaint-analysis'),
      permissionGuard('quality.complaint-analysis.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Quality complaints',
        resolve: {
          page: pageLayout('quality/complaint-analysis/quality-complaints'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/complaint-analysis/feature-quality-complaints'
            )
          ).QualityComplaintsPage,
      },
      {
        path: 'quality-complaint/:id',
        title: 'Quality complaint',
        resolve: {
          page: pageLayout('quality/complaint-analysis/quality-complaint'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/complaint-analysis/feature-quality-complaint'
            )
          ).QualityComplaintPage,
      },
      {
        path: 'link-a-complaint-to-a-product',
        title: 'Link a complaint to a product',
        resolve: {
          page: pageLayout(
            'quality/complaint-analysis/link-a-complaint-to-a-product',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/complaint-analysis/feature-link-a-complaint-to-a-product'
            )
          ).LinkAComplaintToAProductPage,
      },
      {
        path: 'complaint-rate',
        title: 'Complaint rate',
        resolve: {
          page: pageLayout('quality/complaint-analysis/complaint-rate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/complaint-analysis/feature-complaint-rate'
            )
          ).ComplaintRatePage,
      },
      {
        path: 'start-an-investigation',
        title: 'Start an investigation',
        resolve: {
          page: pageLayout('quality/complaint-analysis/start-an-investigation'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/complaint-analysis/feature-start-an-investigation'
            )
          ).StartAnInvestigationPage,
      },
    ],
  },
];
