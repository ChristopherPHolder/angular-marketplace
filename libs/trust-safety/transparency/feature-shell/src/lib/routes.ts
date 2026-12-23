import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What we publish about how we moderate.
 * Only for people with `trust-safety.transparency.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('trust-safety/transparency'),
      permissionGuard('trust-safety.transparency.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Transparency reports',
        resolve: {
          page: pageLayout('trust-safety/transparency/transparency-reports'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/transparency/feature-transparency-reports'
            )
          ).TransparencyReportsPage,
      },
      {
        path: 'transparency-report/:id',
        title: 'Transparency report',
        resolve: {
          page: pageLayout('trust-safety/transparency/transparency-report'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/transparency/feature-transparency-report'
            )
          ).TransparencyReportPage,
      },
      {
        path: 'compile-a-transparency-report',
        title: 'Compile a transparency report',
        resolve: {
          page: pageLayout(
            'trust-safety/transparency/compile-a-transparency-report',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/transparency/feature-compile-a-transparency-report'
            )
          ).CompileATransparencyReportPage,
      },
      {
        path: 'moderation-figures',
        title: 'Moderation figures',
        resolve: {
          page: pageLayout('trust-safety/transparency/moderation-figures'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/transparency/feature-moderation-figures'
            )
          ).ModerationFiguresPage,
      },
      {
        path: 'respond-to-an-authority',
        title: 'Respond to an authority',
        resolve: {
          page: pageLayout('trust-safety/transparency/respond-to-an-authority'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/trust-safety/transparency/feature-respond-to-an-authority'
            )
          ).RespondToAnAuthorityPage,
      },
    ],
  },
];
