import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Messages that follow what somebody does.
 * Only for people with `marketing.customer-journeys.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('marketing/customer-journeys'),
      permissionGuard('marketing.customer-journeys.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Customer journeys',
        resolve: {
          page: pageLayout('marketing/customer-journeys/customer-journeys'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/customer-journeys/feature-customer-journeys'
            )
          ).CustomerJourneysPage,
      },
      {
        path: 'journey-canvas/:id',
        title: 'Journey canvas',
        resolve: {
          page: pageLayout('marketing/customer-journeys/journey-canvas'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/customer-journeys/feature-journey-canvas'
            )
          ).JourneyCanvasPage,
      },
      {
        path: 'journey-result/:id',
        title: 'Journey result',
        resolve: {
          page: pageLayout('marketing/customer-journeys/journey-result'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/marketing/customer-journeys/feature-journey-result'
            )
          ).JourneyResultPage,
      },
    ],
  },
];
