import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Groups of customers.
 * Only for people with `customers.segments.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('customers/segments'),
      permissionGuard('customers.segments.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Segments',
        resolve: { page: pageLayout('customers/segments/segments') },
        loadComponent: async () =>
          (await import('@marketplace/customers/segments/feature-segments'))
            .SegmentsPage,
      },
      {
        path: 'segment/:id',
        title: 'Segment',
        resolve: { page: pageLayout('customers/segments/segment') },
        loadComponent: async () =>
          (await import('@marketplace/customers/segments/feature-segment'))
            .SegmentPage,
      },
      {
        path: 'build-a-segment',
        title: 'Build a segment',
        resolve: { page: pageLayout('customers/segments/build-a-segment') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/customers/segments/feature-build-a-segment'
            )
          ).BuildASegmentPage,
      },
    ],
  },
];
