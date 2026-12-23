import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Visits to customers, from request to done.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('field-service/home'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Service visits',
        resolve: { page: pageLayout('field-service/home/service-visits') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/home/feature-service-visits'
            )
          ).ServiceVisitsPage,
      },
      {
        path: 'service-visit/:id',
        title: 'Service visit',
        resolve: { page: pageLayout('field-service/home/service-visit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/home/feature-service-visit'
            )
          ).ServiceVisitPage,
      },
      {
        path: 'request-a-visit',
        title: 'Request a visit',
        resolve: { page: pageLayout('field-service/home/request-a-visit') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/home/feature-request-a-visit'
            )
          ).RequestAVisitPage,
      },
      {
        path: 'visits-overview',
        title: 'Visits overview',
        resolve: { page: pageLayout('field-service/home/visits-overview') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/home/feature-visits-overview'
            )
          ).VisitsOverviewPage,
      },
      {
        path: 'reschedule-visits',
        title: 'Reschedule visits',
        resolve: { page: pageLayout('field-service/home/reschedule-visits') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/home/feature-reschedule-visits'
            )
          ).RescheduleVisitsPage,
      },
    ],
  },
];
