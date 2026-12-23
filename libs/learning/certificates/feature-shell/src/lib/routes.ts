import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';

/**
 * Proof of what you finished.
 * Visitors sign in first. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [moduleGuard('learning/certificates'), signedInGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'My certificates',
        resolve: { page: pageLayout('learning/certificates/my-certificates') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/learning/certificates/feature-my-certificates'
            )
          ).MyCertificatesPage,
      },
      {
        path: 'certificate-check',
        title: 'Certificate check',
        resolve: {
          page: pageLayout('learning/certificates/certificate-check'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/learning/certificates/feature-certificate-check'
            )
          ).CertificateCheckPage,
      },
    ],
  },
];
