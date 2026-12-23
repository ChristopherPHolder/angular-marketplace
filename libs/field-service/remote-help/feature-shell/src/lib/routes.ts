import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Fixing things without driving there.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('field-service/remote-help'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Remote sessions',
        resolve: {
          page: pageLayout('field-service/remote-help/remote-sessions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/remote-help/feature-remote-sessions'
            )
          ).RemoteSessionsPage,
      },
      {
        path: 'remote-session/:id',
        title: 'Remote session',
        resolve: {
          page: pageLayout('field-service/remote-help/remote-session'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/remote-help/feature-remote-session'
            )
          ).RemoteSessionPage,
      },
      {
        path: 'start-a-remote-session',
        title: 'Start a remote session',
        resolve: {
          page: pageLayout('field-service/remote-help/start-a-remote-session'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/remote-help/feature-start-a-remote-session'
            )
          ).StartARemoteSessionPage,
      },
      {
        path: 'remote-fix-rate',
        title: 'Remote fix rate',
        resolve: {
          page: pageLayout('field-service/remote-help/remote-fix-rate'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/remote-help/feature-remote-fix-rate'
            )
          ).RemoteFixRatePage,
      },
      {
        path: 'send-setup-instructions',
        title: 'Send setup instructions',
        resolve: {
          page: pageLayout('field-service/remote-help/send-setup-instructions'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/field-service/remote-help/feature-send-setup-instructions'
            )
          ).SendSetupInstructionsPage,
      },
    ],
  },
];
