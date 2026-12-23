import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Connections between buying systems and this market.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('procurement/punchout'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Punchout sessions',
        resolve: { page: pageLayout('procurement/punchout/punchout-sessions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/punchout/feature-punchout-sessions'
            )
          ).PunchoutSessionsPage,
      },
      {
        path: 'punchout-session/:id',
        title: 'Punchout session',
        resolve: { page: pageLayout('procurement/punchout/punchout-session') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/punchout/feature-punchout-session'
            )
          ).PunchoutSessionPage,
      },
      {
        path: 'connect-a-buying-system',
        title: 'Connect a buying system',
        resolve: {
          page: pageLayout('procurement/punchout/connect-a-buying-system'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/punchout/feature-connect-a-buying-system'
            )
          ).ConnectABuyingSystemPage,
      },
      {
        path: 'punchout-health',
        title: 'Punchout health',
        resolve: { page: pageLayout('procurement/punchout/punchout-health') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/punchout/feature-punchout-health'
            )
          ).PunchoutHealthPage,
      },
      {
        path: 'map-buyer-fields',
        title: 'Map buyer fields',
        resolve: { page: pageLayout('procurement/punchout/map-buyer-fields') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/procurement/punchout/feature-map-buyer-fields'
            )
          ).MapBuyerFieldsPage,
      },
    ],
  },
];
