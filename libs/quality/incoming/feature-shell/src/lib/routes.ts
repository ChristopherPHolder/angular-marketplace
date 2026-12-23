import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Checking goods as they arrive.
 * Only for people with `quality.incoming.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('quality/incoming'),
      permissionGuard('quality.incoming.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Incoming inspections',
        resolve: { page: pageLayout('quality/incoming/incoming-inspections') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/incoming/feature-incoming-inspections'
            )
          ).IncomingInspectionsPage,
      },
      {
        path: 'incoming-inspection/:id',
        title: 'Incoming inspection',
        resolve: { page: pageLayout('quality/incoming/incoming-inspection') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/incoming/feature-incoming-inspection'
            )
          ).IncomingInspectionPage,
      },
      {
        path: 'inspect-a-delivery',
        title: 'Inspect a delivery',
        resolve: { page: pageLayout('quality/incoming/inspect-a-delivery') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/incoming/feature-inspect-a-delivery'
            )
          ).InspectADeliveryPage,
      },
      {
        path: 'acceptance-rate',
        title: 'Acceptance rate',
        resolve: { page: pageLayout('quality/incoming/acceptance-rate') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/quality/incoming/feature-acceptance-rate'
            )
          ).AcceptanceRatePage,
      },
      {
        path: 'reject-a-batch',
        title: 'Reject a batch',
        resolve: { page: pageLayout('quality/incoming/reject-a-batch') },
        loadComponent: async () =>
          (await import('@marketplace/quality/incoming/feature-reject-a-batch'))
            .RejectABatchPage,
      },
    ],
  },
];
