import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the tracking of a page show.
 * Only for people with `shipping-desk.tracking.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('shipping-desk/tracking'),
      permissionGuard('shipping-desk.tracking.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Tracking events',
        resolve: { page: pageLayout('shipping-desk/tracking/tracking-events') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/tracking/feature-tracking-events'
            )
          ).TrackingEventsPage,
      },
      {
        path: 'tracking-timeline/:id',
        title: 'Tracking timeline',
        resolve: {
          page: pageLayout('shipping-desk/tracking/tracking-timeline'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/tracking/feature-tracking-timeline'
            )
          ).TrackingTimelinePage,
      },
      {
        path: 'report-a-tracking-fault',
        title: 'Report a tracking fault',
        resolve: {
          page: pageLayout('shipping-desk/tracking/report-a-tracking-fault'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/tracking/feature-report-a-tracking-fault'
            )
          ).ReportATrackingFaultPage,
      },
      {
        path: 'tracking-coverage',
        title: 'Tracking coverage',
        resolve: {
          page: pageLayout('shipping-desk/tracking/tracking-coverage'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/tracking/feature-tracking-coverage'
            )
          ).TrackingCoveragePage,
      },
      {
        path: 'design-tracking-messages',
        title: 'Design tracking messages',
        resolve: {
          page: pageLayout('shipping-desk/tracking/design-tracking-messages'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/tracking/feature-design-tracking-messages'
            )
          ).DesignTrackingMessagesPage,
      },
    ],
  },
];
