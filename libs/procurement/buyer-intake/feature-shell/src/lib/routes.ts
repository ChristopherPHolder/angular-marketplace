import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * The first stop for requests that need a buyer.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('procurement/buyer-intake'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Intake requests',
        resolve: {
          page: pageLayout('procurement/buyer-intake/intake-requests'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/buyer-intake/feature-intake-requests'
            )
          ).IntakeRequestsPage,
      },
      {
        path: 'intake-request/:id',
        title: 'Intake request',
        resolve: {
          page: pageLayout('procurement/buyer-intake/intake-request'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/buyer-intake/feature-intake-request'
            )
          ).IntakeRequestPage,
      },
      {
        path: 'new-intake-request',
        title: 'New intake request',
        resolve: {
          page: pageLayout('procurement/buyer-intake/new-intake-request'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/buyer-intake/feature-new-intake-request'
            )
          ).NewIntakeRequestPage,
      },
      {
        path: 'intake-turnaround',
        title: 'Intake turnaround',
        resolve: {
          page: pageLayout('procurement/buyer-intake/intake-turnaround'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/buyer-intake/feature-intake-turnaround'
            )
          ).IntakeTurnaroundPage,
      },
      {
        path: 'route-an-intake-request',
        title: 'Route an intake request',
        resolve: {
          page: pageLayout('procurement/buyer-intake/route-an-intake-request'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/buyer-intake/feature-route-an-intake-request'
            )
          ).RouteAnIntakeRequestPage,
      },
    ],
  },
];
