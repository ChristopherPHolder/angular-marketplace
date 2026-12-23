import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Problems found in goods and how they are handled.
 * Only for people with `quality.home.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quality/home'),
      permissionGuard('quality.home.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Quality findings',
        resolve: { page: pageLayout('quality/home/quality-findings') },
        loadComponent: async () =>
          (await import('@marketplace/quality/home/feature-quality-findings'))
            .QualityFindingsPage,
      },
      {
        path: 'quality-finding/:id',
        title: 'Quality finding',
        resolve: { page: pageLayout('quality/home/quality-finding') },
        loadComponent: async () =>
          (await import('@marketplace/quality/home/feature-quality-finding'))
            .QualityFindingPage,
      },
      {
        path: 'record-a-finding',
        title: 'Record a finding',
        resolve: { page: pageLayout('quality/home/record-a-finding') },
        loadComponent: async () =>
          (await import('@marketplace/quality/home/feature-record-a-finding'))
            .RecordAFindingPage,
      },
      {
        path: 'quality-overview',
        title: 'Quality overview',
        resolve: { page: pageLayout('quality/home/quality-overview') },
        loadComponent: async () =>
          (await import('@marketplace/quality/home/feature-quality-overview'))
            .QualityOverviewPage,
      },
      {
        path: 'assign-findings',
        title: 'Assign findings',
        resolve: { page: pageLayout('quality/home/assign-findings') },
        loadComponent: async () =>
          (await import('@marketplace/quality/home/feature-assign-findings'))
            .AssignFindingsPage,
      },
    ],
  },
];
